# -*- coding: utf-8 -*-
"""
遮天法 v3.0+ · 奇优影院（qiyou03.com）专用源
================================================
代号：九秘归一 · 道宫铸基 · 双线取流

站点判定：
    CMS        : MacCMS10 + stui 模板（伪静态，无 JSON 接口）
    防御等级    : 1  →  道宫·五脏神藏（DaoGong_ShenZang）
    关键特征    : 播放页外链 iframe 解析（第三方 jiexi / 玩家页）+ 302 取流

九秘落点：
    临 荒塔      : UA 池 + 完整请求头 + 多域名候选
    斗 吞天魔罐  : 列表/搜索/详情 BS4 与正则双引擎
    者 无始钟    : safe_call / 指数退避
    皆 仙珍图    : m3u8 绝对化（master 相对分片修复）
    列 虚空镜    : Referer 伪装穿透
    前 不死天刀  : 播放地址 5 层提取（player-data / api-sign / 直链 / iframe / 兜底）
    行 行字诀    : 随机节奏
    阵 诛仙阵图  : 本地 HTTP 代理（localProxy 用）
    兵 诛仙四剑  : 解密工具（本站未启用，保留接口）
    逆 逆向      : 签名/Protobuf 工具（本站未启用，保留接口）

铁律执行：引号闭合 / 括号闭合 / 防递归 / 模块与对象区分 / 配置优先 /
          参数必用 / 异常分级 / 自检必跑 / getName 必补 / isVideoFormat 必补。
"""

from __future__ import print_function

import base64
import binascii
import hashlib
import json
import random
import re
import sys
import threading
import time
from urllib.parse import quote, unquote, urljoin, urlparse

try:
    import html as html_lib
except ImportError:  # pragma: no cover
    class _HtmlShim(object):
        @staticmethod
        def unescape(text):
            return text

    html_lib = _HtmlShim()

# 装载器环境可能是 3.6 / 裁切版 Python：所有非必需依赖一律软降级
try:
    from typing import Dict, List, Optional, Tuple
except ImportError:  # pragma: no cover
    class _AnyType(object):
        def __getitem__(self, item):
            return self

    Dict = List = Optional = Tuple = _AnyType()

# 阵字秘代理依赖 http.server（3.7 才有 ThreadingHTTPServer），缺失则只关代理
try:
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
    HAS_HTTP_SERVER = True
except ImportError:  # pragma: no cover
    BaseHTTPRequestHandler = object
    ThreadingHTTPServer = None
    HAS_HTTP_SERVER = False

# urllib 兜底：装载器没装 requests 时的唯一出路
try:
    from urllib.request import Request as _UrlRequest, urlopen as _urlopen
    from urllib.error import HTTPError as _HTTPError, URLError as _URLError
    HAS_URLLIB = True
except ImportError:  # pragma: no cover
    HAS_URLLIB = False

try:
    import requests
except ImportError:  # 优雅降级：缺依赖不崩溃
    requests = None

try:
    from bs4 import BeautifulSoup  # noqa: F401
    HAS_BS4 = True
except ImportError:
    HAS_BS4 = False

try:
    import urllib3
    urllib3.disable_warnings()
except Exception:
    pass

VERSION = "3.0+"
REALM_NAME = "道宫"
LOG_PATH = "/tmp/qiyou03_spider.log"


def plog(stage, message):
    """装载器里唯一的可观测手段：写文件，方便抓日志回来。"""
    try:
        with open(LOG_PATH, "a", encoding="utf-8") as fp:
            fp.write("%s [%s] %s\n" % (time.strftime("%Y-%m-%d %H:%M:%S"), stage, message))
    except Exception:
        pass


class _PlainResponse(object):
    """urllib 结果的 requests.Response 同形替身（最小可用子集）。"""

    def __init__(self, url, status, headers, content, charset="utf-8"):
        self.url = url
        self.status_code = status
        self.headers = headers
        self.content = content or b""
        self.encoding = charset

    @property
    def text(self):
        try:
            return self.content.decode(self.encoding or "utf-8", "ignore")
        except (LookupError, UnicodeDecodeError):
            return self.content.decode("utf-8", "ignore")

    def raise_for_status(self):
        if self.status_code and self.status_code >= 400:
            raise IOError("HTTP %s" % self.status_code)


try:
    from functools import wraps as _wraps
except ImportError:  # pragma: no cover
    def _wraps(func):
        def _keep(f):
            return f
        return _keep


FALLBACK_CLASSES = [
    {"type_id": "1", "type_name": "电影"},
    {"type_id": "2", "type_name": "电视剧"},
    {"type_id": "3", "type_name": "动漫"},
    {"type_id": "4", "type_name": "综艺"},
]


def guard(stage, fallback_factory):
    """接口级兜底：装载器里任何异常都不得让 UI 空白。"""
    def decorator(func):
        @_wraps(func)
        def wrapper(self, *args, **kwargs):
            try:
                result = func(self, *args, **kwargs)
                return result
            except Exception as exc:
                message = "%s: %s" % (type(exc).__name__, exc)
                plog(stage, "EXC " + message)
                try:
                    self.log.error(getattr(self, "realm_name", REALM_NAME), message)
                except Exception:
                    pass
                return fallback_factory()
        return wrapper
    return decorator


# ============================================================================
# 0. 全局配置（铁律 5：一切可配，禁止硬编码）
# ============================================================================

DEFAULT_CONFIG = {
    "name": "奇优影院",
    "host": "https://www.qiyou03.com",
    "api_base": "",

    # 临字秘：域名候选（站点存在 qiyou03 / qiyou07 多镜像）
    "domain_candidates": [
        "https://www.qiyou03.com",
        "https://www.qiyou07.com",
    ],

    # 铁律 5：端点全部走配置
    "endpoints": {
        "home": "/index.html",
        "category": "/list/{tid}.html",
        "category_page": "/list/{tid}_{pg}.html",
        "detail": "/view/{id}.html",
        "search": "/search.php",
        "play": "/play/{id}-{sid}-{eid}.html",
    },

    "pagination": {
        "page_param": "page",
        "page_size": 25,
        "page_start": 1,
    },

    # 分类黑名单：站内 tid=6「伦理」为成人擦边分区，默认不接入
    "category_blacklist": ["6"],

    "parsing": {
        # 列表/搜索共用：卡片锚点必须带 stui-vodlist__thumb
        "item_anchor_class": "stui-vodlist__thumb",
        "use_bs4": HAS_BS4,
        "fallback_regex": True,
        "pic_attrs": ["data-original", "data-src", "src"],
        "max_items": 60,
    },

    "detail": {
        "name_re": r'<h1 class="line1">(.*?)</h1>',
        "type_re": r'类型：</span>\s*<a[^>]*>(.*?)</a>',
        "area_re": r'地区：</span>\s*([^<\s]+)',
        "year_re": r'年份：</span>\s*(\d{4})',
        "actor_re": r'主演：</span>\s*([^<]*)',
        "director_re": r'导演：</span>\s*([^<]*)',
        "remark_re": r'<span class="pic-text text-right">(.*?)</span>',
        "update_re": r'更新：</span>\s*([^<]*)',
        "desc_re": r'简介：</span>\s*(.*?)\s*<a href="#desc"',
        "tab_re": r'href="#(down\d+)">([^<]+)</a>',
        "pane_re": r'<div class="tab-pane fade',
        "pane_id_re": r'id="(down\d+)"',
        "episode_re": r'href="(/play/[^"]+)"[^>]*title="([^"]*)"',
    },

    # 播放源排序：数值越小越靠前；源1 走 cmxapi 挑战型 CDN，压到末尾
    # 实测抽样（6 部片 × 首集）：源1 67% / 源2 60% / 源5 100%(n=2) / 源3 33% / 源4 33%
    "source_rank": {
        "播放源2": 10,
        "播放源5": 12,
        "播放源1": 15,
        "播放源3": 30,
        "播放源4": 40,
    },

    "encryption": {
        "enabled": False,
        "type": "aes-128-cbc",
        "key": "",
        "iv": "",
    },

    "proxy": {
        "enabled": True,
        "port": 9979,
        "fallback_ports": [9980, 9981, 9982],
        "referer": "https://www.qiyou03.com/",
    },

    "m3u8_clean": {
        "enabled": False,
        "absolutize": True,
        "absolutize_max_bytes": 20000,
        "ad_keywords": ["ad", "ads", "advert", "guanggao", "sponsor"],
        "min_duration": 1.2,
        "skip_first_n": 0,
    },

    "retry": {
        "max_retries": 3,
        "backoff_factor": 1.0,
        "timeout": 15,
    },

    "delay": {
        "enabled": False,
        "min_seconds": 0.3,
        "max_seconds": 0.9,
    },

    "player_extract": {
        # 前字秘 5 层策略（真实有效顺序，非占位）
        "layers": [
            {"name": "player_data_json", "type": "json_script"},
            {"name": "api_sign_flow", "type": "api_sign"},
            {"name": "direct_m3u8", "type": "regex"},
            {"name": "iframe_src", "type": "iframe"},
            {"name": "escaped_path", "type": "regex_escape"},
        ]
    },

    "protobuf": {"enabled": False, "endpoint": "", "decode_finger": "",
                 "decode_id": "", "decode_sk": ""},
    "signature": {"enabled": False, "type": "md5", "secret_key": "",
                  "params_order": "alphabetical",
                  "exclude_params": ["sign", "signature"]},

    # 铁律 1：外层单引号，内部双引号天然安全，不依赖 \" 转义
    "headers": {
        "User-Agent": ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                       "AppleWebKit/537.36 (KHTML, like Gecko) "
                       "Chrome/131.0.0.0 Safari/537.36"),
        "Accept": ("text/html,application/xhtml+xml,application/xml;q=0.9,"
                   "image/avif,image/webp,*/*;q=0.8"),
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "sec-ch-ua": '"Chromium";v="131", "Not_A Brand";v="24"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Windows"',
        "Upgrade-Insecure-Requests": "1",
    },

    "ua_pool": [
        ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
         "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"),
        ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
         "(KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"),
        ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) "
         "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"),
        ("Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 "
         "(KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"),
    ],

    "debug": False,
}


# ============================================================================
# 1. 基础设施：日志 / 配置单例
# ============================================================================

class ShadowLog(object):
    """静默日志：debug 打开时打到 stdout，TVBox 下不污染协议流。"""

    def __init__(self, debug=False):
        self.debug = debug

    def _out(self, level, tag, msg):
        if self.debug:
            print("[%s][%s] %s" % (level, tag, msg))

    def info(self, tag, msg):
        self._out("INFO", tag, msg)

    def warning(self, tag, msg):
        self._out("WARN", tag, msg)

    def error(self, tag, msg):
        self._out("ERROR", tag, msg)


class RealmConfig(object):
    """配置单例。get 支持点号路径，避免多层嵌套取值踩空。"""

    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super(RealmConfig, cls).__new__(cls)
            cls._instance._config = json.loads(json.dumps(DEFAULT_CONFIG))
        return cls._instance

    @property
    def _cfg(self):
        return self._config

    def get(self, *keys, **kwargs):
        default = kwargs.get("default")
        if not keys:
            return default
        current = self._config
        for key in keys:
            if isinstance(key, str) and "." in key and not isinstance(current, dict):
                return default
            if isinstance(key, str) and "." in key:
                parts = key.split(".")
            else:
                parts = [key]
            for part in parts:
                if isinstance(current, dict) and part in current:
                    current = current[part]
                elif isinstance(current, (list, tuple)) and str(part).isdigit():
                    idx = int(part)
                    if idx < len(current):
                        current = current[idx]
                    else:
                        return default
                else:
                    return default
        return current

    def set(self, value, *keys):
        if not keys:
            return self._config
        current = self._config
        for key in keys[:-1]:
            if key not in current or not isinstance(current[key], dict):
                current[key] = {}
            current = current[key]
        current[keys[-1]] = value
        return self._config

    def load(self, path: str) -> bool:
        """加载外部 YAML/JSON 覆盖配置（缺 PyYAML 时静默失败）。"""
        try:
            with open(path, "r", encoding="utf-8") as fp:
                raw = fp.read()
            if path.lower().endswith((".yaml", ".yml")):
                try:
                    import yaml
                except ImportError:
                    return False
                patch = yaml.safe_load(raw) or {}
            else:
                patch = json.loads(raw)
            self._merge(self._config, patch)
            return True
        except Exception:
            return False

    @staticmethod
    def _merge(base, patch):
        for key, value in (patch or {}).items():
            if isinstance(value, dict) and isinstance(base.get(key), dict):
                RealmConfig._merge(base[key], value)
            else:
                base[key] = value


# ============================================================================
# 2. 九秘能力库
# ============================================================================

class ZheZiMi(object):
    """者字秘 · 无始钟：不死之身。"""

    @staticmethod
    def safe_call(func, *args, **kwargs):
        try:
            return func(*args, **kwargs)
        except Exception:
            return None

    @staticmethod
    def safe_get(data, key, default=""):
        """支持点号路径与列表下标：safe_get(d, 'data.list.0.title')"""
        if data is None:
            return default
        current = data
        for part in str(key).split("."):
            if isinstance(current, dict):
                if part not in current:
                    return default
                current = current[part]
            elif isinstance(current, (list, tuple)):
                if not part.isdigit() or int(part) >= len(current):
                    return default
                current = current[int(part)]
            else:
                return default
        return current if current is not None else default

    @staticmethod
    def retry_with_backoff(func, max_retries=3, backoff_factor=1.0, logger=None, tag=""):
        last_error = None
        for attempt in range(max(1, int(max_retries))):
            try:
                return func()
            except Exception as exc:  # 分级处理在下层，这里只负责重生
                last_error = exc
                if attempt >= max_retries - 1:
                    break
                delay = backoff_factor * (2 ** attempt) + random.random() * 0.3
                if logger:
                    logger.warning(tag, "第 %d 次失败(%s)，%.1fs 后重试"
                                   % (attempt + 1, type(exc).__name__, delay))
                time.sleep(delay)
        if logger and last_error is not None:
            logger.error(tag, "重试耗尽: %s: %s" % (type(last_error).__name__, last_error))
        return None


class BingZiMi(object):
    """兵字秘 · 诛仙四剑：万法解密。本站未启用，保留完整接口。"""

    @staticmethod
    def base64_decode(data):
        if not data:
            return ""
        text = str(data).strip().replace("\n", "")
        text += "=" * (-len(text) % 4)
        try:
            return base64.b64decode(text).decode("utf-8", "ignore")
        except (binascii.Error, ValueError):
            try:
                return base64.urlsafe_b64decode(text).decode("utf-8", "ignore")
            except Exception:
                return ""

    @staticmethod
    def url_decode(data):
        try:
            return unquote(str(data))
        except Exception:
            return ""

    @staticmethod
    def xor_decrypt(data, key=18, prefix_bytes=4096):
        if not data:
            return b""
        raw = data if isinstance(data, bytes) else str(data).encode("utf-8", "ignore")
        limit = min(len(raw), max(0, int(prefix_bytes)))
        buf = bytearray(raw)
        for i in range(limit):
            buf[i] ^= key
        return bytes(buf)

    @staticmethod
    def aes_cbc_decrypt(encrypted_data, key, iv=None, iv_prefix=True, input_format="hex"):
        try:
            from Crypto.Cipher import AES
        except ImportError:
            return ""
        try:
            if input_format == "hex":
                raw = bytes.fromhex(str(encrypted_data))
            elif input_format == "base64":
                raw = base64.b64decode(str(encrypted_data))
            else:
                raw = encrypted_data

            key_bytes = hashlib.md5(str(key).encode()).hexdigest()[:16].encode() \
                if len(str(key)) != 16 else str(key).encode()
            if iv is None and iv_prefix:
                iv_bytes, raw = raw[:16], raw[16:]
            else:
                iv_bytes = (str(iv).encode() if iv else b"0" * 16)[:16]
            cipher = AES.new(key_bytes, AES.MODE_CBC, iv_bytes)
            plain = cipher.decrypt(raw)
            return plain[:-plain[-1]].decode("utf-8", "ignore") if plain else ""
        except Exception:
            return ""

    @classmethod
    def multi_layer_decrypt(cls, data, methods=None):
        methods = methods or ["base64", "url"]
        current = data
        for method in methods:
            if method == "base64":
                current = cls.base64_decode(current)
            elif method == "url":
                current = cls.url_decode(current)
            elif method == "hex":
                try:
                    current = bytes.fromhex(str(current)).decode("utf-8", "ignore")
                except ValueError:
                    return current
            if not current:
                return ""
        return current


class DouZiMi(object):
    """斗字秘 · 吞天魔罐：战斗解析。"""

    @staticmethod
    def clean_text(raw):
        if not raw:
            return ""
        text = re.sub(r"<script[\s\S]*?</script>", "", str(raw), flags=re.I)
        text = re.sub(r"<[^>]+>", " ", text)
        text = html_lib.unescape(text)
        text = text.replace("\u3000", " ").replace("\xa0", " ")
        return re.sub(r"\s+", " ", text).strip()

    @staticmethod
    def fix_pic(url, host="", proxy_func=None):
        if not url:
            return ""
        url = str(url).strip()
        if url.startswith("//"):
            url = "https:" + url
        elif url.startswith("/"):
            url = (host or "").rstrip("/") + url
        elif not url.startswith("http"):
            url = (host or "").rstrip("/") + "/" + url.lstrip("/")
        if proxy_func:
            try:
                proxied = proxy_func(url)
                if proxied:
                    return proxied
            except Exception:
                return url
        return url

    @staticmethod
    def extract_by_regex(text, patterns=None):
        patterns = patterns or []
        for rule in patterns:
            try:
                found = re.search(rule["pattern"], text or "", re.S)
                if found:
                    group = rule.get("group", 1)
                    value = found.group(group) if found.groups() else found.group(0)
                    if value:
                        return value.strip()
            except (KeyError, IndexError, re.error):
                continue
        return ""

    @staticmethod
    def parse_video_list(html_text, config=None):
        """列表页/搜索页统一抽取：BS4 优先，正则兜底（同一套选择器）。"""
        cfg = config or RealmConfig()
        parsing = cfg.get("parsing", default={}) or {}
        anchor_class = parsing.get("item_anchor_class", "stui-vodlist__thumb")
        pic_attrs = parsing.get("pic_attrs", ["data-original", "data-src", "src"])
        limit = int(parsing.get("max_items", 60))
        items, seen = [], set()

        def _push(vod_id, name, pic, remark):
            if not vod_id or vod_id in seen or len(items) >= limit:
                return
            seen.add(vod_id)
            items.append({
                "vod_id": vod_id,
                "vod_name": DouZiMi.clean_text(name),
                "vod_pic": DouZiMi.fix_pic(pic, cfg.get("host", default="")),
                "vod_remarks": DouZiMi.clean_text(remark),
            })

        if HAS_BS4 and parsing.get("use_bs4", True):
            try:
                soup = BeautifulSoup(html_text, "html.parser")
                for anchor in soup.find_all("a", class_=lambda c: c and anchor_class in c):
                    href = anchor.get("href", "")
                    found = re.search(r"/view/(\d+)\.html", href)
                    if not found:
                        continue
                    pic = ""
                    for attr in pic_attrs:
                        pic = pic or anchor.get(attr, "")
                    if not pic:
                        img = anchor.find("img")
                        pic = img.get("data-original", "") if img else ""
                    remark_node = anchor.find("span", class_="pic-text")
                    remark = remark_node.get_text(strip=True) if remark_node else ""
                    _push(found.group(1), anchor.get("title", ""), pic, remark)
                if items:
                    return items
            except Exception:
                pass

        # 正则兜底：不依赖 bs4 的 class 匹配细节
        anchor_re = re.compile(
            r'<a[^>]+class="[^"]*%s[^"]*"[^>]*>' % re.escape(anchor_class), re.I)
        for match in anchor_re.finditer(html_text or ""):
            tag = match.group(0)
            href_m = re.search(r'href="([^"]+)"', tag)
            if not href_m:
                continue
            vod_m = re.search(r"/view/(\d+)\.html", href_m.group(1))
            if not vod_m:
                continue
            title_m = re.search(r'title="([^"]*)"', tag)
            pic = ""
            for attr in pic_attrs:
                attr_m = re.search(r'%s="([^"]+)"' % re.escape(attr), tag)
                if attr_m:
                    pic = attr_m.group(1).replace("&amp;", "&")
                    break
            tail = (html_text or "")[match.end(): match.end() + 400]
            remark_m = re.search(r'<span class="pic-text[^"]*">(.*?)</span>', tail, re.S)
            _push(vod_m.group(1),
                  title_m.group(1) if title_m else "",
                  pic,
                  remark_m.group(1) if remark_m else "")
        return items


class JieZiMi(object):
    """皆字秘 · 仙珍图：净世咒（m3u8 清洗与绝对化）。"""

    @staticmethod
    def absolutize_m3u8(text, base_url):
        """把 master/媒体播放列表中的相对 URI 转绝对，修复 lz 类线路。"""
        if not text or not base_url:
            return text
        out = []
        for line in text.splitlines():
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                out.append(line)
                continue
            out.append(urljoin(base_url, stripped))
        return "\n".join(out)

    @staticmethod
    def clean_m3u8(text, base_url="", config=None):
        """广告分片识别与清洗：关键词 + 过短时长 + 前 N 段非主路径。"""
        if not text:
            return ""
        cfg = config or RealmConfig()
        m3u8_cfg = cfg.get("m3u8_clean", default={}) or {}
        ad_keywords = [k.lower() for k in m3u8_cfg.get("ad_keywords", [])]
        min_duration = float(m3u8_cfg.get("min_duration", 1.2))
        skip_first = int(m3u8_cfg.get("skip_first_n", 0))

        lines = text.splitlines()
        header, segments, current_duration, seq = [], [], None, None
        for line in lines:
            stripped = line.strip()
            if stripped.startswith("#EXT-X-MEDIA-SEQUENCE:"):
                seq = stripped
            if stripped.startswith("#EXT-X-ENDLIST") or stripped.startswith("#EXTINF"):
                pass
            if stripped.startswith("#EXTINF"):
                try:
                    current_duration = float(stripped[8:].split(",")[0])
                except (ValueError, IndexError):
                    current_duration = None
                segments.append(["", stripped, current_duration, None])
            elif stripped and not stripped.startswith("#"):
                if segments:
                    segments[-1][3] = stripped
            elif stripped.startswith("#"):
                if segments:
                    segments[-1][0] = stripped
                else:
                    header.append(stripped)
            else:
                header.append(stripped)

        kept, removed = [], 0
        for index, (tag, extinf, duration, uri) in enumerate(segments):
            if not uri:
                continue
            low = uri.lower()
            is_ad = any(keyword in low for keyword in ad_keywords)
            if duration is not None and duration < min_duration:
                is_ad = True
            if index < skip_first:
                is_ad = True
            if is_ad:
                removed += 1
                continue
            if tag:
                kept.append(tag)
            kept.append(extinf)
            kept.append(uri)

        if base_url:
            kept = [JieZiMi.absolutize_m3u8(line, base_url) if not line.startswith("#")
                    else line for line in kept]

        if seq and removed:
            try:
                number = int(str(seq).split(":")[1]) + removed
                seq = "#EXT-X-MEDIA-SEQUENCE:%d" % number
            except (ValueError, IndexError):
                pass

        rebuilt = []
        for line in header:
            if line.startswith("#EXT-X-MEDIA-SEQUENCE:") and seq:
                rebuilt.append(seq)
            else:
                rebuilt.append(line)
        if seq and not any(x.startswith("#EXT-X-MEDIA-SEQUENCE:") for x in rebuilt):
            rebuilt.append(seq)
        rebuilt.extend(kept)
        if "#EXT-X-ENDLIST" not in rebuilt:
            rebuilt.append("#EXT-X-ENDLIST")
        return "\n".join(rebuilt)


class LieZiMi(object):
    """列字秘 · 虚空镜：Referer 伪装、防盗链穿透。"""

    @staticmethod
    def build_headers_with_referer(target_url, source_url="", extra=None):
        headers = dict(RealmConfig().get("headers", default={}) or {})
        referer = source_url or target_url
        headers["Referer"] = referer
        try:
            parsed = urlparse(target_url)
            if parsed.scheme and parsed.netloc:
                headers["Origin"] = "%s://%s" % (parsed.scheme, parsed.netloc)
        except Exception:
            pass
        if extra:
            headers.update(extra)
        return headers

    @staticmethod
    def break_referer_lock(url, config=None):
        cfg = config or RealmConfig()
        return LieZiMi.build_headers_with_referer(
            url, source_url=cfg.get("proxy", "referer", default="") or "")


class XingZiMi(object):
    """行字秘 · 行字诀：访问节奏控制。"""

    @staticmethod
    def random_delay(config=None):
        cfg = config or RealmConfig()
        delay_cfg = cfg.get("delay", default={}) or {}
        if not delay_cfg.get("enabled"):
            return 0.0
        wait = random.uniform(float(delay_cfg.get("min_seconds", 0.3)),
                              float(delay_cfg.get("max_seconds", 0.9)))
        time.sleep(wait)
        return wait

    @staticmethod
    def paced_request(func, *args, **kwargs):
        XingZiMi.random_delay(kwargs.pop("config", None))
        return func(*args, **kwargs)


class QianZiMi(object):
    """前字秘 · 不死天刀：播放地址多层提取。"""

    @staticmethod
    def extract_player_url(html_text, config=None):
        """返回 (url, 命中层名, 解析页最终地址)。"""
        cfg = config or RealmConfig()
        text = html_text or ""

        # 第 1 层：<script id="player-data"> JSON（jiexi.kuaijiz.com 系）
        found = re.search(r'id="player-data"[^>]*>([\s\S]*?)</script>', text)
        if found:
            payload = QianZiMi._loads(found.group(1))
            url = payload.get("url") or payload.get("m3u8") or ""
            if url:
                return url.replace("\\/", "/"), "player_data_json", ""

        # 第 2 层：artplayer「Url/Sign/From」签名流（玩家页 api.php）
        has_flow = all(x in text for x in ("const Url", "const Sign", "api.php"))
        if has_flow:
            return "", "api_sign_flow", ""

        # 第 3 层：直链 m3u8 / mp4
        direct = re.search(r'https?://[^\s"\'<>\\]+?\.(?:m3u8|mp4)(?:\?[^\s"\'<>\\]*)?', text)
        if direct:
            return direct.group(0).replace("\\/", "/"), "direct_m3u8", ""

        # 第 4 层：外链 iframe（由上层继续跟进）
        iframe = re.search(r'<iframe[^>]+src="([^"]+)"', text)
        if iframe:
            return iframe.group(1).replace("&amp;", "&"), "iframe_src", ""

        # 第 5 层：斜杠转义残留
        escaped = re.search(r'https?:\\/\\/[^"\']+?\.m3u8[^"\']*', text)
        if escaped:
            return escaped.group(0).replace("\\/", "/"), "escaped_path", ""
        return "", "none", ""

    @staticmethod
    def _loads(raw):
        raw = (raw or "").strip()
        try:
            return json.loads(raw)
        except ValueError:
            try:
                return json.loads(raw.replace("\\/", "/"))
            except ValueError:
                return {}


class ZhenZiMi(object):
    """阵字秘 · 诛仙阵图：本地 HTTP 代理。"""

    _port = 0
    _server = None
    _lock = threading.Lock()
    _texts = {}

    @classmethod
    def start_proxy(cls, config=None):
        cfg = config or RealmConfig()
        if not HAS_HTTP_SERVER:  # 3.6 及裁切版 Python：代理整体关闭，不影响出片
            return 0
        if cls._server is not None:
            return cls._port
        proxy_cfg = cfg.get("proxy", default={}) or {}
        if not proxy_cfg.get("enabled", True):
            return 0
        ports = [int(proxy_cfg.get("port", 9979))] + \
                [int(p) for p in proxy_cfg.get("fallback_ports", [])]
        for port in ports:
            try:
                handler = cls._make_handler(cfg)
                server = ThreadingHTTPServer(("127.0.0.1", port), handler)
                server.daemon_threads = True
                cls._server, cls._port = server, port
                threading.Thread(target=server.serve_forever, daemon=True).start()
                return port
            except Exception:
                continue
        return 0

    @classmethod
    def proxy_url(cls, url):
        if not cls._port:
            return url
        return "http://127.0.0.1:%d/%s" % (cls._port, quote(url, safe=""))

    @classmethod
    def register_text(cls, text):
        """登记内存播放列表，返回可被播放器访问的本地地址（清洗后回灌）。"""
        if not text:
            return ""
        token = hashlib.md5(text.encode("utf-8")).hexdigest()[:12]
        cls._texts[token] = text
        if not cls._port:
            return ""
        return "http://127.0.0.1:%d/__t/%s.m3u8" % (cls._port, token)

    @classmethod
    def _make_handler(cls, cfg):
        referer = cfg.get("proxy", "referer", default="") or ""
        ua = cfg.get("headers", "User-Agent", default="Mozilla/5.0")
        texts = cls._texts

        class _Proxy(BaseHTTPRequestHandler):
            protocol_version = "HTTP/1.1"

            def log_message(self, fmt, *args):  # 静默
                return

            def do_GET(self):
                if self.path.startswith("/__t/"):
                    token = self.path[len("/__t/"):].split(".")[0]
                    body = texts.get(token, "").encode("utf-8")
                    self.send_response(200 if body else 404)
                    self.send_header("Content-Type", "application/vnd.apple.mpegurl")
                    self.send_header("Content-Length", str(len(body)))
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.end_headers()
                    self.wfile.write(body)
                    return
                target = unquote(self.path.lstrip("/"))
                if not target.startswith("http"):
                    self.send_error(404)
                    return
                headers = {"User-Agent": ua, "Referer": referer, "Accept": "*/*"}
                try:
                    resp = requests.get(target, headers=headers, timeout=20,
                                        verify=False, stream=True)
                    ctype = resp.headers.get("Content-Type", "application/octet-stream")
                    body = b"".join(resp.iter_content(65536))
                    self.send_response(200)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Length", str(len(body)))
                    self.send_header("Access-Control-Allow-Origin", "*")
                    self.end_headers()
                    self.wfile.write(body)
                except Exception:
                    self.send_error(502)

        return _Proxy


class NiZiMi(object):
    """逆字秘 · 逆向工程：签名 / Protobuf（本站未启用，保留实现）。"""

    @staticmethod
    def _varint(value):
        out = b""
        while True:
            bits = value & 0x7F
            value >>= 7
            if value:
                out += bytes([bits | 0x80])
            else:
                out += bytes([bits])
                return out

    @classmethod
    def protobuf_encode(cls, data, message_type="Request"):
        out = b""
        for field_id, value in sorted((data or {}).items(), key=lambda x: str(x[0])):
            try:
                fid = int(field_id)
            except (TypeError, ValueError):
                continue
            if isinstance(value, int):
                out += cls._varint(fid << 3 | 0) + cls._varint(value)
            elif isinstance(value, str):
                raw = value.encode("utf-8")
                out += cls._varint(fid << 3 | 2) + cls._varint(len(raw)) + raw
            elif isinstance(value, bytes):
                out += cls._varint(fid << 3 | 2) + cls._varint(len(value)) + value
        return out

    @staticmethod
    def protobuf_decode(data, message_type="Response"):
        result, index, length = {}, 0, len(data or b"")
        try:
            while index < length:
                key, index = NiZiMi._read_varint(data, index)
                field_id, wire = key >> 3, key & 7
                if wire == 0:
                    value, index = NiZiMi._read_varint(data, index)
                elif wire == 2:
                    size, index = NiZiMi._read_varint(data, index)
                    value = data[index:index + size].decode("utf-8", "ignore")
                    index += size
                elif wire == 5:
                    value, index = data[index:index + 4], index + 4
                elif wire == 1:
                    value, index = data[index:index + 8], index + 8
                else:
                    break
                result[str(field_id)] = value
        except Exception:
            pass
        return result

    @staticmethod
    def _read_varint(data, index):
        shift, value = 0, 0
        while index < len(data):
            byte = data[index]
            index += 1
            value |= (byte & 0x7F) << shift
            if not byte & 0x80:
                break
            shift += 7
        return value, index

    @staticmethod
    def generate_signature(params, secret_key, method="sha256"):
        items = ["%s=%s" % (k, params[k]) for k in sorted((params or {}))]
        raw = "&".join(items) + str(secret_key)
        return hashlib.sha256(raw.encode()).hexdigest() if method == "sha256" \
            else hashlib.md5(raw.encode()).hexdigest()

    @staticmethod
    def generate_md5_sign(params, secret_key):
        return NiZiMi.generate_signature(params, secret_key, method="md5")

    @staticmethod
    def build_decode_request(url, flag, finger, app_id, sk, now=None, nonce_hex=None):
        now = now or str(int(time.time()))
        nonce_hex = nonce_hex or binascii.hexlify(random.randbytes(8)).decode()
        params = {"url": url, "flag": flag, "finger": finger,
                  "app_id": app_id, "t": now, "nonce": nonce_hex}
        params["sign"] = NiZiMi.generate_signature(params, sk, method="sha256")
        return NiZiMi.protobuf_encode({"1": url, "2": flag, "3": params["sign"]})


# ============================================================================
# 3. 境界体系
# ============================================================================

class BaseSpider(object):
    """TVBox 基类替身：本地运行与 TVBox 内运行行为一致。"""

    def __init__(self):
        self.siteUrl = RealmConfig().get("host", default="")
        self.config = RealmConfig()
        self.realm_name = REALM_NAME
        self.log = ShadowLog(self.config.get("debug", default=False))
        self.extend = ""
        self._session = None
        self.sub_spider = None

    def init(self, extend=""):
        self.extend = extend or ""


class JieJingBase(BaseSpider):
    """劫境基类：请求、请求头、UA 轮换、错误分级。"""

    def init(self, extend=""):
        super(JieJingBase, self).init(extend)

    # ==================== 修复：补充 getName 方法 ====================
    def getName(self) -> str:
        return self.config.get("name", default="遮天爬虫")

    # ==================== 修复：补充 isVideoFormat 方法 ====================
    def isVideoFormat(self, url: str) -> bool:
        video_exts = [".m3u8", ".mp4", ".flv", ".mkv", ".avi", ".ts", ".mpg"]
        return any(ext in (url or "").lower() for ext in video_exts)

    def manualVideoCheck(self) -> bool:
        return False

    # -------------------- 请求层 --------------------
    def _random_ua(self) -> str:
        pool = self.config.get("ua_pool", default=[]) or []
        return random.choice(pool) if pool else self.config.get("headers", "User-Agent", default="Mozilla/5.0")

    def _build_headers(self, extra=None, referer="") -> Dict[str, str]:
        headers = dict(self.config.get("headers", default={}) or {})
        headers["User-Agent"] = self._random_ua()
        if referer:
            headers["Referer"] = referer
        if extra:
            headers.update(extra)
        return headers

    def _get_session(self):
        if self._session is None:
            if requests is None:
                raise RuntimeError("缺少 requests 依赖：pip install requests")
            self._session = requests.Session()
        return self._session

    def _request(self, method: str, url: str, *, params=None, data=None,
                 headers=None, referer="", timeout=None, allow_redirects=True):
        """分级异常处理：超时 / HTTP / 连接 分别处理，最终不抛出。

        requests 缺失时自动切 urllib，保证装载器零依赖也能出片单。
        """
        cfg_retry = self.config.get("retry", default={}) or {}
        timeout = timeout or float(cfg_retry.get("timeout", 15))
        max_retries = int(cfg_retry.get("max_retries", 3))
        backoff = float(cfg_retry.get("backoff_factor", 1.0))
        merged = self._build_headers(headers, referer or self.siteUrl)
        if params:
            separator = "&" if "?" in url else "?"
            url = "%s%s%s" % (url, separator, "&".join(
                "%s=%s" % (quote(str(k)), quote(str(v))) for k, v in params.items()))

        def _once():
            if requests is not None:
                session = self._get_session()
                if method.upper() == "POST":
                    resp = session.post(url, data=data, headers=merged,
                                        timeout=timeout, allow_redirects=allow_redirects,
                                        verify=False)
                else:
                    resp = session.get(url, headers=merged,
                                       timeout=timeout, allow_redirects=allow_redirects,
                                       verify=False)
                resp.raise_for_status()
                if not resp.encoding or resp.encoding.lower() == "iso-8859-1":
                    resp.encoding = resp.apparent_encoding or "utf-8"
                return resp
            return self._request_urllib(method, url, data, merged, timeout)

        try:
            return ZheZiMi.retry_with_backoff(_once, max_retries, backoff,
                                             logger=self.log, tag=self.realm_name)
        except Exception as exc:  # 理论上不可达，双保险
            self.log.error(self.realm_name, "未预期错误: %s: %s" % (type(exc).__name__, exc))
            plog("request", "FAIL %s %s -> %s: %s" % (method, url, type(exc).__name__, exc))
            return None

    def _request_urllib(self, method, url, data, headers, timeout):
        """零依赖兜底传输，返回与 requests.Response 同形的轻量对象。"""
        if not HAS_URLLIB:
            raise RuntimeError("requests 与 urllib 都不可用")
        body = None
        if data:
            body = "&".join("%s=%s" % (quote(str(k)), quote(str(v))) for k, v in data.items())
            body = body.encode("utf-8")
            headers = dict(headers)
            headers["Content-Type"] = "application/x-www-form-urlencoded"
        request = _UrlRequest(url, data=body, headers=headers,
                              method=method.upper())
        raw = _urlopen(request, timeout=timeout)
        content = raw.read()
        charset = raw.headers.get_content_charset() or "utf-8"
        return _PlainResponse(raw.geturl(), raw.status, raw.headers, content, charset)

    def _get(self, url, **kwargs):
        resp = self._request("GET", url, **kwargs)
        return resp.text if resp is not None else ""

    def _post(self, url, **kwargs):
        resp = self._request("POST", url, **kwargs)
        return resp.text if resp is not None else ""

    def _abs(self, path: str) -> str:
        if not path:
            return ""
        if path.startswith("http"):
            return path
        return self.siteUrl.rstrip("/") + "/" + path.lstrip("/")


class DaoGong_ShenZang(JieJingBase):
    """道宫 · 五脏神藏（防御等级 1）：外链解析 + 302 取流 + Referer 伪装。"""

    # -------------------- TVBox 接口 1：分类 --------------------
    @guard("homeContent", lambda: {"class": list(FALLBACK_CLASSES)})
    def homeContent(self, filter=False) -> Dict:
        home_path = self.config.get("endpoints", "home", default="/index.html")
        target = self._abs(home_path)
        html_text = self._get(target)
        plog("homeContent", "GET %s -> %d bytes" % (target, len(html_text or "")))

        if not html_text:
            # 临字秘：主域名失效时轮询镜像
            html_text, target = self._switch_domain(home_path)
            plog("homeContent", "镜像切换 %s -> %d bytes" % (target, len(html_text or "")))

        classes = []
        if html_text:
            menu = re.search(r'<ul class="stui-header__menu[^"]*">([\s\S]*?)</ul>', html_text)
            scope = menu.group(1) if menu else html_text
            for tid, name in re.findall(
                    r'href="/list/(\d+)\.html"[^>]*>(?:<i[^>]*></i>)?([^<]+)</a>', scope):
                classes.append({"type_id": tid, "type_name": DouZiMi.clean_text(name)})
        if not classes:
            classes = [dict(item) for item in FALLBACK_CLASSES]

        blacklist = [str(x) for x in (self.config.get("category_blacklist", default=[]) or [])]
        classes = [c for c in classes if str(c["type_id"]) not in blacklist]

        dedup, seen = [], set()
        for item in classes:
            if item["type_id"] in seen or not item["type_name"]:
                continue
            seen.add(item["type_id"])
            dedup.append(item)
        self.log.info(self.realm_name, "homeContent 分类 %d 个" % len(dedup))
        plog("homeContent", "OK 分类 %d 个: %s" % (len(dedup), ",".join(c["type_name"] for c in dedup)))
        return {"class": dedup}

    def _switch_domain(self, path):
        """按 domain_candidates 依次探测，命中即切换 siteUrl。"""
        candidates = self.config.get("domain_candidates", default=[]) or []
        for candidate in candidates:
            if not candidate or candidate.rstrip("/") == self.siteUrl.rstrip("/"):
                continue
            probe = candidate.rstrip("/") + "/" + (path or "/index.html").lstrip("/")
            text = self._get(probe)
            if text and ("stui" in text or "/list/" in text):
                self.siteUrl = candidate.rstrip("/")
                self.config.set(self.siteUrl, "host")
                plog("domain", "切换到 %s" % self.siteUrl)
                return text, probe
        return "", ""

    # -------------------- TVBox 接口 2：列表 --------------------
    @guard("categoryContent", lambda: {"list": [], "page": 1, "pagecount": 1, "limit": 0, "total": 0})
    def categoryContent(self, tid: str, pg: str, filter: bool = False, extend: Optional[Dict] = None) -> Dict:
        try:
            page = int(pg or 1)
        except (TypeError, ValueError):
            page = 1
        if page < 1:
            page = 1

        endpoints = self.config.get("endpoints", default={}) or {}
        # 铁律 5：路径来自配置
        if page <= 1:
            path = endpoints.get("category", "/list/{tid}.html").format(tid=tid)
        else:
            path = endpoints.get("category_page", "/list/{tid}_{pg}.html").format(tid=tid, pg=page)

        # 铁律 6：filter / extend 必须生效，本站无筛选面板 → 仅记录
        if filter and extend:
            self.log.info(self.realm_name, "站点无筛选面板，忽略 extend=%s" % (extend,))

        html_text = self._get(self._abs(path))
        if not html_text:
            return {"list": [], "page": page, "pagecount": 1,
                    "limit": 0, "total": 0}

        items = DouZiMi.parse_video_list(html_text, self.config)
        pagecount = self._parse_pagecount(html_text, page)
        page_size = int(self.config.get("pagination", "page_size", default=20))
        return {
            "list": items,
            "page": page,
            "pagecount": pagecount,
            "limit": page_size,
            "total": pagecount * page_size,
        }

    def _parse_pagecount(self, html_text: str, page: int) -> int:
        found = re.search(r'<span class="num">\s*\d+\s*/\s*(\d+)\s*</span>', html_text or "")
        if found:
            try:
                return max(1, int(found.group(1)))
            except ValueError:
                pass
        tail = re.search(r'/list/\d+_(\d+)\.html"[^>]*>\s*尾页', html_text or "")
        if tail:
            try:
                return max(1, int(tail.group(1)))
            except ValueError:
                pass
        return max(1, page)

    # -------------------- TVBox 接口 3：详情 --------------------
    @guard("detailContent", lambda: {"list": []})
    def detailContent(self, ids: List[str]) -> Dict:
        # 铁律（问题 9）：遍历全部 ids，不只取第 0 个
        results = []
        for vod_id in (ids or []):
            vod_id = str(vod_id).strip()
            if not vod_id:
                continue
            path = self.config.get("endpoints", "detail", default="/view/{id}.html").format(id=vod_id)
            html_text = self._get(self._abs(path))
            if not html_text:
                continue
            item = self._parse_detail(html_text, vod_id)
            if item:
                results.append(item)
        return {"list": results}

    def _parse_detail(self, html_text: str, vod_id: str) -> Optional[Dict]:
        rule = self.config.get("detail", default={}) or {}

        def pick(key):
            return DouZiMi.extract_by_regex(html_text, [{"pattern": rule.get(key, ""), "group": 1}]) \
                if rule.get(key) else ""

        # 详情主体范围：从 stui-content__detail 到 播放地址，避免抓到推荐位噪声
        body_start = html_text.find('class="stui-content__detail"')
        body_end = html_text.find("播放地址")
        body = html_text[body_start: body_end if body_end > body_start else None] \
            if body_start >= 0 else html_text

        name = DouZiMi.clean_text(pick("name_re"))
        if not name:
            title_m = re.search(r"<title>(.*?)</title>", html_text, re.S)
            name = DouZiMi.clean_text(title_m.group(1)) if title_m else "未知影片"

        thumb_zone = html_text[: html_text.find('class="stui-content__detail"') + 1] \
            if 'class="stui-content__detail"' in html_text else html_text
        pic_m = re.search(r'data-original="([^"]+)"', thumb_zone)
        pic = DouZiMi.fix_pic(pic_m.group(1) if pic_m else "", self.siteUrl)

        year = pick("year_re")
        area = pick("area_re")
        vod_type = pick("type_re")
        actor = DouZiMi.clean_text(pick("actor_re")) or "内详"
        director = DouZiMi.clean_text(pick("director_re")) or "内详"
        remark = DouZiMi.clean_text(pick("remark_re"))
        updated = DouZiMi.clean_text(pick("update_re"))
        desc = DouZiMi.clean_text(pick("desc_re"))
        if not desc:
            desc_block = re.search(r'<div class="col-pd">([\s\S]{40,900}?)</div>', html_text)
            desc = DouZiMi.clean_text(desc_block.group(1)) if desc_block else ""

        play_from, play_url = self._parse_playlist(html_text)
        if not play_from:
            return None

        if not remark:
            remark = updated or "HD"

        return {
            "vod_id": vod_id,
            "vod_name": name,
            "vod_pic": pic,
            "type_name": vod_type,
            "vod_year": year,
            "vod_area": area,
            "vod_remarks": remark,
            "vod_actor": actor,
            "vod_director": director,
            "vod_content": desc,
            "vod_play_from": play_from,
            "vod_play_url": play_url,
        }

    def _parse_playlist(self, html_text: str) -> Tuple[str, str]:
        """解析多播放源 + 选集，按 source_rank 重排，坏线路压后。"""
        rule = self.config.get("detail", default={}) or {}
        tab_re = rule.get("tab_re", r'href="#(down\d+)">([^<]+)</a>')
        pane_re = rule.get("pane_re", r'<div class="tab-pane fade')
        pane_id_re = rule.get("pane_id_re", r'id="(down\d+)"')
        episode_re = rule.get("episode_re", r'href="(/play/[^"]+)"[^>]*title="([^"]*)"')

        tab_names = {tid: DouZiMi.clean_text(name)
                     for tid, name in re.findall(tab_re, html_text)}

        starts = [m.start() for m in re.finditer(pane_re, html_text)]
        rank_cfg = self.config.get("source_rank", default={}) or {}
        panes = []
        for index, start in enumerate(starts):
            end = starts[index + 1] if index + 1 < len(starts) else len(html_text)
            chunk = html_text[start:end]
            pane_m = re.search(pane_id_re, chunk)
            if not pane_m:
                continue
            pane_id = pane_m.group(1)
            episodes = re.findall(episode_re, chunk)
            if not episodes:
                continue
            name = tab_names.get(pane_id, pane_id)
            ranked = []
            for play_path, ep_title in episodes:
                ep_title = DouZiMi.clean_text(ep_title) or "正片"
                ranked.append("%s$%s" % (ep_title, self._abs(play_path)))
            panes.append({
                "name": name,
                "rank": int(rank_cfg.get(name, 50)),
                "urls": ranked,
            })
        if not panes:
            return "", ""

        panes.sort(key=lambda x: (x["rank"], len(x["urls"]) * -1))
        return "$$$".join(p["name"] for p in panes), "$$$".join("#".join(p["urls"]) for p in panes)

    # -------------------- TVBox 接口 4：播放 --------------------
    @guard("playerContent", lambda: {"parse": 0, "url": "", "header": {}, "jx": 0})
    def playerContent(self, flag: str, id: str, vipFlags: str = None) -> Dict:
        # 铁律 6：flag 用于选择 Referer 与线路策略，不再空挂参数
        play_url = self._abs(id) if id else ""
        if not play_url:
            return {"parse": 0, "url": "", "header": {}, "jx": 0}

        referer_map = {
            "播放源1": "https://meizi.yongfan99.com/",
            "播放源2": "https://jiexi.kuaijiz.com/",
            "播放源3": "https://jiexi.kuaijiz.com/",
            "播放源4": "https://jiexi.kuaijiz.com/",
            "播放源5": "https://jiexi.kuaijiz.com/",
        }
        play_referer = referer_map.get(str(flag or ""), self.siteUrl)

        # 第一跳：播放页 → 外链 iframe
        page_html = self._get(play_url, referer=self.siteUrl)
        if not page_html:
            return {"parse": 0, "url": "", "header": {}, "jx": 0}

        final_url, layer, _ = QianZiMi.extract_player_url(page_html, self.config)
        self.log.info(self.realm_name, "play[%s] 首跳命中层=%s" % (flag, layer))

        # 第二跳：跟进 iframe，落到解析页
        if layer == "iframe_src" and final_url:
            resolved = self._resolve_iframe(final_url, play_url)
            if resolved:
                final_url = resolved["url"]
                if resolved.get("referer"):
                    play_referer = resolved["referer"]

        if not final_url:
            # 兜底：交给聚合器解析
            return {"parse": 1, "url": play_url,
                    "header": {"User-Agent": self._random_ua(), "Referer": self.siteUrl},
                    "jx": 1}

        final_url = self._post_process_m3u8(final_url)
        header = {"User-Agent": self._random_ua(), "Referer": play_referer}
        return {"parse": 0, "url": final_url, "header": header, "jx": 0}

    def _resolve_iframe(self, iframe_url: str, play_url: str) -> Optional[Dict]:
        """解析页两种形态：player-data JSON / artplayer 签名流。"""
        resp = self._request("GET", iframe_url, referer=play_url)
        if resp is None:
            return None
        html_text = resp.text
        final_page = resp.url
        origin = "%s://%s/" % (urlparse(final_page).scheme, urlparse(final_page).netloc)

        # A. player-data JSON（jiexi.kuaijiz.com 系）
        found = re.search(r'id="player-data"[^>]*>([\s\S]*?)</script>', html_text)
        if found:
            payload = QianZiMi._loads(found.group(1))
            url = (payload.get("url") or "").replace("\\/", "/")
            if url:
                return {"url": url, "referer": origin}

        # B. artplayer 签名流：Url + Sign + From → api.php
        url_m = re.search(r'const\s+Url\s*=\s*"([^"]+)"', html_text)
        sign_m = re.search(r'const\s+Sign\s*=\s*"([^"]+)"', html_text)
        from_m = re.search(r'const\s+From\s*=\s*"([^"]+)"', html_text)
        if url_m and sign_m and from_m:
            api = urljoin(final_page, "api.php")
            params = {"url": url_m.group(1), "sign": sign_m.group(1), "t": from_m.group(1)}
            api_resp = self._request("GET", api, params=params, referer=final_page)
            if api_resp is not None:
                payload = QianZiMi._loads(api_resp.text)
                url = (payload.get("url") or "").replace("\\/", "/")
                if url:
                    return {"url": url, "referer": origin}

        # C. 解析页直接暴露直链
        direct, layer, _ = QianZiMi.extract_player_url(html_text, self.config)
        if direct and layer in ("direct_m3u8", "escaped_path"):
            return {"url": direct, "referer": origin}
        return None

    def _post_process_m3u8(self, url: str) -> str:
        """皆字秘：master 相对分片选中绝对化 / 广告清洗回灌本地代理。"""
        m3u8_cfg = self.config.get("m3u8_clean", default={}) or {}
        if not self.isVideoFormat(url):
            return url
        if not (m3u8_cfg.get("absolutize") or m3u8_cfg.get("enabled")):
            return url
        resp = self._request("GET", url, referer="", timeout=12)
        if resp is None:
            return url
        text = resp.text or ""
        if "#EXTM3U" not in text:
            return url

        if m3u8_cfg.get("enabled"):
            cleaned = JieZiMi.clean_m3u8(text, base_url=resp.url, config=self.config)
            ZhenZiMi.start_proxy(self.config)
            local = ZhenZiMi.register_text(cleaned)
            return local or url

        # 只处理 master：体积小，且相对分片会拖垮部分播放器
        if "#EXT-X-STREAM-INF" not in text:
            return url
        if len(text) > int(m3u8_cfg.get("absolutize_max_bytes", 20000)):
            return url
        variants = [urljoin(resp.url, line.strip())
                    for line in text.splitlines()
                    if line.strip() and not line.strip().startswith("#")]
        if variants:
            return variants[-1]  # 取最高码率变体
        return url

    # -------------------- TVBox 接口 5：搜索 --------------------
    @guard("searchContent", lambda: {"list": [], "page": 1, "pagecount": 1})
    def searchContent(self, key: str, quick: bool = False, pg: str = "1") -> Dict:
        try:
            page = int(pg or 1)
        except (TypeError, ValueError):
            page = 1
        if page > 1:
            # 站点搜索为单页全量返回，无分页
            return {"list": [], "page": page, "pagecount": 1}

        endpoints = self.config.get("endpoints", default={}) or {}
        search_path = endpoints.get("search", "/search.php")
        html_text = self._post(self._abs(search_path),
                               data={"searchword": key or ""},
                               referer=self.siteUrl + "/")
        if not html_text:
            return {"list": [], "page": 1, "pagecount": 1}

        items = DouZiMi.parse_video_list(html_text, self.config)
        # quick=True 只做快速结果；False 时按关键词精筛
        if not quick and key:
            lowered = key.lower()
            filtered = [x for x in items if lowered in (x.get("vod_name") or "").lower()]
            if filtered:
                items = filtered
        self.log.info(self.realm_name, "searchContent key=%s 命中 %d" % (key, len(items)))
        return {"list": items, "page": 1, "pagecount": 1}

    # -------------------- TVBox 接口 6：本地代理 --------------------
    @guard("localProxy", lambda: [404, "text/plain", ""])
    def localProxy(self, param: Dict) -> List:
        param = param or {}
        target = param.get("url") or param.get("u") or ""
        if not target:
            return [404, "text/plain", ""]
        resp = self._request("GET", target, referer=param.get("referer", self.siteUrl))
        if resp is None:
            return [502, "text/plain", ""]
        content_type = resp.headers.get("Content-Type", "application/octet-stream")
        if self.isVideoFormat(target) and "mpegurl" not in content_type:
            content_type = "application/vnd.apple.mpegurl"
        if "mpegurl" in content_type:
            return [200, content_type, resp.text]
        return [200, content_type, base64.b64encode(resp.content).decode()]


def _tid(href: str) -> str:
    found = re.search(r"/list/(\d+)\.html", href or "")
    return found.group(1) if found else ""


# ============================================================================
# 4. 大帝路由（含防递归）
# ============================================================================

class RealmAutoRouter(object):
    """RealmAutoRouter：特征扫描 → 防御等级 → 境界实例化。"""

    FEATURES = {
        "anticrawl_iframe_parse": ["iframe", "content.php", "jiexi", "player/index.php"],
        "anticrawl_cf": ["__cf_chl", "cf-browser-verification", "cloudflare"],
        "anticrawl_captcha": ["captcha", "验证码", "geetest"],
        "encrypt_aes": ["CryptoJS.AES", "aes-128-cbc", "encrypt("],
        "encrypt_eval": ["eval(function(p,a,c,k,e"],
        "encrypt_base64_url": ["base64,", "atob("],
        "mixed_comic": ["漫画", "comic"],
        "advanced_iframe_nest": ["<iframe"],
        "modern_htmx": ["hx-request", "htmx"],
        "reverse_protobuf": ["protobuf", "application/x-protobuf"],
        "other_cdn": ["m3u8", "cdn"],
    }

    LEVELS = ["轮海", "道宫", "四极", "化龙", "仙台"]

    def __init__(self, config=None):
        self.config = config or RealmConfig()
        self.log = ShadowLog(self.config.get("debug", default=False))
        self._routing_depth = 0

    def scan_features(self, html_text: str) -> Dict[str, bool]:
        low = (html_text or "").lower()
        return {name: any(token.lower() in low for token in tokens)
                for name, tokens in self.FEATURES.items()}

    def analyze(self, url: str, html_text: Optional[str] = None) -> Dict:
        fetched = html_text is None
        if html_text is None:
            html_text = ""
            try:
                resp = requests.get(url, headers=self.config.get("headers", default={}),
                                    timeout=12, verify=False)
                html_text = resp.text
            except Exception:
                html_text = ""
        features = self.scan_features(html_text)

        # 播放链路特征只在播放页出现：首页无 iframe 时补探一个播放页
        if fetched and not features.get("anticrawl_iframe_parse"):
            probe_html = self._probe_play_page(url, html_text)
            if probe_html:
                for key, value in self.scan_features(probe_html).items():
                    features[key] = features.get(key, False) or value
        hits = [k for k, v in features.items() if v]

        level, realm = 0, "轮海"
        if features.get("modern_htmx"):
            level, realm = 4, "洞天"
        elif features.get("reverse_protobuf"):
            level, realm = 4, "仙台"
        elif features.get("encrypt_aes") or features.get("encrypt_eval"):
            level, realm = 2, "四极"
        elif features.get("anticrawl_iframe_parse"):
            # 外链解析 iframe = 防盗链，需道宫代理与 Referer 穿透
            level, realm = 1, "道宫"
        elif features.get("anticrawl_cf") or features.get("anticrawl_captcha"):
            level, realm = 1, "道宫"

        weapons = {1: ["荒塔", "诛仙四剑"], 2: ["荒塔", "诛仙四剑", "吞天魔罐"],
                   3: ["荒塔", "诛仙四剑", "吞天魔罐", "诛仙阵图"],
                   4: ["荒塔", "诛仙四剑", "吞天魔罐", "诛仙阵图", "虚空镜", "不死天刀"]}
        return {
            "url": url,
            "defense_level": level,
            "realm": realm,
            "features": hits,
            "recommend_weapons": weapons.get(level, ["荒塔"]),
            "cms_type": "MacCMS10/stui" if "stui" in (html_text or "") else "unknown",
            "modern": bool(features.get("modern_htmx")),
        }

    def _probe_play_page(self, url: str, html_text: str) -> str:
        """补探播放页，仅用于特征判定（不参与业务取数）。

        路径：首页/列表页 → 详情页 → 播放页。播放链路特征只在最后一步露出。
        """
        base = url.rstrip("/") + "/"

        def _fetch(target):
            try:
                resp = requests.get(target, headers=self.config.get("headers", default={}),
                                    timeout=12, verify=False)
                return resp.text or ""
            except Exception:
                return ""

        current_html = html_text or ""
        current_url = url

        play = re.search(r'href="(/play/[^"]+\.html)"', current_html)
        if not play:
            detail = re.search(r'href="(/view/\d+\.html)"', current_html)
            if not detail:
                return ""
            detail_url = urljoin(base, detail.group(1))
            detail_html = _fetch(detail_url)
            if not detail_html:
                return ""
            current_html, current_url = detail_html, detail_url
            play = re.search(r'href="(/play/[^"]+\.html)"', current_html)
            if not play:
                return ""

        play_url = urljoin(base, play.group(1))
        return _fetch(play_url)

    def route(self, url: str, html_text: Optional[str] = None):
        analysis = self.analyze(url, html_text)
        realm = analysis["realm"]
        # 铁律 3：防递归 —— 判定为自身时强制降级
        self._routing_depth += 1
        if realm in ("仙台", "洞天") and self._routing_depth > 1:
            realm = "化龙"
        try:
            return self._instantiate(realm, url)
        finally:
            self._routing_depth = max(0, self._routing_depth - 1)

    def _instantiate(self, realm: str, url: str):
        realm = realm or "道宫"
        if realm == "仙台" and self._routing_depth > 2:
            realm = "化龙"  # 深度保护，绝不再回到仙台
        spider = HongChenXian()
        spider.siteUrl = url or spider.siteUrl
        spider.realm_name = "道宫" if realm not in ("轮海", "道宫") else realm
        return spider


# ============================================================================
# 5. 红尘仙（TVBox 生产入口）
# ============================================================================

class HongChenXian(DaoGong_ShenZang):
    """红尘仙：六接口齐全，能力继承自道宫。"""

    def __init__(self):
        super(HongChenXian, self).__init__()
        self.realm_name = REALM_NAME


class Spider(HongChenXian):
    """装载器直连入口：py-drpy / 影视仓 / TVBox 均按 Spider 类名反射。"""

    def __init__(self, *args, **kwargs):
        plog("boot", "Spider() 实例化")
        HongChenXian.__init__(self)

    def init(self, extend=""):
        plog("boot", "init(extend=%r)" % (extend,))
        HongChenXian.init(self, extend)

    def destroy(self):
        """部分装载器会调用销毁钩子。"""
        try:
            self._session = None
        except Exception:
            pass
        return True


def create_spider_for(url: str = "", **kwargs):
    """一键入口：自动判定境界并返回可用 spider。"""
    router = RealmAutoRouter()
    analysis = router.analyze(url) if url else {"realm": REALM_NAME, "defense_level": 1}
    spider = HongChenXian()
    if url:
        spider.siteUrl = url.rstrip("/")
        spider.config.set(spider.siteUrl, "host")
    spider.analysis = analysis
    return spider


# ----------------------------------------------------------------------------
# 模块级入口：兼容「exec 后调用函数」型装载器
# ----------------------------------------------------------------------------

_DEFAULT_SPIDER = None


def _shared_spider():
    global _DEFAULT_SPIDER
    if _DEFAULT_SPIDER is None:
        _DEFAULT_SPIDER = Spider()
    return _DEFAULT_SPIDER


def init(extend=""):
    return _shared_spider().init(extend)


def homeContent(filter=False):
    return _shared_spider().homeContent(filter)


def categoryContent(tid, pg, filter=False, extend=None):
    return _shared_spider().categoryContent(tid, pg, filter, extend)


def detailContent(ids):
    return _shared_spider().detailContent(ids)


def playerContent(flag, id, vipFlags=None):
    return _shared_spider().playerContent(flag, id, vipFlags)


def searchContent(key, quick=False, pg="1"):
    return _shared_spider().searchContent(key, quick, pg)


def localProxy(param):
    return _shared_spider().localProxy(param)


def diagnose(live=True):
    """装载器环境体检：把结果贴回来就能定位「什么都没有」。"""
    lines = ["== 奇优影院源 体检 ==",
             "版本: %s | 境界: %s" % (VERSION, REALM_NAME),
             "Python: %s" % sys.version.replace("\n", " "),
             "requests: %s" % ("可用" if requests is not None else "缺失(已切 urllib)"),
             "urllib: %s" % ("可用" if HAS_URLLIB else "缺失"),
             "bs4: %s" % ("可用" if HAS_BS4 else "缺失(走正则)"),
             "http.server(本地代理): %s" % ("可用" if HAS_HTTP_SERVER else "缺失(代理关闭)"),
             "日志: %s" % LOG_PATH]
    try:
        spider = Spider()
        spider.init("")
        lines.append("实例化: OK, siteUrl=%s" % spider.siteUrl)
        if live:
            html_text = spider._get(spider._abs("/index.html"))
            lines.append("首页抓取: %d 字节" % len(html_text or ""))
            classes = spider.homeContent()
            lines.append("homeContent: %s" % json.dumps(classes, ensure_ascii=False))
            cat = spider.categoryContent("1", "1", False, {})
            lines.append("categoryContent: %d 条, 共 %s 页"
                         % (len(cat.get("list", [])), cat.get("pagecount")))
            if cat.get("list"):
                first = cat["list"][0]
                lines.append("首条: %s / %s" % (first.get("vod_name"), first.get("vod_id")))
                detail = spider.detailContent([first["vod_id"]]).get("list", [])
                if detail:
                    lines.append("detailContent: %s | 源 %s"
                                 % (detail[0]["vod_name"], detail[0]["vod_play_from"]))
    except Exception as exc:
        lines.append("实例化/取数异常: %s: %s" % (type(exc).__name__, exc))
    return "\n".join(lines)


# ============================================================================
# 6. 自检（铁律 8）
# ============================================================================

FIXTURE_LIST = (
    '<ul class="stui-vodlist clearfix">'
    '<li class="col-md-7"><div class="stui-vodlist__box">'
    '<a class="stui-vodlist__thumb lazyload" data-original="https://pic.example.com/a.jpg" '
    'href="/view/50897.html" title="猎毒风暴2"><span class="play hidden-xs"></span> '
    '<span class="pic-text text-right">高清</span></a>'
    '<div class="stui-vodlist__detail"><h4 class="title"><a href="/view/50897.html" '
    'title="猎毒风暴2">猎毒风暴2</a></h4></div></div></li></ul>'
)

FIXTURE_DETAIL = (
    '<div class="stui-content__thumb"><a class="stui-vodlist__thumb picture v-thumb" '
    'href="/play/24345-0-0.html" title="斗罗大陆2"><img class="lazyload" '
    'data-original="https://pic.example.com/b.jpg" src="/static/img/load.gif"/>'
    '<span class="pic-text text-right">更新至第182集</span></a></div>'
    '<div class="stui-content__detail"><h1 class="line1">斗罗大陆2：绝世唐门</h1>'
    '<p class="data"><span class="text-muted">类型：</span><a href="/list/3.html">动漫</a> '
    '<span class="split-line"></span> <span class="text-muted hidden-xs">地区：</span>大陆 '
    '<span class="split-line"></span> <span class="text-muted hidden-xs">年份：</span>2023</p>'
    '<p class="line1"><span class="text-muted">主演：</span>内详</p>'
    '<p class="data"><span class="text-muted">导演：</span>内详</p>'
    '<p class="data hidden-sm"><span class="text-muted">更新：</span>2026-12-05 13:08:56</p>'
    '<p class="desc hidden-xs"><span class="left text-muted">简介：</span> 你我皆唐门，生在绝世中。 '
    '<a href="#desc">详情</a></p></div>'
    '<div class="stui-pannel__head"><h3>播放地址</h3>'
    '<a data-toggle="tab" href="#down1">播放源1</a><a data-toggle="tab" href="#down2">播放源2</a></div>'
    '<div class="tab-content"><div class="tab-pane fade in active clearfix" id="down1">'
    '<ul class="stui-content__playlist clearfix">'
    '<li><a href="/play/24345-0-0.html" title="第01集">第01集</a></li>'
    '<li><a href="/play/24345-0-1.html" title="第02集">第02集</a></li></ul></div>'
    '<div class="tab-pane fade in clearfix" id="down2">'
    '<ul class="stui-content__playlist clearfix">'
    '<li><a href="/play/24345-1-0.html" title="第01集">第01集</a></li></ul></div></div>'
)

FIXTURE_PLAYER_DATA = (
    '<html><body><div id="player"></div>'
    '<script id="player-data" type="application/json">'
    '{"type":"m3u8","url":"https://svip.example.com/1/index.m3u8?auth_key=abc"}'
    '</script></body></html>'
)

FIXTURE_API_SIGN = (
    '<script>const Url = "TOKEN123"; const Sign = "deadbeef"; const From = "lekanzyw";'
    '$.ajax({url: "api.php"});</script>'
)


def self_test(verbose=True):
    """离线自检：不依赖网络，验证解析、路由、契约与铁律。"""
    checks = []

    def check(name, condition, detail=""):
        checks.append((name, bool(condition), detail))

    cfg = RealmConfig()
    spider = HongChenXian()

    # 1. 配置完整性
    for key in ("name", "host", "endpoints", "pagination", "headers", "retry"):
        check("配置存在: %s" % key, cfg.get(key) is not None)

    # 2. 铁律 1：请求头引号闭合
    sec_ch = cfg.get("headers", "sec-ch-ua", default="")
    check("sec-ch-ua 引号闭合", '\\"' not in sec_ch and sec_ch.count('"') % 2 == 0
          and sec_ch.startswith('"') and sec_ch.endswith('"'),
          "value=%r" % sec_ch)
    check("sec-ch-ua 语义正确",
          sec_ch == '"Chromium";v="131", "Not_A Brand";v="24"', sec_ch)

    # 3. 铁律 9 / 10：getName 与 isVideoFormat
    check("getName()", spider.getName() == "奇优影院", spider.getName())
    check("isVideoFormat m3u8", spider.isVideoFormat("https://x/a.m3u8") is True)
    check("isVideoFormat jpg", spider.isVideoFormat("https://x/a.jpg") is False)

    # 4. 斗字秘：净世与修图
    check("clean_text", DouZiMi.clean_text("<b>斗罗&nbsp;大陆</b>") == "斗罗 大陆")
    check("fix_pic 协议补全", DouZiMi.fix_pic("//cdn.x/a.jpg") == "https://cdn.x/a.jpg")
    check("fix_pic 域名补全",
          DouZiMi.fix_pic("/u/a.jpg", "https://www.qiyou03.com") == "https://www.qiyou03.com/u/a.jpg")

    # 5. 者字秘：点号路径
    check("safe_get 点号路径",
          ZheZiMi.safe_get({"data": {"list": [{"title": "x"}]}}, "data.list.0.title") == "x")
    check("safe_get 缺省", ZheZiMi.safe_get({}, "a.b.c", "fallback") == "fallback")

    # 6. 皆字秘：master 相对分片绝对化
    master = "#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=800000\n2000k/hls/mixed.m3u8"
    fixed = JieZiMi.absolutize_m3u8(master, "https://vip.lz-cdn14.com/20230624/25452_c20b8a47/index.m3u8")
    check("absolutize_m3u8",
          "https://vip.lz-cdn14.com/20230624/25452_c20b8a47/2000k/hls/mixed.m3u8" in fixed)

    # 7. 前字秘：多层提取
    url, layer, _ = QianZiMi.extract_player_url(FIXTURE_PLAYER_DATA)
    check("提取层 player-data", layer == "player_data_json" and "auth_key" in url, "%s|%s" % (layer, url))
    _, layer2, _ = QianZiMi.extract_player_url(FIXTURE_API_SIGN)
    check("提取层 api-sign", layer2 == "api_sign_flow", layer2)
    _, layer3, _ = QianZiMi.extract_player_url('<iframe src="https://p.x/content.php?vid=1&type=qq"></iframe>')
    check("提取层 iframe", layer3 == "iframe_src", layer3)

    # 8. 列表解析
    items = DouZiMi.parse_video_list(FIXTURE_LIST, cfg)
    check("列表解析条数", len(items) == 1, str(len(items)))
    if items:
        check("列表字段 vod_id", items[0]["vod_id"] == "50897", items[0]["vod_id"])
        check("列表字段 vod_remarks", items[0]["vod_remarks"] == "高清", items[0]["vod_remarks"])

    # 9. 详情解析（铁律：tid/flag 参数必须有意义）
    detail = spider._parse_detail(FIXTURE_DETAIL, "24345")
    check("详情解析成功", bool(detail))
    if detail:
        check("详情 vod_name", detail["vod_name"] == "斗罗大陆2：绝世唐门", detail["vod_name"])
        check("详情 year/area", detail["vod_year"] == "2023" and detail["vod_area"] == "大陆",
              "%s/%s" % (detail["vod_year"], detail["vod_area"]))
        check("详情 播放源数", detail["vod_play_from"].count("$$$") == 1, detail["vod_play_from"])
        check("详情 选集分隔", "#" in detail["vod_play_url"], detail["vod_play_url"][:60])
        check("详情 源排序(源2优先)", detail["vod_play_from"].split("$$$")[0] == "播放源2",
              detail["vod_play_from"])

    # 10. 分页解析
    pagecount = spider._parse_pagecount('<li class="active visible-xs"><span class="num">1/680</span></li>', 1)
    check("pagecount 解析", pagecount == 680, str(pagecount))

    # 11. 路由 + 防递归
    router = RealmAutoRouter()
    analysis = router.analyze("https://www.qiyou03.com", FIXTURE_PLAYER_DATA + '<iframe src="x"></iframe>')
    check("路由判道宫", analysis["realm"] == "道宫" and analysis["defense_level"] == 1,
          "%s/%s" % (analysis["realm"], analysis["defense_level"]))
    router._routing_depth = 3
    spider2 = router._instantiate("仙台", "https://x.com")
    check("防递归降级", spider2 is not None and router._routing_depth == 3)

    # 12. TVBox 六接口存在
    for method in ("homeContent", "categoryContent", "detailContent",
                   "playerContent", "searchContent", "localProxy", "init"):
        check("接口存在: %s" % method, callable(getattr(spider, method, None)))

    # 13. 数据契约字段（@guard 包装后走 signature，能穿透 __wrapped__）
    def params_of(method):
        try:
            import inspect
            return set(inspect.signature(method).parameters)
        except Exception:
            return set(getattr(method, "__code__", None).co_varnames)

    check("契约 homeContent", params_of(spider.homeContent) >= {"filter"})
    check("契约 categoryContent",
          params_of(spider.categoryContent) >= {"tid", "pg", "filter", "extend"})
    check("契约 playerContent",
          params_of(spider.playerContent) >= {"flag", "id", "vipFlags"})

    passed = sum(1 for _, ok, _ in checks if ok)
    if verbose:
        for name, ok, detail in checks:
            flag = "PASS" if ok else "FAIL"
            print("[%s] %s%s" % (flag, name, ("  -> " + str(detail)) if detail and not ok else ""))
        print("-" * 56)
        print("自检结果: %d/%d 通过  |  版本 %s  |  境界 %s"
              % (passed, len(checks), VERSION, REALM_NAME))
    return passed == len(checks)


if __name__ == "__main__":
    import sys

    args = sys.argv[1:]
    if "--doctor" in args:
        print(diagnose(live=True))
        sys.exit(0)
    if not args or "--self-test" in args:
        ok = self_test()
        sys.exit(0 if ok else 1)

    target = args[0]
    if target.startswith("http"):
        router = RealmAutoRouter()
        result = router.analyze(target)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        if "--test=home" in args:
            spider = create_spider_for(target)
            print(json.dumps(spider.homeContent(), ensure_ascii=False)[:800])
        elif "--test=search" in args:
            spider = create_spider_for(target)
            print(json.dumps(spider.searchContent("斗罗大陆", quick=True), ensure_ascii=False)[:800])
#（注：内容由AI生成）