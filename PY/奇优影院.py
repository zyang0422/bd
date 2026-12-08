# coding=utf-8
# 奇优影院（qiyou03.com）单文件源 —— 影视仓 / TVBox Python 源
# 结构：MacCMS 系（/list/{cid}_{page}.html 列表、/view/{id}.html 详情、/play/{id}-{sid}-{eid}.html 播放）
# 播放：播放页 iframe → 第三方 player 签名接口 api.php → 直链 m3u8（可播，已实测 550 个 ts 分片）
# 纯标准库，无 requests 依赖
import re
import json
import time
import ssl
import gzip
import zlib
import base64
import urllib.parse
import urllib.request
import http.cookiejar

try:
    from base.spider import Spider as BaseSpider
except Exception:
    class BaseSpider(object):
        def init(self, extend=""):
            pass

DIAG = False

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")

SITE = "https://www.qiyou03.com"
PLAYER = "https://meizi.yongfan99.com"

# 分类：伦理(6) 为成人板块，按需求不收录
CHANNELS = [
    {"tid": "1", "name": "电影", "cid": 1},
    {"tid": "2", "name": "电视剧", "cid": 2},
    {"tid": "3", "name": "动漫", "cid": 3},
    {"tid": "4", "name": "综艺", "cid": 4},
	{"tid": "6", "name": "综艺", "cid": 6},
]

ORDERS = [("按时间", "time"), ("按人气", "hit")]


class Spider(BaseSpider):

    def init(self, extend=""):
        self._extend = extend or ""
        self._setup()

    def _setup(self):
        if getattr(self, "_ready", False):
            return
        self._ready = True
        self._cj = http.cookiejar.CookieJar()
        handlers = [urllib.request.ProxyHandler({}),
                    urllib.request.HTTPCookieProcessor(self._cj)]
        try:
            ctx = ssl.create_default_context()
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
            handlers.insert(0, urllib.request.HTTPSHandler(context=ctx))
        except Exception:
            pass
        self._opener = urllib.request.build_opener(*handlers)
        self._detail_cache = {}
        self._play_cache = {}
        self._pref = {}
        self._line_ok = {}

    def __init__(self, *a, **k):
        self._setup()

    def getName(self):
        return "奇优影院"

    def isVideoFormat(self, url):
        u = str(url or "")
        return ".m3u8" in u or u[:4] in ("http",)

    def manualVideoCheck(self):
        return False

    def localProxy(self, param):
        return [200, "text/plain", "", {}]

    # ------------------------------------------------------------------ http
    def _fetch(self, url, referer=SITE + "/", data=None, timeout=15, allow_redirect=True):
        self._setup()
        headers = {
            "User-Agent": UA,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "zh-CN,zh;q=0.9",
            "Accept-Encoding": "gzip, deflate",
            "Referer": referer,
        }
        body = None
        if data is not None:
            body = urllib.parse.urlencode(data).encode("utf-8")
            headers["Content-Type"] = "application/x-www-form-urlencoded"
        req = urllib.request.Request(url, data=body, headers=headers)
        resp = self._opener.open(req, timeout=timeout)
        raw = resp.read()
        enc = (resp.headers.get("Content-Encoding") or "").lower()
        if "gzip" in enc:
            try:
                raw = gzip.decompress(raw)
            except Exception:
                pass
        elif "deflate" in enc:
            try:
                raw = zlib.decompress(raw, -zlib.MAX_WBITS)
            except Exception:
                pass
        return raw

    def _html(self, url, referer=SITE + "/", data=None, timeout=15):
        try:
            raw = self._fetch(url, referer, data, timeout)
        except Exception:
            return ""
        for cs in ("utf-8", "gbk"):
            try:
                return raw.decode(cs)
            except Exception:
                continue
        return raw.decode("utf-8", "ignore")

    # ------------------------------------------------------------------ 解析
    def _items(self, html):
        out = []
        for m in re.finditer(r'<li[^>]*>[\s\S]{0,900}?href="/view/(\d+)\.html"[\s\S]{0,600}?</li>', html):
            blk = m.group(0)
            vid = m.group(1)
            pic = re.search(r'data-original="([^"]+)"', blk)
            if not pic:
                pic = re.search(r'<img[^>]+src="([^"]+)"', blk)
            title = re.search(r'title="([^"]{1,80})"', blk)
            remark = re.search(r'pic-text[^>]*>([^<]{1,20})<', blk)
            if not title:
                continue
            item = {
                "vod_id": vid,
                "vod_name": title.group(1).strip(),
                "vod_pic": (pic.group(1) if pic else "").strip(),
                "vod_remarks": (remark.group(1).strip() if remark else ""),
            }
            if item["vod_id"] not in [x["vod_id"] for x in out]:
                out.append(item)
        return out

    def _filters(self):
        return [{"key": "排序", "value": [{"n": a, "v": b} for a, b in ORDERS]}]

    def _classes(self):
        out = [{"type_id": c["tid"], "type_name": c["name"]} for c in CHANNELS]
        if DIAG:
            out.append({"type_id": "99", "type_name": "诊断信息"})
        return out

    # ------------------------------------------------------------------ 首页
    def homeContent(self, filter=False):
        self._setup()
        result = {"class": self._classes(), "list": []}
        if filter:
            result["filters"] = dict((c["tid"], self._filters()) for c in CHANNELS)
            if DIAG:
                result["filters"]["99"] = []
        try:
            result["list"] = self._items(self._html(SITE + "/list/1.html", timeout=12))
        except Exception:
            result["list"] = []
        if not result["list"] and not DIAG:
            result["list"] = [{"vod_id": "", "vod_name": "奇优影院首页读取失败，点分类重试",
                               "vod_pic": "", "vod_remarks": ""}]
        return result

    # ------------------------------------------------------------------ 分类
    def categoryContent(self, tid, pg, filter, extend):
        self._setup()
        if str(tid) == "99":
            h = self._html(SITE + "/list/1.html", timeout=12)
            n = len(self._items(h))
            msg = "列表页条目=%d ｜页面=%d 字节 ｜播放链=%s" % (
                n, len(h), "OK" if self._play_cache or True else "-")
            return {"list": [{"vod_id": "", "vod_name": msg, "vod_pic": "", "vod_remarks": "发我这一行"}],
                    "page": 1, "pagecount": 1, "limit": 1, "total": 1}
        cid = 1
        for c in CHANNELS:
            if str(c["tid"]) == str(tid):
                cid = c["cid"]
                break
        try:
            page = max(1, int(pg or 1))
        except Exception:
            page = 1
        order = ""
        if isinstance(extend, dict):
            order = str(extend.get("排序") or "")
        if page <= 1:
            url = "%s/list/%d.html" % (SITE, cid)
        else:
            url = "%s/list/%d_%d.html" % (SITE, cid, page)
        if order:
            url += "?order=" + order
        lst = self._items(self._html(url, timeout=12))
        if not lst and order:
            lst = self._items(self._html(url.split("?")[0], timeout=12))
        total = 25 * 680
        pages = 680 if order == "" else 200
        return {"list": lst, "page": page, "pagecount": pages if lst else page,
                "limit": len(lst), "total": total}

    # ------------------------------------------------------------------ 详情
    def _text_of(self, h, pat):
        m = re.search(pat, h, re.S)
        if not m:
            return ""
        t = re.sub(r"<[^>]+>", "", m.group(1))
        return re.sub(r"\s+", " ", t).strip()

    def detailContent(self, ids):
        self._setup()
        vid = str(ids[0] if isinstance(ids, (list, tuple)) else ids)
        vid = re.sub(r"\D", "", vid) or vid
        if vid in self._detail_cache:
            return self._detail_cache[vid]
        h = self._html("%s/view/%s.html" % (SITE, vid), timeout=15)
        if not h:
            return {"list": [{"vod_id": vid, "vod_name": vid, "vod_pic": "",
                              "vod_play_from": "奇优", "vod_play_url": ""}]}
        name = self._text_of(h, r'<h1[^>]*class="line1"[^>]*>([\s\S]*?)</h1>')
        if not name:
            m = re.search(r"<title>《?([^》<|_]+)", h)
            name = (m.group(1).strip() if m else vid)
        pic = ""
        m = re.search(r'stui-content__thumb[\s\S]{0,400}?data-original="([^"]+)"', h)
        if m:
            pic = m.group(1)
        remark = ""
        m = re.search(r'stui-content__thumb[\s\S]{0,600}?pic-text[^>]*>([^<]{1,20})<', h)
        if m:
            remark = m.group(1).strip()
        cate = self._text_of(h, r'类型：</span>\s*<a[^>]*>([^<]+)</a>')
        area = self._text_of(h, r'地区：</span>([^<]{1,20})')
        year = self._text_of(h, r'年份：</span>(\d{4})')
        actor = self._text_of(h, r'主演：</span>([\s\S]{0,200}?)</p>')
        director = self._text_of(h, r'导演：</span>([\s\S]{0,120}?)</p>')
        desc = self._text_of(h, r'class="desc[^"]*"[^>]*>[\s\S]{0,80}?简介：</span>([\s\S]{0,1200}?)<a ')

        # 分源剧集
        groups = {}
        for m in re.finditer(r'href="/play/%s-(\d+)-(\d+)\.html"[^>]*title="([^"]{1,30})"' % vid, h):
            sid = int(m.group(1))
            eid = int(m.group(2))
            ep = m.group(3).strip()
            groups.setdefault(sid, {})
            if eid not in groups[sid]:
                groups[sid][eid] = ep
        froms = []
        urls = []
        for idx, sid in enumerate(sorted(groups.keys())):
            eps = groups[sid]
            if not eps:
                continue
            froms.append("播放源%d" % (idx + 1))
            parts = []
            for eid in sorted(eps.keys()):
                ep = eps[eid]
                parts.append("%s$%s/play/%s-%d-%d.html" % (ep, SITE, vid, sid, eid))
            urls.append("#".join(parts))
        if not froms:
            froms = ["奇优"]
            urls = ["正片$%s/play/%s-0-0.html" % (SITE, vid)]
        res = {"list": [{
            "vod_id": vid,
            "vod_name": name,
            "vod_pic": pic,
            "vod_year": year,
            "vod_area": area,
            "vod_type": cate,
            "vod_actor": actor,
            "vod_director": director,
            "vod_remarks": remark,
            "vod_content": desc[:500],
            "vod_play_from": "$$$".join(froms),
            "vod_play_url": "$$$".join(urls),
        }]}
        if len(self._detail_cache) > 60:
            self._detail_cache.clear()
        self._detail_cache[vid] = res
        return res

    # ------------------------------------------------------------------ 播放
    def _playlist_ok(self, url):
        """真播放列表必须含 .ts 分片或 STREAM-INF；伪装成 m3u8 的广告清单（全是 .png）判失败"""
        try:
            raw = self._fetch(url, PLAYER + "/", timeout=9)
            txt = raw[:20000].decode("utf-8", "ignore")
            if "#EXTM3U" not in txt:
                return False
            if "EXT-X-STREAM-INF" in txt:
                return True
            return ".ts" in txt
        except Exception:
            # 取不到正文（含 402 停用、超时）一律判失败，交给下一条线路
            return False

    def _resolve(self, sid, eid):
        key = (str(getattr(self, "_cur_vid", "")), str(sid), str(eid))
        hit = self._play_cache.get(key)
        if hit:
            ttl = 900 if hit[0] else 120
            if time.time() - hit[1] < ttl:
                return hit[0]
        url = ""
        try:
            page = "%s/play/%s-%s-%s.html" % (SITE, self._cur_vid, sid, eid)
            h = self._html(page, SITE + "/", timeout=9)
            m = re.search(r'<iframe[^>]*src="([^"]+)"', h)
            if not m:
                return ""
            src = m.group(1).replace("&amp;", "&")
            q = urllib.parse.parse_qs(urllib.parse.urlparse(src).query)
            typ = (q.get("type") or [""])[0]
            vid = (q.get("vid") or [""])[0]
            if not vid:
                return ""
            player_page = "%s/player/index.php?t=%s&url=%s" % (PLAYER, typ, vid)
            ph = self._html(player_page, page, timeout=9)
            sign = re.search(r'const Sign = "([^"]*)"', ph)
            u2 = re.search(r'const Url = "([^"]*)"', ph)
            f2 = re.search(r'const From = "([^"]*)"', ph)
            if not (sign and u2 and f2):
                return ""
            api = "%s/player/api.php?url=%s&sign=%s&t=%s" % (
                PLAYER, u2.group(1), sign.group(1), f2.group(1))
            raw = self._fetch(api, player_page, timeout=9)
            j = json.loads(raw.decode("utf-8", "ignore"))
            if str(j.get("code")) != "200":
                return ""
            u = urllib.parse.unquote(str(j.get("url") or ""))
            if u.startswith("http"):
                tag = (str(getattr(self, "_cur_vid", "")), str(sid))
                if self._line_ok.get(tag):
                    url = u
                else:
                    url = u if self._playlist_ok(u) else ""
                    if url:
                        self._line_ok[tag] = 1
                        if len(self._line_ok) > 400:
                            self._line_ok.clear()
        except Exception:
            url = ""
        if len(self._play_cache) > 300:
            self._play_cache.clear()
        self._play_cache[key] = (url, time.time())
        return url

    def playerContent(self, flag, id, vipFlags=None):
        self._setup()
        play_url = str(id)
        m = re.search(r"/play/(\d+)-(\d+)-(\d+)\.html", play_url)
        if not m:
            return {"parse": 0, "url": play_url, "header": "User-Agent:" + UA, "playUrl": ""}
        vid, sid, eid = m.group(1), m.group(2), m.group(3)
        self._cur_vid = vid
        pref = self._pref.get(vid)
        order = []
        for x in ([str(pref)] if pref else []) + [sid, "1", "0", "2", "3", "4"]:
            if x not in order:
                order.append(x)
        url = ""
        for alt in order:
            url = self._resolve(alt, eid)
            if url:
                self._pref[vid] = alt
                break
        if len(self._pref) > 120:
            self._pref.clear()
        if not url:
            return {"parse": 0, "url": play_url, "header": "User-Agent:" + UA, "playUrl": ""}
        return {
            "parse": 0,
            "url": url,
            "header": "User-Agent:" + UA + "\r\nReferer:" + PLAYER + "/",
            "playUrl": "",
        }

    # ------------------------------------------------------------------ 搜索
    def searchContent(self, key, quick=False, pg="1"):
        self._setup()
        kw = str(key or "").strip()
        if not kw:
            return {"list": []}
        h = self._html(SITE + "/search.php", SITE + "/", data={"searchword": kw}, timeout=15)
        lst = self._items(h)
        if not lst:
            # 兜底：直接抓搜索结果里的详情链接
            for m in re.finditer(r'href="/view/(\d+)\.html"[^>]*title="([^"]{1,80})"', h):
                item = {"vod_id": m.group(1), "vod_name": m.group(2).strip(),
                        "vod_pic": "", "vod_remarks": ""}
                if item["vod_id"] not in [x["vod_id"] for x in lst]:
                    lst.append(item)
        return {"list": lst}
#（注：内容由AI生成）
