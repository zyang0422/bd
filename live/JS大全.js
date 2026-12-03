/* ============================================================
 * 名称： 地方频道合并总 JS
 * 省份：32省 / 247频道（官网实时 JS 方案；含深圳7频道、辽宁9频道、天津7频道、北京10频道）
 * 另含：央视频 32 路 + 卫视 31 路（yangshipin.cn/tv/home，bkliveinfo + cKey 签名实时取流）
 * 另含：广东 18 路（荔枝网 tvChannelDetail 频道页，video://pc:// 交 WebView 嗅探）
 * 制作：
 * 制作日期：2026-11-27
 * 方案：按 TXT 中的唯一路由 id 分发到各省原解析逻辑
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 * 注意：合并版不建议直接覆盖原分省 JS；TXT 频道地址需配套使用。
 ============================================================ */

var __KLHF_MODULES = {};
var __KLHF_ROUTES = {
  "河北_hbws": ["河北", "hbws", "id=hbws"],
  "河北_jjsh": ["河北", "jjsh", "id=jjsh"],
  "河北_nmpd": ["河北", "nmpd", "id=nmpd"],
  "河北_hbds": ["河北", "hbds", "id=hbds"],
  "河北_hbys": ["河北", "hbys", "id=hbys"],
  "河北_sekj": ["河北", "sekj", "id=sekj"],
  "河北_hbgg": ["河北", "hbgg", "id=hbgg"],
  "河北_qy1": ["河北", "qy1", "id=qy1"],
  "河北_xl1": ["河北", "xl1", "id=xl1"],
  "山西_sxws": ["山西", "sxws", "id=sxws"],
  "山西_hhds": ["山西", "hhds", "id=hhds"],
  "山西_sxys": ["山西", "sxys", "id=sxys"],
  "山西_shfz": ["山西", "shfz", "id=shfz"],
  "山西_jjkj": ["山西", "jjkj", "id=jjkj"],
  "山西_wtsh": ["山西", "wtsh", "id=wtsh"],
  "山西_jtgb": ["山西", "jtgb", "id=jtgb"],
  "内蒙古_nmws": ["内蒙古", "nmws", "id=nmws"],
  "内蒙古_nmmyws": ["内蒙古", "nmmyws", "id=nmmyws"],
  "内蒙古_nmxwzh": ["内蒙古", "nmxwzh", "id=nmxwzh"],
  "内蒙古_nmjjsh": ["内蒙古", "nmjjsh", "id=nmjjsh"],
  "内蒙古_nmse": ["内蒙古", "nmse", "id=nmse"],
  "内蒙古_nmwtyl": ["内蒙古", "nmwtyl", "id=nmwtyl"],
  "内蒙古_nmnm": ["内蒙古", "nmnm", "id=nmnm"],
  "内蒙古_nmwh": ["内蒙古", "nmwh", "id=nmwh"],
  "内蒙古_hhht1": ["内蒙古", "hhht1", "id=hhht1"],
  "内蒙古_xlgl1": ["内蒙古", "xlgl1", "id=xlgl1"],
  "内蒙古_als1": ["内蒙古", "als1", "id=als1"],
  "内蒙古_byle1": ["内蒙古", "byle1", "id=byle1"],
  "内蒙古_erds1": ["内蒙古", "erds1", "id=erds1"],
  "内蒙古_cf1": ["内蒙古", "cf1", "id=cf1"],
  "内蒙古_tl1": ["内蒙古", "tl1", "id=tl1"],
  "内蒙古_wlcb1": ["内蒙古", "wlcb1", "id=wlcb1"],
  "内蒙古_wh1": ["内蒙古", "wh1", "id=wh1"],
  "内蒙古_hlbe1": ["内蒙古", "hlbe1", "id=hlbe1"],
  "内蒙古_xa1": ["内蒙古", "xa1", "id=xa1"],
  "内蒙古_bt1": ["内蒙古", "bt1", "id=bt1"],
  "黑龙江_hljws": ["黑龙江", "hljws", "id=hljws"],
  "黑龙江_ds": ["黑龙江", "ds", "id=ds"],
  "黑龙江_ys": ["黑龙江", "ys", "id=ys"],
  "黑龙江_wt": ["黑龙江", "wt", "id=wt"],
  "黑龙江_nykj": ["黑龙江", "nykj", "id=nykj"],
  "黑龙江_xwzf": ["黑龙江", "xwzf", "id=xwzf"],
  "黑龙江_se": ["黑龙江", "se", "id=se"],
  "江苏_jsws": ["江苏", "jsws", "id=jsws"],
  "江苏_jscs": ["江苏", "jscs", "id=jscs"],
  "江苏_jsxw": ["江苏", "jsxw", "id=jsxw"],
  "江苏_jszy": ["江苏", "jszy", "id=jszy"],
  "江苏_jsys": ["江苏", "jsys", "id=jsys"],
  "江苏_jsxx": ["江苏", "jsxx", "id=jsxx"],
  "江苏_jsjy": ["江苏", "jsjy", "id=jsjy"],
  "江苏_jsgj": ["江苏", "jsgj", "id=jsgj"],
  "江苏_ymkt": ["江苏", "ymkt", "id=ymkt"],
  "上海_dfws": ["上海", "dfws", "id=dfws"],
  "上海_xwzh": ["上海", "xwzh", "id=xwzh"],
  "上海_dspd": ["上海", "dspd", "id=dspd"],
  "上海_wxty": ["上海", "wxty", "id=wxty"],
  "上海_xjs": ["上海", "xjs", "id=xjs"],
  "上海_mdy": ["上海", "mdy", "id=mdy"],
  "上海_ash": ["上海", "ash", "id=ash"],
  "上海_dycj": ["上海", "dycj", "id=dycj"],
  "浙江_zjws": ["浙江", "zjws", "id=zjws"],
  "浙江_zjqj": ["浙江", "zjqj", "id=zjqj"],
  "浙江_zjjjsh": ["浙江", "zjjjsh", "id=zjjjsh"],
  "浙江_zjjkys": ["浙江", "zjjkys", "id=zjjkys"],
  "浙江_zjmsxx": ["浙江", "zjmsxx", "id=zjmsxx"],
  "浙江_zjxw": ["浙江", "zjxw", "id=zjxw"],
  "浙江_zjse": ["浙江", "zjse", "id=zjse"],
  "浙江_zjhyg": ["浙江", "zjhyg", "id=zjhyg"],
  "浙江_zjgj": ["浙江", "zjgj", "id=zjgj"],
  "浙江_zjsj": ["浙江", "zjsj", "id=zjsj"],
  "浙江_zjzjjl": ["浙江", "zjzjjl", "id=zjzjjl"],
  "杭州_hzzh": ["杭州", "hzzh", "id=hzzh"],
  "杭州_hzmz": ["杭州", "hzmz", "id=hzmz"],
  "杭州_hzsh": ["杭州", "hzsh", "id=hzsh"],
  "杭州_hzys": ["杭州", "hzys", "id=hzys"],
  "杭州_hzqsty": ["杭州", "hzqsty", "id=hzqsty"],
  "福建_fjxw": ["福建", "fjxw", "id=fjxw"],
  "福建_fjly": ["福建", "fjly", "id=fjly"],
  "福建_fjzh": ["福建", "fjzh", "id=fjzh"],
  "福建_dnws": ["福建", "dnws", "id=dnws"],
  "福建_fjse": ["福建", "fjse", "id=fjse"],
  "福建_hxws": ["福建", "hxws", "id=hxws"],
  "江西_jxws": ["江西", "jxws", "id=jxws"],
  "江西_ds": ["江西", "ds", "id=ds"],
  "江西_jjsh": ["江西", "jjsh", "id=jjsh"],
  "江西_ggny": ["江西", "ggny", "id=ggny"],
  "江西_se": ["江西", "se", "id=se"],
  "江西_xw": ["江西", "xw", "id=xw"],
  "江西_yd": ["江西", "yd", "id=yd"],
  "江西_taoci": ["江西", "taoci", "id=taoci"],
  "山东_sdsd": ["山东", "sdsd", "id=sdsd"],
  "山东_sdql": ["山东", "sdql", "id=sdql"],
  "山东_sdgg": ["山东", "sdgg", "id=sdgg"],
  "山东_sdds": ["山东", "sdds", "id=sdds"],
  "山东_sdsh": ["山东", "sdsh", "id=sdsh"],
  "山东_sdzy": ["山东", "sdzy", "id=sdzy"],
  "山东_sdnk": ["山东", "sdnk", "id=sdnk"],
  "山东_sdys": ["山东", "sdys", "id=sdys"],
  "山东_sdse": ["山东", "sdse", "id=sdse"],
  "河南_hnws": ["河南", "hnws", "id=hnws"],
  "河南_hnms": ["河南", "hnms", "id=hnms"],
  "河南_hnxw": ["河南", "hnxw", "id=hnxw"],
  "河南_hnds": ["河南", "hnds", "id=hnds"],
  "河南_hndsj": ["河南", "hndsj", "id=hndsj"],
  "河南_hnfz": ["河南", "hnfz", "id=hnfz"],
  "河南_hngg": ["河南", "hngg", "id=hngg"],
  "河南_hnxc": ["河南", "hnxc", "id=hnxc"],
  "河南_hnly": ["河南", "hnly", "id=hnly"],
  "河南_wwbk": ["河南", "wwbk", "id=wwbk"],
 "河南_wspd": ["河南", "wspd", "id=wspd"],
  "河南_gxpd": ["河南", "gxpd", "id=gxpd"],

  
  "湖北_hbws": ["湖北", "hbws", "id=hbws"],
  "湖北_hbjs": ["湖北", "hbjs", "id=hbjs"],
  "湖北_hbzh": ["湖北", "hbzh", "id=hbzh"],
  "湖北_hbys": ["湖北", "hbys", "id=hbys"],
  "湖北_hbjy": ["湖北", "hbjy", "id=hbjy"],
  "湖北_hbls": ["湖北", "hbls", "id=hbls"],
  "湖南_hndy": ["湖南", "hndy", "id=hndy"],
  "湖南_hngj": ["湖南", "hngj", "id=hngj"],
  "湖南_hngg": ["湖南", "hngg", "id=hngg"],
  "湖南_hnjs": ["湖南", "hnjs", "id=hnjs"],
  "湖南_jykt": ["湖南", "jykt", "id=jykt"],
  "湖南_jyjs": ["湖南", "jyjs", "id=jyjs"],
  "湖南_hnyl": ["湖南", "hnyl", "id=hnyl"],
  "湖南_hnds": ["湖南", "hnds", "id=hnds"],
  "湖南_klcd": ["湖南", "klcd", "id=klcd"],
  "湖南_klg": ["湖南", "klg", "id=klg"],
  "湖南_csnx": ["湖南", "csnx", "id=csnx"],
  "湖南_csxw": ["湖南", "csxw", "id=csxw"],
  "湖南_cszf": ["湖南", "cszf", "id=cszf"],
  "广州_gzhz": ["广州", "gzhz", "id=gzhz"],
  "广州_gzxw": ["广州", "gzxw", "id=gzxw"],
  "广州_gzngds": ["广州", "gzngds", "id=gzngds"],
  // 广东广播电视台 / 荔枝网 tvChannelDetail 频道页（18 路）
  "广东_gd43": ["广东", "43", "id=43"],
  "广东_gd44": ["广东", "44", "id=44"],
  "广东_gd45": ["广东", "45", "id=45"],
  "广东_gd48": ["广东", "48", "id=48"],
  "广东_gd47": ["广东", "47", "id=47"],
  "广东_gd51": ["广东", "51", "id=51"],
  "广东_gd46": ["广东", "46", "id=46"],
  "广东_gd53": ["广东", "53", "id=53"],
  "广东_gd16": ["广东", "16", "id=16"],
  "广东_gd54": ["广东", "54", "id=54"],
  "广东_gd66": ["广东", "66", "id=66"],
  "广东_gd42": ["广东", "42", "id=42"],
  "广东_gd15": ["广东", "15", "id=15"],
  "广东_gd74": ["广东", "74", "id=74"],
  "广东_gd100": ["广东", "100", "id=100"],
  "广东_gd94": ["广东", "94", "id=94"],
  "广东_gd99": ["广东", "99", "id=99"],
  "广东_gd102": ["广东", "102", "id=102"],
  "海南_hnws": ["海南", "hnws", "id=hnws"],
  "海南_ssws": ["海南", "ssws", "id=ssws"],
  "海南_hnziz": ["海南", "hnziz", "id=hnziz"],
  "海南_hnxw": ["海南", "hnxw", "id=hnxw"],
  "海南_hngg": ["海南", "hngg", "id=hngg"],
  "海南_hnwl": ["海南", "hnwl", "id=hnwl"],
  "海南_hnse": ["海南", "hnse", "id=hnse"],
  "重庆_cqxw": ["重庆", "cqxw", "id=cqxw"],
   "成都_cdxwzh": ["成都", "cdxwzh", "id=cdxwzh"],
  "成都_cdjjzx": ["成都", "cdjjzx", "id=cdjjzx"],
  "成都_cddssh": ["成都", "cddssh", "id=cddssh"],
  "成都_cdyswy": ["成都", "cdyswy", "id=cdyswy"],
  "成都_cdgg": ["成都", "cdgg", "id=cdgg"],
  "成都_cdse": ["成都", "cdse", "id=cdse"],
  "成都_cdrcxf": ["成都", "cdrcxf", "id=cdrcxf"],
  "成都_jntv": ["成都", "jntv", "id=jntv"],
  "成都_slzh": ["成都", "slzh", "id=slzh"],
  "成都_wjtv": ["成都", "wjtv", "id=wjtv"],
  "成都_gxtv": ["成都", "gxtv", "id=gxtv"],
  "成都_dyxwzh": ["成都", "dyxwzh", "id=dyxwzh"],
  "成都_pztv": ["成都", "pztv", "id=pztv"],
  "成都_pjtv": ["成都", "pjtv", "id=pjtv"],
  "成都_jjtv": ["成都", "jjtv", "id=jjtv"],
  "成都_jttv": ["成都", "jttv", "id=jttv"],
  "成都_pdxwzh": ["成都", "pdxwzh", "id=pdxwzh"],
  "成都_qytv": ["成都", "qytv", "id=qytv"],
  "成都_qbjtv": ["成都", "qbjtv", "id=qbjtv"],
  "成都_cztv": ["成都", "cztv", "id=cztv"],
  "成都_djytv": ["成都", "djytv", "id=djytv"],
  "成都_chyx": ["成都", "chyx", "id=chyx"],
  "成都_qltv": ["成都", "qltv", "id=qltv"],
  "成都_whtv": ["成都", "whtv", "id=whtv"],
  "成都_xdzh": ["成都", "xdzh", "id=xdzh"],
  "成都_jyxwzh": ["成都", "jyxwzh", "id=jyxwzh"],
  "成都_lqzh": ["成都", "lqzh", "id=lqzh"],
  "成都_xjtv": ["成都", "xjtv", "id=xjtv"],

  "贵州_gzws": ["贵州", "gzws", "id=gzws"],
  "贵州_gzgg": ["贵州", "gzgg", "id=gzgg"],
  "贵州_gzys": ["贵州", "gzys", "id=gzys"],
  "贵州_gzsh": ["贵州", "gzsh", "id=gzsh"],
  "贵州_gzst": ["贵州", "gzst", "id=gzst"],
  "贵州_gzkj": ["贵州", "gzkj", "id=gzkj"],
  "贵州_gzyd": ["贵州", "gzyd", "id=gzyd"],
  "陕西_star": ["陕西", "star", "id=star"],
  "陕西_1": ["陕西", "1", "id=1"],
  "陕西_2": ["陕西", "2", "id=2"],
  "陕西_3": ["陕西", "3", "id=3"],
  "陕西_5": ["陕西", "5", "id=5"],
  "陕西_7": ["陕西", "7", "id=7"],
  "陕西_nl": ["陕西", "nl", "id=nl"],
  "陕西_11": ["陕西", "11", "id=11"],
  "兰州_xwzh": ["兰州", "xwzh", "id=xwzh"],
  "兰州_wlpd": ["兰州", "wlpd", "id=wlpd"],
  "莆田_pt1": ["莆田", "pt1", "id=pt1"],
  "莆田_pt2": ["莆田", "pt2", "id=pt2"],
  "莆田_ptxy": ["莆田", "ptxy", "id=ptxy"],
  "无锡_wxxw": ["无锡", "wxxw", "id=wxxw"],
  "无锡_wxds": ["无锡", "wxds", "id=wxds"],
  "无锡_wxyl": ["无锡", "wxyl", "id=wxyl"],
  "无锡_wxjj": ["无锡", "wxjj", "id=wxjj"],
  "无锡_wxsh": ["无锡", "wxsh", "id=wxsh"],
  "无锡_wxgb": ["无锡", "wxgb", "id=wxgb"],
  "无锡_wxgbam": ["无锡", "wxgbam", "id=wxgbam"],
  "无锡_wxjjgb": ["无锡", "wxjjgb", "id=wxjjgb"],
  "无锡_wxyygb": ["无锡", "wxyygb", "id=wxyygb"],
  "无锡_wxjtgb": ["无锡", "wxjtgb", "id=wxjtgb"],
  "无锡_wxlxgb": ["无锡", "wxlxgb", "id=wxlxgb"],
  "吉林_jlws": ["吉林", "jlws", "id=jlws"],
  "吉林_jlds": ["吉林", "jlds", "id=jlds"],
  "吉林_jlsh": ["吉林", "jlsh", "id=jlsh"],
  "吉林_jlys": ["吉林", "jlys", "id=jlys"],
  "吉林_jlxc": ["吉林", "jlxc", "id=jlxc"],
  "吉林_jlyywh": ["吉林", "jlyywh", "id=jlyywh"],
  "吉林_jlcc": ["吉林", "jlcc", "id=jlcc"],
  "吉林_jlsz": ["吉林", "jlsz", "id=jlsz"],
  "吉林_jlsp": ["吉林", "jlsp", "id=jlsp"],
  "吉林_jlly": ["吉林", "jlly", "id=jlly"],
  "吉林_jlth": ["吉林", "jlth", "id=jlth"],
  "吉林_jlbs": ["吉林", "jlbs", "id=jlbs"],
  "吉林_jlbc": ["吉林", "jlbc", "id=jlbc"],
  "吉林_jlsy": ["吉林", "jlsy", "id=jlsy"],
  "吉林_jlyb": ["吉林", "jlyb", "id=jlyb"],
  "宁德_ndxw": ["宁德", "ndxw", "id=ndxw"],
  "宁德_ndwl": ["宁德", "ndwl", "id=ndwl"],
  "西藏_xzws": ["西藏", "xzws", "id=xzws"],
  "西藏_xzyy": ["西藏", "xzyy", "id=xzyy"],
  "西藏_xzhy": ["西藏", "xzhy", "id=xzhy"],
  "泉州_qzxw": ["泉州", "qzxw", "id=qzxw"],
  "泉州_qzmn": ["泉州", "qzmn", "id=qzmn"],
  "香港卫视_hks": ["香港卫视", "hks", "id=hks"],
  "深圳_szws4k": ["深圳", "szws4k", "id=szws4k"],
  "深圳_szws": ["深圳", "szws", "id=szws"],
  "深圳_szds": ["深圳", "szds", "id=szds"],
  "深圳_szdsj": ["深圳", "szdsj", "id=szdsj"],
  "深圳_szse": ["深圳", "szse", "id=szse"],
  "深圳_szyd": ["深圳", "szyd", "id=szyd"],
  "深圳_szgj": ["深圳", "szgj", "id=szgj"],
  "辽宁_lnws": ["辽宁", "lnws", "id=lnws"],
  "辽宁_ds": ["辽宁", "ds", "id=ds"],
  "辽宁_ys": ["辽宁", "ys", "id=ys"],
  "辽宁_jyqs": ["辽宁", "jyqs", "id=jyqs"],
  "辽宁_sh": ["辽宁", "sh", "id=sh"],
  "辽宁_ty": ["辽宁", "ty", "id=ty"],
  "辽宁_bf": ["辽宁", "bf", "id=bf"],
  "辽宁_yjgw": ["辽宁", "yjgw", "id=yjgw"],
  "辽宁_jtlc": ["辽宁", "jtlc", "id=jtlc"],
  "天津_tjws": ["天津", "tjws", "id=tjws"],
  "天津_tjxw": ["天津", "tjxw", "id=tjxw"],
  "天津_tjwy": ["天津", "tjwy", "id=tjwy"],
  "天津_tjys": ["天津", "tjys", "id=tjys"],
  "天津_tjds": ["天津", "tjds", "id=tjds"],
  "天津_tjty": ["天津", "tjty", "id=tjty"],
  "天津_tjjy": ["天津", "tjjy", "id=tjjy"],
  "北京_bjws": ["北京", "573ib1kp5nk92irinpumbo9krlb", "id=573ib1kp5nk92irinpumbo9krlb"],
  "北京_bj4k": ["北京", "5755n511tbk8flo40l4c71l0sdf", "id=5755n511tbk8flo40l4c71l0sdf"],
  "北京_bjwy": ["北京", "54db6gi5vfj8r8q1e6r89imd64s", "id=54db6gi5vfj8r8q1e6r89imd64s"],
  "北京_bjjskj": ["北京", "53bn9rlalq08lmb8nf8iadoph0b", "id=53bn9rlalq08lmb8nf8iadoph0b"],
  "北京_bjys": ["北京", "50mqo8t4n4e8gtarqr3orj9l93v", "id=50mqo8t4n4e8gtarqr3orj9l93v"],
  "北京_bjcj": ["北京", "50e335k9dq488lb7jo44olp71f5", "id=50e335k9dq488lb7jo44olp71f5"],
  "北京_bjtyxx": ["北京", "54hv0f3pq079d4oiil2k12dkvsc", "id=54hv0f3pq079d4oiil2k12dkvsc"],
  "北京_bjsh": ["北京", "50j015rjrei9vmp3h8upblr41jf", "id=50j015rjrei9vmp3h8upblr41jf"],
  "北京_bjxw": ["北京", "53gpt1ephlp86eor6ahtkg5b2hf", "id=53gpt1ephlp86eor6ahtkg5b2hf"],
  "北京_bjkkse": ["北京", "55skfjq618b9kcq9tfjr5qllb7r", "id=55skfjq618b9kcq9tfjr5qllb7r"],
  // 央视频 yangshipin.cn/tv/home（cKey 签名实时取流）
  "央视频_cctv1": ["央视频", "cctv1", "id=cctv1"],
  "央视频_cctv2": ["央视频", "cctv2", "id=cctv2"],
  "央视频_cctv3": ["央视频", "cctv3", "id=cctv3"],
  "央视频_cctv4": ["央视频", "cctv4", "id=cctv4"],
  "央视频_cctv5": ["央视频", "cctv5", "id=cctv5"],
  "央视频_cctv5p": ["央视频", "cctv5p", "id=cctv5p"],
  "央视频_cctv6": ["央视频", "cctv6", "id=cctv6"],
  "央视频_cctv7": ["央视频", "cctv7", "id=cctv7"],
  "央视频_cctv8": ["央视频", "cctv8", "id=cctv8"],
  "央视频_cctv9": ["央视频", "cctv9", "id=cctv9"],
  "央视频_cctv10": ["央视频", "cctv10", "id=cctv10"],
  "央视频_cctv11": ["央视频", "cctv11", "id=cctv11"],
  "央视频_cctv12": ["央视频", "cctv12", "id=cctv12"],
  "央视频_cctv13": ["央视频", "cctv13", "id=cctv13"],
  "央视频_cctv14": ["央视频", "cctv14", "id=cctv14"],
  "央视频_cctv15": ["央视频", "cctv15", "id=cctv15"],
  "央视频_cctv16": ["央视频", "cctv16", "id=cctv16"],
  "央视频_cctv17": ["央视频", "cctv17", "id=cctv17"],
  "央视频_cctv4k": ["央视频", "cctv4k", "id=cctv4k"],
  "央视频_cctv8k": ["央视频", "cctv8k", "id=cctv8k"],
  "央视频_cctv164k": ["央视频", "cctv164k", "id=cctv164k"],
  "央视频_cgtn": ["央视频", "cgtn", "id=cgtn"],
  "央视频_cgtnfr": ["央视频", "cgtnfr", "id=cgtnfr"],
  "央视频_cgtnru": ["央视频", "cgtnru", "id=cgtnru"],
  "央视频_cgtnar": ["央视频", "cgtnar", "id=cgtnar"],
  "央视频_cgtnes": ["央视频", "cgtnes", "id=cgtnes"],
  "央视频_cgtndoc": ["央视频", "cgtndoc", "id=cgtndoc"],
  "央视频_fyjc": ["央视频", "fyjc", "id=fyjc"],
  "央视频_dyjc": ["央视频", "dyjc", "id=dyjc"],
  "央视频_hjjc": ["央视频", "hjjc", "id=hjjc"],
  "央视频_cetv1": ["央视频", "cetv1", "id=cetv1"],
  "央视频_guoxue": ["央视频", "guoxue", "id=guoxue"],
  "央视频_bjws": ["央视频", "bjws", "id=bjws"],
  "央视频_jsws": ["央视频", "jsws", "id=jsws"],
  "央视频_dfws": ["央视频", "dfws", "id=dfws"],
  "央视频_zjws": ["央视频", "zjws", "id=zjws"],
  "央视频_hnws": ["央视频", "hnws", "id=hnws"],
  "央视频_hbws": ["央视频", "hbws", "id=hbws"],
  "央视频_gdws": ["央视频", "gdws", "id=gdws"],
  "央视频_gxws": ["央视频", "gxws", "id=gxws"],
  "央视频_hljws": ["央视频", "hljws", "id=hljws"],
  "央视频_hainanws": ["央视频", "hainanws", "id=hainanws"],
  "央视频_cqws": ["央视频", "cqws", "id=cqws"],
  "央视频_szws": ["央视频", "szws", "id=szws"],
  "央视频_scws": ["央视频", "scws", "id=scws"],
  "央视频_henanws": ["央视频", "henanws", "id=henanws"],
  "央视频_dnws": ["央视频", "dnws", "id=dnws"],
  "央视频_gzws": ["央视频", "gzws", "id=gzws"],
  "央视频_jxws": ["央视频", "jxws", "id=jxws"],
  "央视频_lnws": ["央视频", "lnws", "id=lnws"],
  "央视频_ahws": ["央视频", "ahws", "id=ahws"],
  "央视频_hebws": ["央视频", "hebws", "id=hebws"],
  "央视频_sdws": ["央视频", "sdws", "id=sdws"],
  "央视频_tjws": ["央视频", "tjws", "id=tjws"],
  "央视频_jlws": ["央视频", "jlws", "id=jlws"],
  "央视频_saxws": ["央视频", "saxws", "id=saxws"],
  "央视频_nxws": ["央视频", "nxws", "id=nxws"],
  "央视频_nmgws": ["央视频", "nmgws", "id=nmgws"],
  "央视频_ynws": ["央视频", "ynws", "id=ynws"],
  "央视频_shanxiws": ["央视频", "shanxiws", "id=shanxiws"],
  "央视频_qhws": ["央视频", "qhws", "id=qhws"],
  "央视频_xizangws": ["央视频", "xizangws", "id=xizangws"],
  "央视频_xjws": ["央视频", "xjws", "id=xjws"],
};

// ==================== 河北 ====================
__KLHF_MODULES["河北"] = (function () {
/* ============================================================
 * 省份：河北
 * 来源：河北网络广播电视台 hebtv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 河北广播电视台（冀时）直播 - 酷9 JS版
 * 两类频道：
 *  1) 数字编号 -> 取官网 getArticleList 接口，用 liveUri/liveKey 签名
 *  2) 字符串编号 -> 拼 jwcdnqx.hebyun.com.cn 固定直播路径
 * 签名: k = md5(liveUri + liveKey + t)，t = Unix秒 + 7200
 */

function main(item) {
    var API = 'https://api.cmc.hebtv.com/scms/api/com/article/getArticleList?catalogId=32557&siteId=1';
    var DIRECT = 'http://jwcdnqx.hebyun.com.cn/live/';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36';
    var REFERER = 'https://jwcdnqx.hebyun.com.cn/';

    // 数字为官网列表索引，字符串为直连目录名
    var CHANNELS = {
        'hbws':    0,      // 河北卫视
        'jjsh':    1,      // 经济生活
        'nmpd':    2,      // 河北都市
        'hbds':    3,      // 文旅体育
        'hbys':    4,      // 少儿科教
        'sekj':    5,      // 三农频道
        'hbgg':    6,      // 三佳购物
        'sjgw':    7,      // 石家庄都市
        'bd2':  'bdxw1',   // 保定新闻
        'qy1':  'qyxwpd',  // 秦皇岛新闻
        'xl1':  'xlzh'     // 兴隆综合
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'hbws';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (code === undefined) return fail('未知频道: ' + id);

    var headers = {'User-Agent': UA, 'Referer': REFERER};

    // 直连型频道
    if (typeof code === 'string') {
        return {
            url: DIRECT + code + '/1500k/tzwj_video.m3u8',
            headers: headers
        };
    }

    // 签名型频道
    var res = ku9.request(API, 'GET', headers);
    var text = (res && res.body) ? res.body : String(res || '');
    var json;
    try { json = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }

    var news = json && json.returnData && json.returnData.news;
    var entry = news && news[code];
    if (!entry) return fail('数据未找到');

    var movie = entry.appCustomParams && entry.appCustomParams.movie;
    var liveUri = movie && movie.liveUri;
    var liveKey = movie && movie.liveKey;
    var liveStream = entry.liveVideo && entry.liveVideo[0] && entry.liveVideo[0].formats && entry.liveVideo[0].formats[0] && entry.liveVideo[0].formats[0].liveStream;
    if (!liveUri || !liveKey || !liveStream) return fail('频道无直播流');

    var t = Math.floor(Date.now() / 1000) + 7200;
    var sign = String(ku9.md5(liveUri + liveKey + String(t))).toLowerCase();
    return {
        url: liveStream + '?t=' + t + '&k=' + sign,
        headers: headers
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 山西 ====================
__KLHF_MODULES["山西"] = (function () {
/* ============================================================
 * 省份：山西
 * 来源：山西网络广播电视台 sxrtv.com
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 山西网络广播电视台（sxrtv.com）直播 - 酷9 JS版
 *
 * 逆向官网 https://www.sxrtv.com/tv/index.shtml?type=0 的 liveList2022.js + tidePlayer.js：
 *   1) 取全局信息（含各频道 cid、play.dl）：
 *      GET https://livehhhttps.sxrtv.com/lsdream/<固定ID>/info.json
 *          ?t=<毫秒时间戳的16进制>&token=md5(毫秒时间戳 + path + "Dream")
 *      -> channels[].i = 频道cid，play.dl/ds = 动态码流参数
 *   2) 拼播放地址：
 *      https://livehhhttps.sxrtv.com/lsdream/<cid>/<jt(play.dl)>.m3u8
 *      其中 jt() 是 tidePlayer.js 里的私有时间算法：按 cid 字符码 + 当天0点时间戳
 *      做一系列 36 进制变换与字符置换，生成随日期变化的动态文件名。
 *
 * 关键：
 *   - info.json 的 token 每次按当前毫秒算（md5），jt() 按当天日期算，
 *     两者都是实时生成，非静态直链。
 *   - 已把 tidePlayer.js 里的 jt() 算法完整移植为纯 JS，无需外部依赖。
 *   - 实测主 m3u8、子码率流、TS 分片裸取均 200，无 Referer/UA 校验。
 *   - 2026-11-28 电视端反馈调整：慢直播(播不了)已删除；文体测试与文体生活
 *     实为同一频道，合并保留「山西文体生活」；交通广播移到列表最后。共 7 频道。
 */
function main(item) {
    var SERVER = 'https://livehhhttps.sxrtv.com';
    var INFO_PATH = '/lsdream/336E7E6818120C00FA7E8129A9999A10/info.json';

    // 频道 id -> 官网 channels[].i (cid)
    var CHANNELS = {
        'sxws': 'q8RVWgs',  // 山西卫视
        'hhds': 'lce1mC4',  // 黄河电视台
        'sxys': 'Md571Kv',  // 山西影视
        'shfz': 'p4y5do9',  // 山西社会与法制
        'jjkj': '4j01KWX',  // 山西经济与科技
        'wtsh': 'Y00Xezi',  // 山西文体生活（原"文体测试"为同一频道，已合并）
        'jtgb': 'E0fzoNN'   // 山西交通广播（列表放最后）
    };

    function fail(msg) { return {url: '', msg: msg}; }

    // ---- tidePlayer.js 的 jt() 算法（纯 JS 移植）----
    function rev(t) { return t.split('').reverse().join(''); }
    function weekday(t) { return new Date(t).getDay(); }
    function jt(cid, t, e) {
        if (!t) return e || cid;
        var now = new Date();
        var a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        var b = -1, g = 0, d = 0, l, p, s, c, u, h, v = [], r, _, m, w, f;
        for (r = 0; r < cid.length; r++) {
            _ = cid.charCodeAt(r);
            d += _;
            if (-1 !== b) g += b - _;
            b = _;
        }
        l = (d += g).toString(36);
        p = a.toString(36);
        s = 0;
        for (r = 0; r < p.length; r++) s += p.charCodeAt(r);
        p = p.substr(5) + p.substr(0, 5);
        c = Math.abs(s - d);
        u = (p = rev(l) + p).substr(0, 4);
        h = p.substr(4);
        f = weekday(a) % 2;
        for (r = 0; r < cid.length; r++) {
            if (r % 2 === f) {
                v.push(p.charAt(r % p.length));
            } else {
                w = cid.charAt(r - 1);
                if (w) {
                    m = u.indexOf(w);
                    if (-1 === m) v.push(w); else v.push(h.charAt(m));
                } else {
                    v.push(u.charAt(r));
                }
            }
        }
        return (rev(c.toString(36)) + v.join('')).substr(0, cid.length);
    }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'sxws');
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    // 1) 实时取 info.json（token 按当前毫秒算）
    var t = Date.now();
    var token = ku9.md5(String(t) + INFO_PATH + 'Dream');
    var infoUrl = SERVER + INFO_PATH + '?t=' + t.toString(16) + '&token=' + token;
    var ir = ku9.get(infoUrl, {});
    var itext = (ir && ir.body) ? ir.body : String(ir || '');
    var info;
    try { info = JSON.parse(itext); } catch (e) { return fail('info接口异常'); }
    var dl = info && info.play ? info.play.dl : 0;
    if (!dl) dl = 1;

    // 2) 本地 jt() 生成动态文件名
    var fn = jt(cid, dl, 'live');
    var url = SERVER + '/lsdream/' + cid + '/' + fn + '.m3u8';
    return {url: url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 内蒙古 ====================
__KLHF_MODULES["内蒙古"] = (function () {
/* ============================================================
 * 省份：内蒙古
 * 来源：内蒙古网络广播电视台 nmtv.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 内蒙古广播电视台直播 - 酷9 JS版
 * 接口: https://api-bt.nmtv.cn/broadcast/list?size=100&type=1
 * 返回带引号的 Base64 串 -> Latin1 -> XXTEA 解密（key: 5b28bae827e651b3）
 * 解密后 JSON.data[].data.id 对应频道，streamUrls[0] 为 m3u8
 * 注意：原脚本 nmws=262 已失效，官网现为 265（内蒙古卫视）
 */

function main(item) {
    var API = 'https://api-bt.nmtv.cn/broadcast/list?size=100&type=1';
    var KEY = '5b28bae827e651b3';
    var UA = 'Mozilla/5.0 (Linux; Android 12; TAS-AN00 Build/HUAWEITAS-AN00) AppleWebKit/537.36 Chrome/114.0.5735.196 Mobile Safari/537.36';
    var HEADERS = {
        'Referer': 'https://www.nmtv.cn/',
        'User-Agent': UA,
        'Accept': '*/*',
        'host': 'livestream-bt.nmtv.cn'
    };

    var CHANNELS = {
        'nmws':   265,  // 内蒙古卫视（原 262 已失效）
        'nmmyws': 126,  // 蒙语卫视
        'nmxwzh': 127,  // 新闻综合
        'nmjjsh': 128,  // 经济生活
        'nmse':   129,  // 少儿
        'nmwtyl': 130,  // 文体娱乐
        'nmnm':   131,  // 农牧
        'nmwh':   132,  // 文化
        'hhht1':  141,  // 呼和浩特一套
        'xlgl1':  156,  // 锡林郭勒
        'als1':   157,  // 阿拉善
        'byle1':  158,  // 巴彦淖尔
        'erds1':  159,  // 鄂尔多斯
        'cf1':    161,  // 赤峰
        'tl1':    163,  // 通辽
        'wlcb1':  164,  // 乌兰察布
        'wh1':    165,  // 乌海
        'hlbe1':  166,  // 呼伦贝尔
        'xa1':    167,  // 兴安盟
        'bt1':    168   // 包头
    };

    function fail(msg) { return {url: '', msg: msg}; }

    // ---------- XXTEA 解密（纯 JS，无 BigInt / 无依赖） ----------
    function int32(n) { return n | 0; }

    function strToU8Bytes(str) {
        var bytes = [];
        for (var i = 0; i < str.length; i++) {
            var code = str.charCodeAt(i);
            if (code < 128) {
                bytes.push(code);
            } else if (code < 2048) {
                bytes.push(code >> 6 | 192, code & 63 | 128);
            } else if (code < 65536) {
                bytes.push(code >> 12 | 224, code >> 6 & 63 | 128, code & 63 | 128);
            } else {
                bytes.push(code >> 18 | 240, code >> 12 & 63 | 128, code >> 6 & 63 | 128, code & 63 | 128);
            }
        }
        return bytes;
    }

    function u8BytesToStr(bytes) {
        var str = '', i = 0, code;
        while (i < bytes.length) {
            code = bytes[i++];
            if (code < 128) {
                str += String.fromCharCode(code);
            } else if ((code & 224) === 192) {
                str += String.fromCharCode((code & 31) << 6 | bytes[i++] & 63);
            } else if ((code & 240) === 224) {
                str += String.fromCharCode((code & 15) << 12 | (bytes[i++] & 63) << 6 | bytes[i++] & 63);
            } else if ((code & 248) === 240) {
                str += String.fromCharCode((code & 7) << 18 | (bytes[i++] & 63) << 12 | (bytes[i++] & 63) << 6 | bytes[i++] & 63);
            }
        }
        return str;
    }

    function bytesToLong(bytes, withLen) {
        var v = [];
        for (var i = 0; i < bytes.length; i += 4) {
            var num = 0;
            for (var j = 0; j < 4; j++) {
                if (i + j < bytes.length) num |= bytes[i + j] << (j * 8);
            }
            v.push(num);
        }
        if (withLen) v.push(bytes.length);
        return v;
    }

    function longToBytes(v, withLen) {
        var bytes = [];
        for (var i = 0; i < v.length; i++) {
            bytes.push(v[i] & 255, v[i] >> 8 & 255, v[i] >> 16 & 255, v[i] >> 24 & 255);
        }
        if (withLen) return bytes.slice(0, v[v.length - 1]);
        return bytes;
    }

    function xxteaDecrypt(str, key) {
        if (!str) return '';
        var v = bytesToLong(str.split('').map(function (c) { return c.charCodeAt(0); }), false);
        var k = bytesToLong(strToU8Bytes(key), false);
        while (k.length < 4) k.push(0);
        var n = v.length - 1;
        var z = v[n], y = v[0];
        var delta = 2654435769;
        var q = Math.floor(6 + 52 / (n + 1));
        var sum = int32(q * delta);
        for (var i = 0; i < q; i++) {
            var e = sum >> 2 & 3;
            for (var p = n; p > 0; p--) {
                z = v[p - 1];
                var mx = int32((z >>> 5 ^ y << 2) + (y >>> 3 ^ z << 4)) ^ int32((sum ^ y) + (k[p & 3 ^ e] ^ z));
                y = v[p] = int32(v[p] - mx);
            }
            z = v[n];
            mx = int32((z >>> 5 ^ y << 2) + (y >>> 3 ^ z << 4)) ^ int32((sum ^ y) + (k[e ^ 0] ^ z));
            y = v[0] = int32(v[0] - mx);
            sum = int32(sum - delta);
        }
        return u8BytesToStr(longToBytes(v, true));
    }

    function base64ToLatin1(s) {
        var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        var out = '', i = 0;
        s = s.replace(/[\r\n\s]/g, '');
        while (i < s.length) {
            var c1 = A.indexOf(s.charAt(i++)), c2 = A.indexOf(s.charAt(i++)),
                c3 = A.indexOf(s.charAt(i++)), c4 = A.indexOf(s.charAt(i++));
            if (c1 < 0 || c2 < 0) break;
            out += String.fromCharCode((c1 << 2) | (c2 >> 4));
            if (c3 >= 0) out += String.fromCharCode(((c2 & 15) << 4) | (c3 >> 2));
            if (c4 >= 0) out += String.fromCharCode(((c3 & 3) << 6) | c4);
        }
        return out;
    }

    // ---------- 主流程 ----------
    var id = item.id || 'nmws';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    // 列表接口不能带 host 头（host 是给播放地址用的），否则返回 418
    var res = ku9.request(API, 'GET', {
        'User-Agent': UA,
        'Referer': 'https://www.nmtv.cn/',
        'Accept': '*/*'
    });
    var text = (res && res.body) ? res.body : String(res || '');
    text = text.replace(/"/g, '');
    if (!text) return fail('接口返回为空');

    var plain;
    try { plain = xxteaDecrypt(base64ToLatin1(text), KEY); } catch (e) { return fail('解密失败'); }

    var json;
    try { json = JSON.parse(plain); } catch (e) { return fail('解密结果异常'); }
    if (!json || !json.data) return fail('频道列表为空');

    for (var idx = 0; idx < json.data.length; idx++) {
        var d = json.data[idx].data;
        if (d && d.id === code) {
            var stream = d.streamUrls && d.streamUrls[0];
            if (!stream) return fail('频道无直播流');
            return {url: stream, headers: HEADERS};
        }
    }
    return fail('未找到频道');
}
  return typeof main === "function" ? main : null;
})();

// ==================== 黑龙江 ====================
__KLHF_MODULES["黑龙江"] = (function () {
/* ============================================================
 * 省份：黑龙江
 * 来源：黑龙江网络广播电视台 hljtv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 黑龙江广播电视台（hljtv.com）直播 - 酷9 JS版
 * 参照酷9 JS 说明制作
 *
 * 用法：?id=hljws (黑龙江卫视)
 *       ?id=ds    (都市频道)
 *       ?id=ys    (影视频道)
 *       ?id=wt    (文体频道)
 *       ?id=nykj  (农业科教频道)
 *       ?id=xwzf  (新闻法治频道)
 *       ?id=se    (少儿频道)
 *
 * 说明：
 * 黑龙江官方直播流为静态 m3u8 地址（idclive.hljtv.com:4430），
 * 无需鉴权、无需 cookie，直接返回即可播放。
 */

function main(item) {
    // ==================== 常量 ====================
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

    var PLAY_HEADERS = {
        'User-Agent': UA,
        'Referer': 'https://www.dbw.cn/'
    };

    // 频道映射：id -> {url, name}
    var CHANNELS = {
        'hljws': {url: 'https://idclive.hljtv.com:4430/live/hljws_own.m3u8', name: '黑龙江卫视'},
        'ws':    {url: 'https://idclive.hljtv.com:4430/live/hljws_own.m3u8', name: '黑龙江卫视'},
        '1':     {url: 'https://idclive.hljtv.com:4430/live/hljws_own.m3u8', name: '黑龙江卫视'},
        'ds':    {url: 'https://idclive.hljtv.com:4430/live/dushi_hd.m3u8', name: '都市频道'},
        '2':     {url: 'https://idclive.hljtv.com:4430/live/dushi_hd.m3u8', name: '都市频道'},
        'ys':    {url: 'https://idclive.hljtv.com:4430/live/hljys_hd.m3u8', name: '影视频道'},
        '3':     {url: 'https://idclive.hljtv.com:4430/live/hljys_hd.m3u8', name: '影视频道'},
        'wt':    {url: 'https://idclive.hljtv.com:4430/live/hljwy_hd.m3u8', name: '文体频道'},
        '4':     {url: 'https://idclive.hljtv.com:4430/live/hljwy_hd.m3u8', name: '文体频道'},
        'nykj':  {url: 'https://idclive.hljtv.com:4430/live/hljgg_hd.m3u8', name: '农业科教频道'},
        'gg':    {url: 'https://idclive.hljtv.com:4430/live/hljgg_hd.m3u8', name: '农业科教频道'},
        '5':     {url: 'https://idclive.hljtv.com:4430/live/hljgg_hd.m3u8', name: '农业科教频道'},
        'xwzf':  {url: 'https://idclive.hljtv.com:4430/live/hljxw_hd.m3u8', name: '新闻法治频道'},
        'xw':    {url: 'https://idclive.hljtv.com:4430/live/hljxw_hd.m3u8', name: '新闻法治频道'},
        '6':     {url: 'https://idclive.hljtv.com:4430/live/hljxw_hd.m3u8', name: '新闻法治频道'},
        'se':    {url: 'https://idclive.hljtv.com:4430/live/hljse_hd.m3u8', name: '少儿频道'},
        '7':     {url: 'https://idclive.hljtv.com:4430/live/hljse_hd.m3u8', name: '少儿频道'}
    };

    function fail(msg) {
        return {url: '', msg: msg};
    }

    // ==================== 解析参数 ====================
    var inputUrl = item.url || '';
    var id = ku9.getQuery(inputUrl, 'id') || item.id || 'hljws';
    id = String(id).toLowerCase();

    var channel = CHANNELS[id];
    if (!channel) {
        return fail('未知频道，可用: hljws, ds, ys, wt, nykj, xwzf, se');
    }

    // ==================== 返回播放地址 ====================
    return {
        url: channel.url,
        headers: PLAY_HEADERS
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 江苏 ====================
__KLHF_MODULES["江苏"] = (function () {
/* ============================================================
 * 省份：江苏
 * 来源：江苏广播电视总台 荔枝网 jstv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 江苏广播电视台（荔枝网 jstv.com）直播 - 酷9 JS版
 *
 * 逆向官网 https://live.jstv.com/?channelId=535 的 SPA 代码块 assets/js/311.*.js：
 *   1) 官网内置频道表 liveList：channelId + en 名 + applive/<en>pro.m3u8
 *   2) 播放器 encodeLiveUrl() -> b(url, t) 做腾讯云风格签名：
 *        txTime   = (Math.floor(Date.now()/1000) + 180).toString(16)
 *        txSecret = md5('enxG6z6eEWFWKHeTFNQ8' + <流名> + txTime).toLowerCase()
 *        最终 URL = https://litchi-play-encrypted-site.jstv.com/applive/<流名>.m3u8?txSecret=..&txTime=..
 *      流名即 URL 末段去掉 .m3u8，如 jswspro / jscspro。
 *
 * 关键坑（本机实测）：
 *   - 主 m3u8 和 TS 分片都必须带 Referer: https://live.jstv.com/，否则 403（任何 UA 都不行）。
 *   - 脚本返回的 headers 可能只作用于 m3u8；分片需在 txt 分组行加 HEADERS 强制带上 Referer。
 *   - 酷9 内置 md5 可能返回大写，签名必须 toLowerCase()。
 *   - publish-lizhi.jstv.com/nav/8385 频道接口需 Bearer token，故直接用官网内置频道表。
 */
function main(item) {
    var HOST = 'https://litchi-play-encrypted-site.jstv.com/applive/';
    var SIGN_KEY = 'enxG6z6eEWFWKHeTFNQ8';
    var REFERER = 'https://live.jstv.com/';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

    // 官网 liveList：id -> applive 流名前缀（最终流名 = 前缀 + 'pro'）
    var CHANNELS = {
        'jsws':  'jsws',  // 534 江苏卫视
        'jscs':  'jscs',  // 535 江苏城市（用户给的 channelId）
        'jsxw':  'jsxw',  // 536 江苏公共新闻
        'jszy':  'jszy',  // 556 江苏综艺
        'jsys':  'jsys',  // 542 江苏影视
        'jsxx':  'jsxx',  // 537 江苏体育休闲
        'jsjy':  'jsjy',  // 545 江苏教育
        'jsgj':  'jsgj',  // 544 江苏国际
        'ymkt':  'ymkt'   // 543 优漫卡通
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'jsws';
    id = String(id).toLowerCase();
    var prefix = CHANNELS[id];
    if (!prefix) return fail('未知频道: ' + id);

    var stream = prefix + 'pro';
    var txTime = (Math.floor(Date.now() / 1000) + 180).toString(16);
    var txSecret = String(ku9.md5(SIGN_KEY + stream + txTime)).toLowerCase();
    var url = HOST + stream + '.m3u8?txSecret=' + txSecret + '&txTime=' + txTime;

    return {
        url: url,
        headers: {'User-Agent': UA, 'Referer': REFERER}
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 上海 ====================
__KLHF_MODULES["上海"] = (function () {
/* ============================================================
 * 省份：上海
 * 来源：上海广播电视台 百视通 BesTV
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 上海电视台 BesTV 直播解析 - 酷9 JS版
 * 用法：?id=dfws  (东方卫视)
 *       ?id=dfws4k
 *       ?id=21    (第一财经)
 * 本脚本实现 BesTV H5 接口的 AES-ECB 加密参数、签名及播放地址获取
 */

function main(item) {
    // ==================== 常量 ====================
    var BESTV_RESOURCE_HOST = 'bp-resource-dfl.bestv.cn';
    var SHTV_TXIPTV_BASE_URL = 'http://218.1.208.13:7777/tsfile/live/';
    var SHTV_API_BASE_URL = 'https://bp-api.bestv.cn';
    var SHTV_H5_CHANNEL_ID = '199999';
    var SHTV_H5_DEVICE_ID = '1899999';
    var SHTV_H5_PARAM_AES_KEY = 'UITN25LMUQC436IM';
    var SHTV_H5_PARAM_SIGN_SECRET = 'C8F5954G8B61A93EDT4594BB8C318852';
    var SHTV_H5_HEADER_SECRET_KEY0 = '0e4dac5a9587862b0706c5fd2465c0de';

    // 频道映射表
    var BESTV_CHANNELS = {
        'dfws': {h5_id: '2030'},
        'dfws4k': {h5_id: '2030'},
        'dfws_4k': {h5_id: '2030'},
        'dfws148': {h5_id: '2030'},
        'dfws_hd': {h5_id: '2030'},
        'dfws1026': {h5_id: '2030'},
        '1026': {h5_id: '2030'},
        '2030': {h5_id: '2030'},
        'ash': {h5_id: '2029'},
        'aishanghai': {h5_id: '2029'},
        '2029': {h5_id: '2029'},
        'shxwzh': {h5_id: '20'},
        'xwzh': {h5_id: '20'},
        '1025': {h5_id: '20'},
        '20': {h5_id: '20'},
        'shds': {h5_id: '18'},
        'dspd': {h5_id: '18'},
        '1027': {h5_id: '18'},
        '18': {h5_id: '18'},
        '19': {h5_id: '19'},
        'jsxw': {h5_id: '1600'},
        'jsrw': {h5_id: '1600'},
        'xjs': {h5_id: '1600'},
        '1028': {h5_id: '1600'},
        '1600': {h5_id: '1600'},
        'dfys': {txiptv_id: '1029'},
        '1029': {txiptv_id: '1029'},
        'dycj': {h5_id: '21'},
        '1030': {h5_id: '21'},
        '21': {h5_id: '21'},
        'wxty': {h5_id: '1605'},
        '1031': {h5_id: '1605'},
        '1605': {h5_id: '1605'},
        'mdy': {h5_id: '1601'},
        'shanghaieye': {h5_id: '1601'},
        '1601': {h5_id: '1601'},
        'dfcj': {txiptv_id: '1032'},
        '1032': {txiptv_id: '1032'},
        'ics': {txiptv_id: '1033'},
        '1033': {txiptv_id: '1033'},
        'shjy': {txiptv_id: '1034'},
        '1034': {txiptv_id: '1034'},
        'dmtd': {txiptv_id: '1035'},
        '1035': {txiptv_id: '1035'},
        'jsxt': {txiptv_id: '1036'},
        '1036': {txiptv_id: '1036'}
    };

    // ==================== 解析参数 ====================
    var inputUrl = item.url || '';
    var id = (ku9.getQuery(inputUrl, 'id') || 'dfws').toLowerCase();

    // ==================== 工具函数 ====================
    function h5SignedTimeMsForKey0() {
        var time = Date.now();
        var delta = (100 - ((time + 77) % 100)) % 100;
        return time + delta;
    }

    function buildShtvH5Headers(path) {
        var time = h5SignedTimeMsForKey0();
        var parts = [
            'userId=0',
            'channelId=' + SHTV_H5_CHANNEL_ID,
            'time=' + time,
            'path=' + path,
            'secret=' + SHTV_H5_HEADER_SECRET_KEY0
        ];
        parts.sort();
        var sign = ku9.md5(parts.join('&'));
        return {
            'Content-Type': 'application/json;charset=UTF-8',
            'Accept': 'application/json, text/plain, */*',
            'Origin': 'https://weixinpay.bestv.cn',
            'Referer': 'https://weixinpay.bestv.cn/pay/smg_gongzhonghao_h5/index.html',
            'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.49',
            'time': String(time),
            'sign': sign,
            'channelId': SHTV_H5_CHANNEL_ID,
            'userId': '0'
        };
    }

    function buildShtvRemoteAuthParams() {
        var time = h5SignedTimeMsForKey0();
        var parts = [
            'userId=0',
            'channelId=' + SHTV_H5_CHANNEL_ID,
            'time=' + time,
            'path=/content/remote/auth',
            'secret=' + SHTV_H5_HEADER_SECRET_KEY0
        ];
        parts.sort();
        var sign = ku9.md5(parts.join('&'));
        return {
            time: String(time),
            sign: sign,
            channelIdNew: SHTV_H5_CHANNEL_ID,
            userId: '0',
            platform: 'H5',
            firstId: '352315',
            playType: '30',
            action: 'TP',
            deviceId: 'f8580e26e7b09b03'
        };
    }

    function buildBestvHeaders() {
        var remoteHeaders = buildShtvRemoteAuthParams();
        var base = {
            'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.49',
            'Accept': '*/*',
            'Origin': 'https://weixinpay.bestv.cn',
            'Referer': 'https://weixinpay.bestv.cn/pay/smg_gongzhonghao_h5/index.html'
        };
        // 合并 remote auth params 作为 headers（有些接口会校验）
        for (var k in remoteHeaders) {
            base[k] = remoteHeaders[k];
        }
        return base;
    }

    function encryptShtvH5Params(params) {
        params.time = (function() {
            var now = new Date();
            var y = now.getFullYear();
            var m = String(now.getMonth() + 1).padStart(2, '0');
            var d = String(now.getDate()).padStart(2, '0');
            var hh = String(now.getHours()).padStart(2, '0');
            var mm = String(now.getMinutes()).padStart(2, '0');
            var ss = String(now.getSeconds()).padStart(2, '0');
            return y + m + d + hh + mm + ss;
        })();
        // 排序
        var keys = Object.keys(params).sort();
        var queryParts = [];
        for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            queryParts.push(k + '=' + encodeURIComponent(String(params[k])));
        }
        var rawQuery = decodeURIComponent(queryParts.join('&'));
        params.sign = ku9.md5(rawQuery + SHTV_H5_PARAM_SIGN_SECRET);
        var json = JSON.stringify(params);
        // AES-128-ECB 加密
        var encBase64;
        try {
            encBase64 = ku9.opensslEncrypt(json, 'AES-128-ECB', SHTV_H5_PARAM_AES_KEY, 0, '');
        } catch (e) {
            return null;
        }
        return encBase64;
    }

    function decryptShtvH5Response(body) {
        body = body.trim();
        if (!body) return null;
        if (body[0] === '{') {
            try {
                return JSON.parse(body);
            } catch (e) {
                return null;
            }
        }
        // 需要 AES 解密
        var decrypted;
        try {
            decrypted = ku9.opensslDecrypt(body, 'AES-128-ECB', SHTV_H5_PARAM_AES_KEY, 0, '');
        } catch (e) {
            return null;
        }
        if (!decrypted) return null;
        try {
            return JSON.parse(decrypted);
        } catch (e) {
            return null;
        }
    }

    function httpPostJson(url, body, headers) {
        var res = ku9.request(url, 'POST', headers, body, true);
        if (!res || res.code !== 200 || !res.body) {
            return null;
        }
        return res.body;
    }

    function httpGetJson(url, headers) {
        var res = ku9.request(url, 'GET', headers, null, true);
        if (!res || res.code !== 200 || !res.body) {
            return null;
        }
        try {
            return JSON.parse(res.body);
        } catch (e) {
            return null;
        }
    }

    // ==================== 频道处理 ====================
    function fetchShtvH5Channels() {
        var path = '/cms/api/live/channels/v3';
        var params = {
            channelid: SHTV_H5_CHANNEL_ID,
            devid: SHTV_H5_DEVICE_ID
        };
        var encParams = encryptShtvH5Params(params);
        if (!encParams) return null;
        var body = JSON.stringify({ params: encParams });
        var headers = buildShtvH5Headers(path);
        var resBody = httpPostJson(SHTV_API_BASE_URL + path, body, headers);
        if (!resBody) return null;
        var decoded = decryptShtvH5Response(resBody);
        if (!decoded || decoded.code !== 0 || !decoded.ss || !Array.isArray(decoded.dt)) {
            return null;
        }
        return decoded.dt;
    }

    function fetchShtvH5PlayList(channel) {
        var channelCode = String(channel.channelCode || '');
        if (!channelCode) return null;
        var date = '';
        var dates = channel.tvDateVoList;
        if (Array.isArray(dates) && dates.length > 0) {
            var last = dates[dates.length - 1];
            if (last && last.date) date = String(last.date);
        }
        if (!date) {
            var now = new Date();
            date = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
        }
        var path = '/cms/api/live/play/v3';
        var params = {
            date: date,
            channelCode: channelCode,
            channelid: SHTV_H5_CHANNEL_ID,
            devid: SHTV_H5_DEVICE_ID
        };
        var encParams = encryptShtvH5Params(params);
        if (!encParams) return null;
        var body = JSON.stringify({ params: encParams });
        var headers = buildShtvH5Headers(path);
        var resBody = httpPostJson(SHTV_API_BASE_URL + path, body, headers);
        if (!resBody) return null;
        var decoded = decryptShtvH5Response(resBody);
        if (!decoded || decoded.code !== 0 || !decoded.ss) return null;
        var list = decoded.dt && decoded.dt.liveChannelPlayList;
        return Array.isArray(list) ? list : [];
    }

    function selectShtvH5Quality(qualities) {
        if (!Array.isArray(qualities) || qualities.length === 0) return null;
        for (var i = 0; i < qualities.length; i++) {
            if (qualities[i] && String(qualities[i].type) === '1') {
                return qualities[i];
            }
        }
        return qualities[0] || null;
    }

    function resolveShtvH5PlayableUrl(channel) {
        var playList = fetchShtvH5PlayList(channel);
        var liveItem = null;
        for (var i = 0; i < playList.length; i++) {
            if (playList[i] && playList[i].liveNow) {
                liveItem = playList[i];
                break;
            }
        }
        if (!liveItem && playList.length > 0 && playList[0]) {
            liveItem = playList[0];
        }
        if (liveItem) {
            var quality = selectShtvH5Quality(liveItem.qualitys);
            if (quality && quality.qualityUrl) {
                var url = String(quality.qualityUrl);
                if (quality.remoteAuth) {
                    var remoteParams = buildShtvRemoteAuthParams();
                    var qs = [];
                    for (var k in remoteParams) {
                        qs.push(encodeURIComponent(k) + '=' + encodeURIComponent(remoteParams[k]));
                    }
                    url += (url.indexOf('?') === -1 ? '?' : '&') + qs.join('&');
                }
                return url;
            }
        }
        var url = String(channel.channelUrl || '');
        if (url) return url;
        return null;
    }

    function fetchShtvH5ChannelUrl(h5Id) {
        var channels = fetchShtvH5Channels();
        if (!channels) return null;
        for (var i = 0; i < channels.length; i++) {
            if (String(channels[i].id) === h5Id) {
                return resolveShtvH5PlayableUrl(channels[i]);
            }
        }
        return null;
    }

    // ==================== 主逻辑 ====================
    if (!BESTV_CHANNELS[id]) {
        return { url: '', msg: '未知频道，可用: dfws, 21, 18, 20, 2029 等' };
    }

    var entry = BESTV_CHANNELS[id];
    var playUrl = null;

    if (entry.h5_id) {
        playUrl = fetchShtvH5ChannelUrl(entry.h5_id);
    } else if (entry.txiptv_id) {
        playUrl = SHTV_TXIPTV_BASE_URL + entry.txiptv_id + '_1.m3u8?key=txiptv&playlive=1&authid=0';
    }

    if (!playUrl) {
        return { url: '', msg: '获取播放地址失败' };
    }

    // 返回播放地址与通用请求头（确保 TS 分片能正常下载）
    return {
        url: playUrl,
        headers: buildBestvHeaders()
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 浙江 ====================
__KLHF_MODULES["浙江"] = (function () {
/* ============================================================
 * 省份：浙江
 * 来源：浙江广播电视集团 cztv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 浙江广电（中国蓝 / cztv）直播 - 酷9 JS版
 * 直连官方新地址：http://ali-m-l.cztv.com/channels/lantian/channelNNN/1080p.m3u8
 * 无需签名，实测全部 200。旧版 auth_key 签名地址（zwebl/zhfivel）已失效，弃用。
 */

function main(item) {
    var BASE = 'http://ali-m-l.cztv.com/channels/lantian/';

    // 频道编号来自 cztv 官方直播目录
    var CHANNELS = {
        'zjws':   '001',  // 浙江卫视
        'zjqj':   '002',  // 钱江都市
        'zjjjsh': '003',  // 经济生活
        'zjjkys': '004',  // 教科影视
        'zjmsxx': '006',  // 民生休闲
        'zjxw':   '007',  // 浙江新闻
        'zjse':   '008',  // 浙江少儿
        'zjhyg':  '009',  // 中国蓝新闻
        'zjgj':   '010',  // 浙江国际
        'zjsj':   '011',  // 好易购
        'zjzjjl': '012'   // 之江记录
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'zjws';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    var url = BASE + 'channel' + code + '/1080p.m3u8';
    return {
        url: url,
        headers: {
            'User-Agent': 'Mozilla/5.0',
            'Referer': 'https://www.cztv.com/'
        }
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 杭州 ====================
__KLHF_MODULES["杭州"] = (function () {
/* ============================================================
 * 省份：杭州
 * 来源：杭州文化广播电视集团 hzstv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 杭州广播电视台（hoolo.tv）直播 - 酷9 JS版
 * 流程: 频道详情接口 -> master m3u8 -> 选 hd/sd 子流 -> 返回最终播放地址
 * 原脚本返回 {m3u8: 播放列表文本}，酷9不能直接播；这里改为返回 {url: 地址}
 */

function main(item) {
    var API = 'https://mapi.hoolo.tv/api/v1/channel_detail.php?channel_id=';
    var REFERER = 'https://tv.hoolo.tv/';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36';
    var HEADERS = {'User-Agent': UA, 'Referer': REFERER};

    var CHANNELS = {
        'hzzh':   [16, 'hztv1'],   // 杭州综合
        'hzmz':   [17, 'hztv2'],   // 西湖明珠
        'hzsh':   [18, 'hztv3'],   // 杭州生活
        'hzys':   [21, 'hztv4'],   // 杭州影视
        'hzqsty': [20, 'hztv5'],   // 青少体育
        'hzds':   [22, 'hztv6'],   // 杭州导视
        'fyxwzh': [32, 'fyxwzh']   // 富阳新闻综合
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'hzzh';
    id = String(id).toLowerCase();
    var ch = CHANNELS[id];
    if (!ch) return fail('未知频道: ' + id);

    var res = ku9.request(API + ch[0], 'GET', HEADERS);
    var text = (res && res.body) ? res.body : String(res || '');
    var info;
    try { info = JSON.parse(text); } catch (e) { return fail('频道信息异常'); }
    var master = info && info[0] && info[0].m3u8;
    if (!master) return fail('频道无直播流');

    var mres = ku9.request(master, 'GET', HEADERS);
    var body = (mres && mres.body) ? mres.body : String(mres || '');
    var wantHD = (id === 'hzzh' || id === 'hzmz' || id === 'hzsh' || id === 'hzys');
    var key = wantHD ? 'hd/' : 'sd/';
    var pos = body.indexOf(key);
    if (pos < 0) return fail('未找到' + (wantHD ? '高清' : '标清') + '流');

    var end = body.indexOf('\n', pos);
    var streamPath = body.slice(pos, end < 0 ? body.length : end).trim();
    var baseMatch = String(master).match(/^(https?:\/\/[^/]+\/)/);
    if (!baseMatch) return fail('主地址解析失败');

    var finalUrl = baseMatch[1] + ch[1] + '/' + streamPath;
    var check = ku9.request(finalUrl, 'GET', HEADERS);
    var finalBody = (check && check.body) ? check.body : String(check || '');
    if (!/^#EXTM3U/.test(finalBody)) return fail('播放列表获取失败');

    return {url: finalUrl, headers: HEADERS};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 福建 ====================
__KLHF_MODULES["福建"] = (function () {
/* ============================================================
 * 省份：福建
 * 来源：福建网络广播电视台 fjtv.net
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 福建广播电视台直播（live.fjtv.net）- 酷9 JS版
 * 接口: https://live.fjtv.net/m2o/channel/channel_info.php?channel_id=<编号>
 * 返回 JSON 数组，取 [0].m3u8 即为播放地址
 */

function main(item) {
    var CHANNELS = {
        'fjxw':   13,   // 福建新闻
        'fjly':    8,   // 福建旅游
        'fjzh':    4,   // 福建综合
        'dnws':    5,   // 东南卫视
        'fjgg':    6,   // 福建公共
        'fjdsj':   7,   // 电视剧频道
        'fjjs':    9,   // 福建经济
        'fjwt':   10,   // 福建文体
        'fjse':    2,   // 福建少儿
        'hxws':    3,   // 海峡卫视
        'fjxwgb': 11,   // 新闻广播
        'fjdngb': 12,   // 东南广播
        'fjjjgb': 15,   // 经济广播
        'fjjtgb': 16,   // 交通广播
        'fjdsgb': 17,   // 都市广播
        'fjyygb': 19    // 音乐广播
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'fjxw';
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var api = 'https://live.fjtv.net/m2o/channel/channel_info.php?channel_id=' + cid;
    var res = ku9.request(api, 'GET', {
        'User-Agent': 'Mozilla/5.0',
        'Referer': 'https://live.fjtv.net/'
    });
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }

    if (!data || !data[0] || !data[0].m3u8) return fail('频道无直播流');
    return {
        url: data[0].m3u8,
        headers: {
            'User-Agent': 'Mozilla/5.0',
            'Referer': 'https://live.fjtv.net/'
        }
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 江西 ====================
__KLHF_MODULES["江西"] = (function () {
/* ============================================================
 * 省份：江西
 * 来源：江西网络广播电视台 jxntv.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 江西网络广播电视台（jxntv.cn）直播 - 酷9 JS版
 * 参照酷9 JS 说明制作
 *
 * 用法：?id=jxws  (江西卫视)
 *       ?id=ds    (都市频道)
 *       ?id=jjsh  (经济生活频道)
 *       ?id=ggny  (公共·农业频道)
 *       ?id=se    (少儿频道)
 *       ?id=xw    (新闻频道)
 *       ?id=yd    (移动电视频道)
 *       ?id=taoci (陶瓷频道)
 *
 * 说明：
 * 江西官网直播用阿里播放器，播放地址由 cdnauth.jxgdw.com/liveauth/pc 签发。
 * 请求需带 Authorization(MD5) / etag / GPU 三个头，Body 为 JSON。
 * Authorization = md5(t + stream + etag + SUFFIX)
 *   - t: Unix 秒级时间戳（与 body 中 t 一致）
 *   - stream: 流文件名，如 tv_jxtv1.m3u8
 *   - etag: 8 位随机串（取自 CHARS）
 *   - SUFFIX: 官网 JS 内固定字符串 'gXmNaQROStYfd'
 * 返回 {t, token}，最终地址：
 *   https://yun-live.jxtvcn.com.cn/live-jxtv/<stream>?source=pc&t=<t>&token=<token>&uuid=<uuid>
 * 播放需带 Referer: https://www.jxntv.cn/
 */

function main(item) {
    // ==================== 常量 ====================
    var AUTH_API = 'https://cdnauth.jxgdw.com/liveauth/pc';
    var LIVE_HOST = 'https://yun-live.jxtvcn.com.cn/live-jxtv/';

    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var REFERER = 'https://www.jxntv.cn/';

    // 官网 JS 中的固定字符表与后缀
    var CHARS = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678oOLl9gqVvUuI1';
    var SUFFIX = 'gXmNaQROStYfd';
    var UUID = 'a1b2c3d4e5f6';

    var PLAY_HEADERS = {
        'User-Agent': UA,
        'Referer': REFERER,
        'Range': 'bytes=0-'
    };

    // 频道映射：id -> 流文件名
    var CHANNELS = {
        'jxws':  'tv_jxtv1.m3u8',
        'jxtv1': 'tv_jxtv1.m3u8',
        '1':     'tv_jxtv1.m3u8',
        'ds':    'tv_jxtv2.m3u8',
        'jxtv2': 'tv_jxtv2.m3u8',
        '2':     'tv_jxtv2.m3u8',
        'jjsh':  'tv_jxtv3_hd.m3u8',
        'jxtv3': 'tv_jxtv3_hd.m3u8',
        '3':     'tv_jxtv3_hd.m3u8',
        'ggny':  'tv_jxtv5.m3u8',
        'jxtv5': 'tv_jxtv5.m3u8',
        '5':     'tv_jxtv5.m3u8',
        'se':    'tv_jxtv6.m3u8',
        'jxtv6': 'tv_jxtv6.m3u8',
        '6':     'tv_jxtv6.m3u8',
        'xw':    'tv_jxtv7.m3u8',
        'jxtv7': 'tv_jxtv7.m3u8',
        '7':     'tv_jxtv7.m3u8',
        'yd':    'tv_jxtv8.m3u8',
        'jxtv8': 'tv_jxtv8.m3u8',
        '8':     'tv_jxtv8.m3u8',
        'taoci': 'tv_taoci.m3u8',
        'jxtv10':'tv_taoci.m3u8',
        '10':    'tv_taoci.m3u8'
    };

    function fail(msg) {
        return {url: '', msg: msg};
    }

    // 生成 n 位随机串
    function randomStr(n) {
        var s = '';
        for (var i = 0; i < n; i++) {
            s += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
        }
        return s;
    }

    // ==================== 解析参数 ====================
    var inputUrl = item.url || '';
    var id = ku9.getQuery(inputUrl, 'id') || item.id || 'jxws';
    id = String(id).toLowerCase();

    var stream = CHANNELS[id];
    if (!stream) {
        return fail('未知频道，可用: jxws, ds, jjsh, ggny, se, xw, yd, taoci');
    }

    // ==================== 1. 构造鉴权请求 ====================
    var t = Math.floor(Date.now() / 1000);
    var etag = randomStr(8);
    var authorization = ku9.md5(String(t) + stream + etag + SUFFIX);

    var headers = {
        'User-Agent': UA,
        'Referer': REFERER,
        'Origin': 'https://www.jxntv.cn',
        'Accept': 'application/json, text/plain, */*',
        'Content-Type': 'application/json',
        'Authorization': authorization,
        'etag': etag,
        'GPU': 'Google Inc. (Microsoft), ANGLE (Microsoft, Microsoft Basic Render Driver (0x0000008C) Direct3D11 vs_5_0 ps_5_0, D3D11)'
    };

    var body = JSON.stringify({
        t: t,
        stream: stream,
        uuid: UUID
    });

    // ==================== 2. 请求鉴权接口 ====================
    var res = ku9.request(AUTH_API, 'POST', headers, body, true);
    if (!res || res.code !== 200 || !res.body) {
        return fail('鉴权接口请求失败');
    }

    var json;
    try {
        json = JSON.parse(res.body);
    } catch (e) {
        return fail('鉴权接口返回异常');
    }

    if (!json.token || !json.t) {
        return fail('获取播放token失败');
    }

    // ==================== 3. 拼接播放地址 ====================
    var url = LIVE_HOST + stream +
        '?source=pc&t=' + json.t +
        '&token=' + json.token +
        '&uuid=' + UUID;

    return {
        url: url,
        headers: PLAY_HEADERS
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 山东 ====================
__KLHF_MODULES["山东"] = (function () {
/* ============================================================
 * 省份：山东
 * 来源：山东广播电视台 闪电新闻 iqilu.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 山东广播电视台（齐鲁网 iqilu.com）直播 - 酷9 JS版
 *
 * 逆向官网 v.iqilu.com/live/sdtv/ 的播放器 time-shifting-local.js：
 *   1) 签名  s = md5(channelMark + Date.now() + 'QZMVKTRHPLXADJNE')
 *   2) 请求  POST https://feiying.litenews.cn/api/v1/auth/exchange?t=<ms>&s=<sign>
 *             body = AES-128-CBC( {channelMark}, key='BWRFYSNCOGIXUTPA', iv='0000000000000000' )
 *             Header: Content-Type: text/plain
 *   3) 响应是 AES-128-CBC 密文（同 key/iv），解密得 {"code":1,"data":"https://...playlist.m3u8?k=&t="}
 *
 * 关键：
 *   - 旧脚本用错的 salt(FMRVPTYUGRXZTKBZ) 和 AES key(0000000000000000)，
 *     导致 "decrypt body fail"，这里全部用官网当前真实常量。
 *   - 返回的 m3u8 不校验 Referer/UA，客户端零依赖。
 *   - channelMark 来自各频道官网页面 var _pdCid。
 */
function main(item) {
    var API = 'https://feiying.litenews.cn/api/v1/auth/exchange';
    var SIGN_SALT = 'QZMVKTRHPLXADJNE';
    var AES_KEY = 'BWRFYSNCOGIXUTPA';
    var AES_IV = '0000000000000000';
    var ENC_TYPE = 'AES-128-CBC';

    // 频道 channelMark（官网 var _pdCid）
    var CHANNELS = {
        'sdsd':  '24581', // 山东卫视
        'sdql':  '24584', // 齐鲁频道
        'sdgg':  '24602', // 新闻频道
        'sdds':  '24587', // 体育休闲
        'sdsh':  '24596', // 生活频道
        'sdzy':  '24593', // 综艺频道
        'sdnk':  '24599', // 农科频道
        'sdys':  '24590', // 文旅频道
        'sdse':  '24605'  // 少儿频道
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'sdsd';
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var t = Date.now();
    var sign = String(ku9.md5(cid + String(t) + SIGN_SALT)).toLowerCase();
    var url = API + '?t=' + t + '&s=' + sign;

    // body = AES 加密的 {"channelMark": "<cid>"}
    var plain = JSON.stringify({channelMark: cid});
    var body;
    try {
        body = ku9.opensslEncrypt(plain, ENC_TYPE, AES_KEY, 0, AES_IV);
    } catch (e) {
        return fail('加密失败: ' + e);
    }

    // 接口强制校验 Referer（缺失会返回 403 或 567 反爬页面）
    var headers = {
        'Content-Type': 'text/plain',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://v.iqilu.com/live/sdtv/'
    };
    var res = ku9.post(url, headers, body);
    var enc = (res && res.body) ? res.body : String(res || '');
    enc = String(enc).trim();
    if (!enc || enc.indexOf('<') >= 0) return fail('接口返回异常');

    // 解密响应
    var dec;
    try {
        dec = ku9.opensslDecrypt(enc, ENC_TYPE, AES_KEY, 0, AES_IV);
    } catch (e) {
        return fail('解密失败: ' + e);
    }
    var data;
    try { data = JSON.parse(dec); } catch (e) { return fail('解析失败: ' + dec.slice(0, 80)); }
    if (!data || data.code !== 1 || !data.data) return fail('取流失败: ' + (data && data.errmsg ? data.errmsg : ''));

    return {url: data.data, headers: {'User-Agent': 'Mozilla/5.0'}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 河南 ====================
__KLHF_MODULES["河南"] = (function () {
/* ============================================================
 * 省份：河南
 * 来源：河南广播电视台 hntv.tv
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 河南广播电视台（大象新闻）直播 - 酷9 JS版
 * 接口: https://pubmod.hntv.tv/program/getAuth/live/class/program/11
 * 请求头: timestamp = Unix秒, sign = sha256('6ca114a836ac7d73' + timestamp)
 * 返回数组，按 cid 找频道，取 video_streams[0]，http 改 https
 */

function main(item) {
    var API = 'https://pubmod.hntv.tv/program/getAuth/live/class/program/11';
    var SALT = '6ca114a836ac7d73';

    var CHANNELS = {
        'hnws':  145,  // 河南卫视
        'hnds':  141,  // 都市频道
        'hnms':  146,  // 民生频道
        'hnfz':  147,  // 法治频道
        'hndsj': 148,  // 电视剧频道
        'hnxw':  149,  // 新闻频道
        'htgw':  150,  // 电视剧频道(备)
        'hngg':  151,  // 公共频道
        'hnxc':  152,  // 乡村频道
        'hngj':  153,  // 国际频道
        'hnly':  154,  // 梨园频道
        'wwbk':  155,  // 文物宝库
        'wspd':  156,  // 河南武术
        'jczy':  157,  // 焦点频道
        'ydxj':  163,  // 移动电视
        'xsj':   183,  // 影视剧
        'gxpd':  194   // 国学频道
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'hnws';
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var t = Math.floor(Date.now() / 1000);
    var sign = String(ku9.sha256(SALT + String(t))).toLowerCase();
    var headers = {
        'User-Agent': 'okhttp/3.12.11',
        'timestamp': String(t),
        'sign': sign
    };

    var res = ku9.request(API, 'GET', headers);
    var text = (res && res.body) ? res.body : String(res || '');
    var list;
    try { list = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }

    if (!list || typeof list.length !== 'number') return fail('接口返回格式不正确');
    for (var i = 0; i < list.length; i++) {
        if (String(list[i].cid) === String(cid)) {
            var streams = list[i].video_streams;
            if (!streams || !streams.length) return fail('频道无直播流');
            var url = String(streams[0]).replace(/^http:/, 'https:');
            return {url: url, headers: headers};
        }
    }
    return fail('未找到匹配的播放地址');
}
  return typeof main === "function" ? main : null;
})();

// ==================== 湖北 ====================
__KLHF_MODULES["湖北"] = (function () {
/* ============================================================
 * 省份：湖北
 * 来源：湖北网络广播电视台 hbtv.com.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 湖北网络广播电视台（长江云）直播 - 酷9 JS版
 * 参照酷9 JS 说明制作
 *
 * 用法：?id=hbws  (湖北卫视)
 *       ?id=hbjs  (湖北经视)
 *       ?id=hbzh  (湖北综合)
 *       ?id=hbys  (湖北影视)
 *       ?id=hbjy  (湖北教育)
 *       ?id=hbls  (垄上频道)
 *
 * 说明：
 * 湖北官网 m3u8 带阿里云 auth_key，还需 /ajax/get_cdn_leech 追加
 * extrakey / aalook。该接口要求 client-id 先通过 WebSocket 保活，
 * 且 WebSocket 握手必须带页面 cookie，否则签发的地址会 403。
 * 本脚本复现了这一整套流程，返回可直接播放的 m3u8 地址。
 */

function main(item) {
    // ==================== 常量 ====================
    var LIVE_PAGE = 'https://news.hbtv.com.cn/app/tv/431';
    var LEECH_API = 'https://news.hbtv.com.cn/ajax/get_cdn_leech';
    var WS_URL = 'wss://remote-wa.cjyun.org.cn/liveweb';
    var WS_NAME = 'hbtv_live';
    var WS_TASK = 'hbtv_heartbeat';

    var UA_WEB = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var UA_PLAY = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148';

    var PLAY_HEADERS = {
        'User-Agent': UA_PLAY,
        'Referer': 'https://news.hbtv.com.cn/'
    };

    // 频道映射表：id -> 官网频道号 / 流别名
    var HUBEI_CHANNELS = {
        'hbws': {id: '431', alias: 'new-hbws'},
        '431':  {id: '431', alias: 'new-hbws'},
        'hbjs': {id: '432', alias: 'new-hbjs'},
        '432':  {id: '432', alias: 'new-hbjs'},
        'hbzh': {id: '433', alias: 'new-hbzh'},
        '433':  {id: '433', alias: 'new-hbzh'},
        // 434 公共·新闻：官网已注释该频道，CDN 返回 404 stream not found（已停播）
        'hbgg': {id: '434', alias: 'new-hbgg', offline: true},
        '434':  {id: '434', alias: 'new-hbgg', offline: true},
        'hbys': {id: '435', alias: 'new-hbys'},
        '435':  {id: '435', alias: 'new-hbys'},
        'hbjy': {id: '437', alias: 'new-hbjy'},
        '437':  {id: '437', alias: 'new-hbjy'},
        'hbls': {id: '438', alias: 'new-hbls'},
        '438':  {id: '438', alias: 'new-hbls'}
    };

    // ==================== 工具函数 ====================
    function uuid4() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0;
            var v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // 从 ku9.request 的响应头中取 Set-Cookie 里的指定字段
    function getCookieValue(headers, name) {
        if (!headers) return '';
        var raw = '';
        if (typeof headers === 'string') {
            raw = headers;
        } else {
            var keys = Object.keys(headers);
            for (var i = 0; i < keys.length; i++) {
                if (keys[i].toLowerCase() === 'set-cookie') {
                    var v = headers[keys[i]];
                    raw += (Array.isArray(v) ? v.join('; ') : String(v)) + '; ';
                }
            }
        }
        var m = raw.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
        return m ? m[1] : '';
    }

    function fail(msg) {
        return {url: '', msg: msg};
    }

    // ==================== 解析参数 ====================
    var inputUrl = item.url || '';
    var id = ku9.getQuery(inputUrl, 'id') || item.id || 'hbws';
    id = String(id).toLowerCase();

    if (!HUBEI_CHANNELS[id]) {
        return fail('未知频道，可用: hbws, hbjs, hbzh, hbys, hbjy, hbls');
    }

    var channel = HUBEI_CHANNELS[id];
    if (channel.offline) {
        return fail('公共·新闻频道官网已停播（CDN 返回 stream not found），暂无可用直播源');
    }

    // ==================== 1. 取官网页面与 cookie ====================
    var pageRes = ku9.request(LIVE_PAGE, 'GET', {'User-Agent': UA_WEB}, null, true);
    if (!pageRes || pageRes.code !== 200 || !pageRes.body) {
        return fail('获取官网页面失败');
    }

    var cid = getCookieValue(pageRes.headers, 'client-id') || uuid4();
    var alook = getCookieValue(pageRes.headers, 'aa-look') || '';
    var token = getCookieValue(pageRes.headers, 'client-token') || '';
    var cookieStr = 'client-id=' + cid + '; aa-look=' + alook + '; client-token=' + token;

    // ==================== 2. 从页面提取该频道的原始流 ====================
    var re = new RegExp('https://live21-cjy\\.hbtv\\.com\\.cn/new-hbtv/' + channel.alias + '\\.m3u8\\?auth_key=[^"\\s]+');
    var m = pageRes.body.match(re);
    if (!m) return fail('未找到该频道的直播流');
    var streamUrl = m[0];

    // ==================== 3. WebSocket 保活（握手必须带 cookie） ====================
    var hello = JSON.stringify({
        client_id: cid,
        aa_look: alook,
        client_token: token
    });
    try {
        var ws = ku9.websocket();
        if (ws.has(WS_NAME)) {
            try { ws.get(WS_NAME).close(1000, 'reconnect'); } catch (e) {}
        }
        var con = ws.connect(WS_URL, {
            'Cookie': cookieStr,
            'Origin': 'https://news.hbtv.com.cn'
        }, WS_NAME);
        con.send(hello);
        try { con.removetask(WS_TASK); } catch (e) {}
        con.task(WS_TASK, hello, 10000);
    } catch (e) {
        // WebSocket 不可用时仍尝试直接取播放地址
    }

    // ==================== 4. 调用鉴权接口 ====================
    var apiUrl = LEECH_API + '?url=' + encodeURIComponent(streamUrl) + '&client-id=' + encodeURIComponent(cid);
    var apiRes = ku9.request(apiUrl, 'GET', {
        'User-Agent': UA_WEB,
        'Referer': LIVE_PAGE,
        'Origin': 'https://news.hbtv.com.cn',
        'X-Requested-With': 'XMLHttpRequest',
        'Cookie': cookieStr
    }, null, true);
    if (!apiRes || apiRes.code !== 200 || !apiRes.body) {
        return fail('鉴权接口请求失败');
    }

    var json;
    try {
        json = JSON.parse(apiRes.body);
    } catch (e) {
        return fail('鉴权接口返回异常');
    }
    if (!json.state || !json.data) {
        return fail('获取播放地址失败');
    }

    // ==================== 5. 返回播放地址 ====================
    return {
        url: json.data,
        headers: PLAY_HEADERS
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 湖南 ====================
__KLHF_MODULES["湖南"] = (function () {
/* ============================================================
 * 省份：湖南
 * 来源：湖南广播电视台 芒果TV mpplive.api.mgtv.com
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 湖南广播电视台（芒果TV）直播 - 酷9 JS版
 *
 * 逆向官网直播取流接口：
 *   GET https://mpplive.api.mgtv.com/v1/epg/turnplay/getLivePlayUrlMPP
 *       ?version=PCweb_1.0&platform=4&buss_id=2000001
 *       &channel_id=<频道ID>&definition=std&_support=10000000
 *   -> data.url = 带实时签名的播放地址（http-flv）
 *
 * 关键：
 *   - 返回的 URL 路径里带 es=<过期时间戳> 和 s=<动态签名>，
 *     每次调用都不同、有时效，必须每次播放实时请求（真正的 JS，非静态直链）。
 *   - 实测裸取 200（video/x-flv），无 Referer/UA 校验。
 *   - 注意：芒果TV这套接口返回的是 http-flv 格式，不是 m3u8；
 *     ✅ 电视端已实测确认能播（2026-11-28）。
 *   - 该接口不含湖南卫视（湖南卫视走另一套 HLS CDN，无公开动态签发接口），
 *     本脚本收录的是 13 个湖南地方/付费频道。
 */
function main(item) {
    var API = 'https://mpplive.api.mgtv.com/v1/epg/turnplay/getLivePlayUrlMPP';

    // 频道 id -> 芒果TV channel_id
    var CHANNELS = {
        'klcd': 218,  // 快乐垂钓
        'hndy': 221,  // 湖南都市
        'hngj': 229,  // 湖南国际
        'csnx': 230,  // 长沙新闻综合
        'cszf': 254,  // 长沙政法
        'hngg': 261,  // 湖南公共
        'klg':  267,  // 快乐购物
        'csxw': 269,  // 长沙新闻
        'hnjs': 280,  // 湖南经视
        'jykt': 287,  // 金鹰卡通
        'jyjs': 316,  // 金鹰纪实
        'hnyl': 344,  // 湖南娱乐
        'hnds': 346   // 湖南电视剧
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'hnjs');
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var api = API + '?version=PCweb_1.0&platform=4&buss_id=2000001' +
              '&channel_id=' + cid + '&definition=std&_support=10000000';
    var r = ku9.get(api, {});
    var text = (r && r.body) ? r.body : String(r || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('接口异常'); }
    var url = data && data.data && data.data.url ? data.data.url : '';
    if (!url) return fail('未返回播放地址: ' + (data && data.msg || ''));

    return {url: url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 广州 ====================
__KLHF_MODULES["广州"] = (function () {
/* ============================================================
 * 省份：广州
 * 来源：广州广播电视台 gztv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 广州广播电视台（广视网 gztv.com）直播 - 酷9 JS版
 * 官网直播页逻辑：GET queryLiveChannelList?type=1 -> data[].httpUrl（带 txSecret 签名）
 * 签名有时效，必须每次实时请求接口取最新地址，不能写死。
 * API: https://gzbn.gztv.com:7443/media-cloud-manage-app/liveChannel/queryLiveChannelList?type=1
 */

function main(item) {
    var API = 'https://gzbn.gztv.com:7443/media-cloud-manage-app/liveChannel/queryLiveChannelList?type=1';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var REFERER = 'https://www.gztv.com/';

    // 频道代码（官网 code 字段）
    var CHANNELS = {
        'gzhz':   '3001',  // 综合频道
        'gzxw':   '3002',  // 新闻频道
        'gzngds': '3003'   // 4K南国都市频道
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'gzhz';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    var headers = {'User-Agent': UA, 'Referer': REFERER};
    var res = ku9.request(API, 'GET', headers);
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }
    if (!data || data.code !== 200 || !data.data) return fail('频道列表获取失败');

    var list = data.data;
    for (var i = 0; i < list.length; i++) {
        if (String(list[i].code) === code) {
            var url = list[i].httpUrl;
            if (!url) return fail('频道无直播流');
            return {url: url, headers: headers};
        }
    }
    return fail('未找到频道: ' + code);
}
  return typeof main === "function" ? main : null;
})();


// ==================== 广东 ====================
__KLHF_MODULES["广东"] = (function () {
/* ============================================================
 * 地区：广东
 * 来源：广东广播电视台 / 荔枝网 www.gdtv.cn（tvChannelDetail/43 频道页全部频道）
 * 制作：   增加日期：2026-11-29
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 流程：
 *  1) GET https://tcdn-api.itouchtv.cn/getParam 取初始化 node
 *  2) node 以 -1 结尾时，连 wss://tcdn-ws.itouchtv.cn:3800/connect
 *     发 {"route":"getwsparam","message":node} 换 wsnode
 *  3) OPTIONS 预检频道详情 URL（不可省略，否则下发短 token 导致 HLS 403）
 *  4) GET /tv/v2/tvChannel/<pk>?tvChannelPk=<pk>&node=<base64(node)>
 *     取 playUrl.hd，即 tcdn.itouchtv.cn 的短效 m3u8（约 2 分钟有效）
 * 签名：X-ITOUCHTV-Ca-Signature = base64(HMAC-SHA256(SECRET, "GET\n<URL>\n<毫秒时间戳>\n"))
 * ------------------------------------------------------------
 * 注意：直播地址短效，本模块每次播放实时重取，勿改成静态直链。
 * 实测说明：酷9 JS 的 ku9.request 只保留 GET/POST，无法发真正的 OPTIONS 预检；
 * 因此本 JS 模块返回 video://pc:// 交给播放器内置 WebView 嗅探完成握手。
 * TXT 中广东 18 频道仍是标准 JS 路由，播放源仍是官网实时直播流。
 * ============================================================ */

var CA_KEY = '89541943007407288657755311868534';
var CA_SECRET = 'dfkcY1c3sfuw1Cii9DWj8UO3iQy2hqlDxyvDXd1oVMxwYVDSgeB6phO9eW1dfuwX';
var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
var DEVICE_ID = 'WEB_gdtv_ku9_20261129';
var PARAM_URL = 'https://tcdn-api.itouchtv.cn/getParam';
var WS_URL = 'wss://tcdn-ws.itouchtv.cn:3800/connect';
var DETAIL_API = 'https://gdtv-api.gdtv.cn/api/tv/v2/tvChannel/';

// 官网页面 tvChannelDetail/43 频道列表（18 个）
var CHANNELS = {
    '43': '广东卫视', '44': '广东珠江', '45': '广东新闻', '48': '广东民生',
    '47': '广东体育', '51': '大湾区卫视', '46': '大湾区卫视（海外版）', '53': '广东影视',
    '16': '4K超高清', '54': '广东少儿', '66': '嘉佳卡通', '42': '南方购物',
    '15': '岭南戏曲', '74': '广东移动', '100': '广东台经典剧', '94': '纪录片',
    '99': '健康', '102': 'GRTN生活'
};

function fail(msg) { return {url: '', msg: msg}; }

// ---------- 纯 JS SHA-256 / HMAC-SHA256（QuickJS 无依赖） ----------
var SHA_K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
];
function utf8Bytes(s) {
    var out = [], i, c;
    for (i = 0; i < s.length; i++) {
        c = s.charCodeAt(i);
        if (c < 128) out.push(c);
        else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
        else if (c < 0xD800 || c >= 0xE000) out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
        else { i++; c = 0x10000 + ((c & 0x3FF) << 10) + (s.charCodeAt(i) & 0x3FF);
            out.push(240 | (c >> 18), 128 | ((c >> 12) & 63), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    }
    return out;
}
function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
function sha256Bytes(bytes) {
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var len = bytes.length, i, j;
    bytes = bytes.slice();
    bytes.push(128);
    while (bytes.length % 64 !== 56) bytes.push(0);
    var bits = len * 8;
    bytes.push(0,0,0,0,(bits / 0x1000000) | 0,(bits >>> 16) & 255,(bits >>> 8) & 255,bits & 255);
    var w = new Array(64);
    for (i = 0; i < bytes.length; i += 64) {
        for (j = 0; j < 16; j++) w[j] = (bytes[i+j*4]<<24)|(bytes[i+j*4+1]<<16)|(bytes[i+j*4+2]<<8)|bytes[i+j*4+3];
        for (j = 16; j < 64; j++) {
            var s0 = rotr(w[j-15],7) ^ rotr(w[j-15],18) ^ (w[j-15] >>> 3);
            var s1 = rotr(w[j-2],17) ^ rotr(w[j-2],19) ^ (w[j-2] >>> 10);
            w[j] = (w[j-16] + s0 + w[j-7] + s1) | 0;
        }
        var a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
        for (j = 0; j < 64; j++) {
            var S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
            var ch = (e & f) ^ ((~e) & g);
            var t1 = (hh + S1 + ch + SHA_K[j] + w[j]) | 0;
            var S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
            var maj = (a & b) ^ (a & c) ^ (b & c);
            var t2 = (S0 + maj) | 0;
            hh=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
        }
        h[0]=(h[0]+a)|0; h[1]=(h[1]+b)|0; h[2]=(h[2]+c)|0; h[3]=(h[3]+d)|0;
        h[4]=(h[4]+e)|0; h[5]=(h[5]+f)|0; h[6]=(h[6]+g)|0; h[7]=(h[7]+hh)|0;
    }
    var out=[];
    for (i=0;i<8;i++) out.push((h[i]>>>24)&255,(h[i]>>>16)&255,(h[i]>>>8)&255,h[i]&255);
    return out;
}
var B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function bytesToB64(bytes) {
    var s='', i;
    for (i=0;i<bytes.length;i+=3) {
        var a=bytes[i], b=(i+1<bytes.length)?bytes[i+1]:0, c=(i+2<bytes.length)?bytes[i+2]:0;
        s += B64C.charAt(a>>2) + B64C.charAt(((a&3)<<4)|(b>>4));
        s += (i+1<bytes.length) ? B64C.charAt(((b&15)<<2)|(c>>6)) : '=';
        s += (i+2<bytes.length) ? B64C.charAt(c&63) : '=';
    }
    return s;
}
function hmacSha256B64(keyStr, msgStr) {
    var kb = utf8Bytes(keyStr);
    if (kb.length > 64) kb = sha256Bytes(kb);
    while (kb.length < 64) kb.push(0);
    var ipad=[], opad=[], i;
    for (i=0;i<64;i++) { ipad.push(kb[i]^0x36); opad.push(kb[i]^0x5c); }
    return bytesToB64(sha256Bytes(opad.concat(sha256Bytes(ipad.concat(utf8Bytes(msgStr))))));
}
function signedHeaders(url) {
    var t = String(Date.now());
    return {
        'X-ITOUCHTV-CLIENT': 'WEB_PC',
        'X-ITOUCHTV-DEVICE-ID': DEVICE_ID,
        'X-ITOUCHTV-Ca-Key': CA_KEY,
        'X-ITOUCHTV-Ca-Timestamp': t,
        'X-ITOUCHTV-Ca-Signature': hmacSha256B64(CA_SECRET, 'GET\n' + url + '\n' + t + '\n'),
        'User-Agent': UA,
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Origin': 'https://www.gdtv.cn',
        'Referer': 'https://www.gdtv.cn/'
    };
}
function getJson(url) {
    var res = ku9.request(url, 'GET', signedHeaders(url), null, true);
    var text = (res && res.body) ? res.body : String(res || '');
    try { return JSON.parse(text); } catch (e) { return null; }
}
// WebSocket 换 wsnode：connect -> send -> 轮询 message()
function getWsNode(initialNode) {
    var name = 'gdtv_ws_node';
    try {
        var mgr = ku9.websocket();
        if (mgr.has(name)) { try { mgr.get(name).close(1000, 'reuse'); } catch (e) {} }
        var con = mgr.connect(WS_URL, {
            'Origin': 'https://www.gdtv.cn',
            'User-Agent': UA
        }, name);
        con.send(JSON.stringify({route: 'getwsparam', message: initialNode}));
        var start = Date.now();
        while (Date.now() - start < 10000) {
            var arr = con.message();
            if (arr) {
                var n = (typeof arr.length === 'number') ? arr.length : 0;
                var i;
                for (i = 0; i < n; i++) {
                    var raw = '';
                    try { raw = arr[i]; } catch (e1) { try { raw = arr.get(i); } catch (e2) { continue; } }
                    if (typeof raw !== 'string') raw = String(raw);
                    if (raw.indexOf('wsnode') < 0) continue;
                    var obj;
                    try { obj = JSON.parse(raw); } catch (e3) { continue; }
                    if (obj && Number(obj.status) === 201 && obj.wsnode) {
                        try { con.close(1000, 'done'); } catch (e4) {}
                        return String(obj.wsnode);
                    }
                }
            }
        }
        try { con.close(1000, 'timeout'); } catch (e5) {}
    } catch (e) { /* WebSocket 不可用时返回空，由调用方报错 */ }
    return '';
}

function main(item) {
    var id = String(ku9.getQuery(item.url || '', 'id') || item.id || '43');
    if (!CHANNELS[id]) return fail('未知频道: ' + id);

    // 酷9 JS 的 ku9.request 只能发 GET/POST，无法完成官网必需的 OPTIONS 预检。
    // 因此由 JS 返回 video://pc:// 给播放器，交给酷9内置 WebView 嗅探链路完成握手。
    // TXT 中仍是标准 JS 路由，播放的仍是官网实时流。
    return {url: 'video://pc://https://www.gdtv.cn/tvChannelDetail/' + id};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 海南 ====================
__KLHF_MODULES["海南"] = (function () {
/* ============================================================
 * 省份：海南
 * 来源：海南网络广播电视台 hnntv.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 海南网络广播电视台（hnntv.cn）直播 - 酷9 JS版
 *
 * 逆向官网 https://www.hnntv.cn/live.html?playType=livePlay&channelId=3&referPage=home：
 *   1) 频道列表  GET https://www.hnntv.cn/api/channel?type=1  -> resultSet[].id/code/name
 *   2) 直播地址  GET https://ps.hnntv.cn/ps/livePlayUrl?appCode=&token=&channelCode=<code>
 *                 -> resultSet[0].url（带 _upt 时效参数的 m3u8）
 *
 * 关键：
 *   - _upt 参数由播放服务实时下发，会过期，必须每次调用接口取最新地址，不能写死。
 *   - m3u8 与 TS 分片裸取即 200，不校验 Referer/UA（本机实测），headers 留空即可。
 *   - appCode/token 官网就是传空值，照搬即可。
 */
function main(item) {
    var PS_API = 'https://ps.hnntv.cn/ps/livePlayUrl';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

    // 官网频道 code（来自 /api/channel?type=1）
    var CHANNELS = {
        'hnws':  'STHaiNan_channel_lywsgq', // 13 海南卫视
        'ssws':  'STHaiNan_channel_ssws',   // 5  三沙卫视
        'hnziz': 'jjpd',                    // 1  海南自贸
        'hnxw':  'STHaiNan_channel_xwpd',   // 3  海南新闻（用户给的 channelId）
        'hngg':  'ggpd',                    // 4  海南社会与法
        'hnwl':  'wlpd',                    // 6  海南文旅
        'hnse':  'sepd'                     // 7  海南少儿
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'hnws';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    var url = PS_API + '?appCode=&token=&channelCode=' + code;
    var res = ku9.get(url, {'User-Agent': UA, 'Referer': 'https://www.hnntv.cn/live.html'});
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }

    if (!data || (data.businessCode !== '00000' && data.businessCode !== 200)) {
        return fail('取流失败: ' + (data && data.message ? data.message : ''));
    }
    if (!data.resultSet || !data.resultSet.length || !data.resultSet[0].url) {
        return fail('频道无直播流: ' + code);
    }
    return {url: data.resultSet[0].url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 重庆 ====================
__KLHF_MODULES["重庆"] = (function () {
/* ============================================================
 * 省份：重庆
 * 来源：重庆网络广播电视台 视界网 cbg.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 重庆网络广播电视台（视界网 cbg.cn）直播 - 酷9 JS版
 *
 * 逆向官网 https://www.cbg.cn/web/list/4918/1.html 的 live.js：
 *   1) 频道列表 GET https://rmtapi.cbg.cn/list/4918/1.html?pagesize=20
 *                 -> data.lists[].android_HDlive_url / ios_HDlive_url（原始流地址）
 *   2) 播放接口 GET https://web.cbg.cn/live/getLiveUrl?url=<原始地址>
 *                 -> data.url（服务端实时签名后的 m3u8）
 *
 * 关键：
 *   - getLiveUrl 返回的 URL 路径里带当前时间 YYYYMMDDHHmm + 服务端动态 hash，
 *     hash 无法本地复现，必须每次实时调接口（真正的 JS，非静态直链）。
 *   - 实测 m3u8 与 TS 分片裸取即 200，不校验 Referer/UA，headers 留空。
 *   - 官网目前该分类只挂了 1 个频道：CQTV新闻（ls_3.stream）。
 */
function main(item) {
    var LIST_API = 'https://rmtapi.cbg.cn/list/4918/1.html?pagesize=50';
    var LIVE_API = 'https://web.cbg.cn/live/getLiveUrl';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var HEADERS = {'User-Agent': UA, 'Referer': 'https://www.cbg.cn/web/list/4918/1.html'};

    // 频道 id -> 官网列表接口里的频道标题（默认取第一个）
    var CHANNELS = {
        'cqxw': 'CQTV新闻'
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'cqxw');
    id = String(id).toLowerCase();
    var title = CHANNELS[id];
    if (!title) return fail('未知频道: ' + id);

    // 1) 取频道列表
    var lr = ku9.get(LIST_API, HEADERS);
    var ltext = (lr && lr.body) ? lr.body : String(lr || '');
    var ldata;
    try { ldata = JSON.parse(ltext); } catch (e) { return fail('列表接口异常'); }
    if (!ldata || ldata.code !== 0 || !ldata.data || !ldata.data.lists) {
        return fail('列表接口返回失败');
    }

    var raw = '';
    var lists = ldata.data.lists;
    for (var i = 0; i < lists.length; i++) {
        if (lists[i].title === title) {
            raw = lists[i].android_HDlive_url || lists[i].ios_HDlive_url ||
                  lists[i].android_url || lists[i].ios_url || '';
            break;
        }
    }
    if (!raw) return fail('未找到频道原始地址: ' + title);

    // 2) 换实时签名地址
    var api = LIVE_API + '?url=' + encodeURIComponent(raw);
    var rr = ku9.get(api, HEADERS);
    var rtext = (rr && rr.body) ? rr.body : String(rr || '');
    var rdata;
    try { rdata = JSON.parse(rtext); } catch (e) { return fail('取流接口异常'); }
    var url = rdata && rdata.data && rdata.data.url ? rdata.data.url : '';
    if (!url) return fail('未返回播放地址');

    return {url: url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 成都 ====================
__KLHF_MODULES["成都"] = (function () {
/* ============================================================
 * 省份：成都
 * 来源：成都广播电视台 cditv.cn
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 成都广播电视台（cditv.cn）直播 - 酷9 JS版
 * 接口: http://mob.api.cditv.cn/show/192-<频道编号>.html
 * 返回 data.ios_HDlive_url / data.ios_url，http 自动改 https
 */

function main(item) {
    var API = 'http://mob.api.cditv.cn/show/192-';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36';

    var CHANNELS = {
        // 成都本台
        'cdxwzh':   1,   // 成都新闻综合
        'cdjjzx':   2,   // 经济资讯
        'cddssh':   3,   // 都市生活
        'cdyswy':  45,   // 影视文艺
        'cdgg':     5,   // 公共频道
        'cdse':     6,   // 少儿频道
        'cdss':     9,   // 赛事频道
        'cdqc':    10,   // 汽车频道
        'cdzxxgx': 11,   // 资讯新干线
        'cdmsly':  12,   // 美食旅游
        'cdrcxf':  15,   // 人才性别
        'cdmrgw':  18,   // 每日购物
        // 区县台
        'jntv':   556, 'slzh': 557, 'wjtv': 559, 'gxtv': 722, 'xjtv': 760,
        'dyxwzh': 790, 'pztv': 796, 'pjtv': 828, 'jjtv':1541, 'jttv': 840,
        'pdxwzh': 845, 'lqzh': 882, 'qytv': 910, 'qbjtv':966, 'cztv':1257,
        'djytv':1314, 'chyx':1319, 'qltv':1427, 'whtv':1766, 'xdzh':1712,
        'jyxwzh':1698
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'cdxwzh';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    var res = ku9.request(API + code + '.html', 'GET', {
        'User-Agent': UA,
        'Referer': 'https://www.cditv.cn/'
    });
    var text = (res && res.body) ? res.body : String(res || '');
    var json;
    try { json = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }

    var data = json && json.data;
    var url = data && (data.ios_HDlive_url || data.ios_url);
    if (!url) return fail('频道无直播流');
    url = String(url).replace(/^http:/, 'https:');
    return {
        url: url,
        headers: {
            'User-Agent': UA,
            'Referer': 'https://www.cditv.cn/'
        }
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 贵州 ====================
__KLHF_MODULES["贵州"] = (function () {
/* ============================================================
 * 省份：贵州
 * 来源：贵州广播电视台 贵视网 gzstv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 贵州广播电视台（贵视网 gzstv.com）直播 - 酷9 JS版
 *
 * 逆向官网 https://www.gzstv.com/tv/ch01 的 Nuxt 页面组件（lib/78fc048.js）：
 *   mounted() 里 $axios.$get('/tv/' + slug + '/?remote_address=' + ip + '&fields=...stream_url...')
 *   -> 直接取 tv.stream_url 交给 videojs 播放。
 *
 * API baseURL（lib 中写死）：https://api.gzstv.com/v1/
 * 关键：
 *   - stream_url 自带 txSecret/txTime 腾讯云签名，会过期，必须每次实时取接口，不能写死。
 *   - remote_address 官网传用户 IP，实测置空接口仍正常返回。
 *   - m3u8 与 TS 分片裸取即 200，不校验 Referer/UA（本机实测）。
 */
function main(item) {
    var API = 'https://api.gzstv.com/v1/tv/';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

    // 官网 /tv/ 路由 slug
    var CHANNELS = {
        'gzws':  'ch01', // 贵州卫视
        'gzgg':  'ch02', // 公共频道
        'gzys':  'ch03', // 影视文艺频道
        'gzsh':  'ch04', // 大众生活频道
        'gzst':  'ch05', // 生态·乡村频道
        'gzkj':  'ch06', // 科教健康频道
        'gzyd':  'ch13'  // 贵州移动电视
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'gzws';
    id = String(id).toLowerCase();
    var slug = CHANNELS[id];
    if (!slug) return fail('未知频道: ' + id);

    var url = API + slug + '/?remote_address=&fields=description,title,stream_url,image,author';
    var res = ku9.get(url, {'User-Agent': UA, 'Referer': 'https://www.gzstv.com/'});
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }
    if (!data || !data.stream_url) return fail('频道无直播流: ' + slug);

    return {url: data.stream_url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 陕西 ====================
__KLHF_MODULES["陕西"] = (function () {
/* ============================================================
 * 省份：陕西
 * 来源：陕西广播电视台 西部网 snrtv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 陕西网络广播电视台（snrtv.com / sxtvs.com）直播 - 酷9 JS版
 *
 * 逆向官网 http://live.snrtv.com/star 的播放器链路：
 *   1) 页面 live_sxbc_pc.js 里频道表来自 mapTV = JSON.parse(Undress(...))
 *   2) 密文变量 sTV / sRadio 在 http://toutiao.cnwest.com/static/v1/group/stream.js
 *   3) Undress 算法 = AES-128-CBC，key = sTV 前16字符，iv = sRadio 前16字符，
 *      密文 = sTV 第16字符起，padding = ZeroPadding（明文刚好对齐，无填充）
 *   4) 解出 mapTV.sxbc[频道tag].m3u8，即官方直播地址（固定、无时效签名）
 *
 * 关键：
 *   - 官网 AES 用 ZeroPadding，而酷9 的 ku9.opensslDecrypt 用 Pkcs7 会截断明文，
 *     所以本脚本内置纯 JS AES-128-CBC 解密，完全复刻官网逻辑。
 *   - 每次调用实时拉取官网 stream.js 并解密，官网换频道地址后脚本自动跟随。
 *   - m3u8 与 TS 分片裸取即 200，不校验 Referer/UA（本机实测），headers 留空。
 */
function main(item) {
    var STREAM_JS = 'http://toutiao.cnwest.com/static/v1/group/stream.js';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var GROUP = 'sxbc';

    // 官网频道 tag（对应 live.snrtv.com/<tag>）
    var CHANNELS = {
        'star': 'star', // 陕西卫视
        '1':    '1',    // 陕西新闻资讯
        '2':    '2',    // 陕西都市青春
        '3':    '3',    // 陕西银龄
        '5':    '5',    // 陕西秦腔
        '7':    '7',    // 陕西体育休闲
        'nl':   'nl',   // 陕西农林
        '11':   '11',   // 陕西移动电视
        'yd':   '11',   // 陕西移动电视（别名）
        '6':    '6',    // 乐家购物
        '24':   '24'    // 陕西卫视备用线路
    };

    function fail(msg) { return {url: '', msg: msg}; }

    // ---------- 纯 JS AES-128-CBC 解密（ZeroPadding） ----------
    function gmul(a, b) {
        var p = 0, h;
        for (var i = 0; i < 8; i++) {
            if (b & 1) p ^= a;
            h = a & 0x80;
            a = (a << 1) & 0xff;
            if (h) a ^= 0x1b;
            b >>= 1;
        }
        return p;
    }
    var SBOX = [], INVBOX = [];
    (function () {
        for (var i = 0; i < 256; i++) {
            var inv = 0;
            if (i) { inv = 1; for (var k = 0; k < 254; k++) inv = gmul(inv, i); }
            var x = inv, y = inv;
            for (var r = 0; r < 4; r++) { x = ((x << 1) | (x >>> 7)) & 0xff; y ^= x; }
            var v = y ^ 0x63;
            SBOX[i] = v; INVBOX[v] = i;
        }
    })();
    function expandKey(key) {
        var w = [], t, i, rcon = 1;
        for (i = 0; i < 4; i++) w[i] = [key[i * 4], key[i * 4 + 1], key[i * 4 + 2], key[i * 4 + 3]];
        for (i = 4; i < 44; i++) {
            t = w[i - 1].slice();
            if (i % 4 === 0) {
                t = [SBOX[t[1]] ^ rcon, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]];
                rcon = gmul(rcon, 2);
            }
            w[i] = [w[i - 4][0] ^ t[0], w[i - 4][1] ^ t[1], w[i - 4][2] ^ t[2], w[i - 4][3] ^ t[3]];
        }
        return w;
    }
    function invShiftRows(s) {
        var out = new Array(16), c, r;
        for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) out[4 * c + r] = s[4 * ((c - r + 4) % 4) + r];
        return out;
    }
    function invSubBytes(s) { for (var i = 0; i < 16; i++) s[i] = INVBOX[s[i]]; return s; }
    function addRoundKey(s, w, r) { for (var c = 0; c < 4; c++) for (var j = 0; j < 4; j++) s[4 * c + j] ^= w[r * 4 + c][j]; return s; }
    function invMixColumns(s) {
        for (var c = 0; c < 4; c++) {
            var i = 4 * c, a0 = s[i], a1 = s[i + 1], a2 = s[i + 2], a3 = s[i + 3];
            s[i]     = gmul(a0, 14) ^ gmul(a1, 11) ^ gmul(a2, 13) ^ gmul(a3, 9);
            s[i + 1] = gmul(a0, 9)  ^ gmul(a1, 14) ^ gmul(a2, 11) ^ gmul(a3, 13);
            s[i + 2] = gmul(a0, 13) ^ gmul(a1, 9)  ^ gmul(a2, 14) ^ gmul(a3, 11);
            s[i + 3] = gmul(a0, 11) ^ gmul(a1, 13) ^ gmul(a2, 9)  ^ gmul(a3, 14);
        }
        return s;
    }
    function decBlock(block, w) {
        var s = block.slice(), r;
        addRoundKey(s, w, 10);
        for (r = 9; r >= 1; r--) { s = invShiftRows(s); s = invSubBytes(s); addRoundKey(s, w, r); invMixColumns(s); }
        s = invShiftRows(s); s = invSubBytes(s); addRoundKey(s, w, 0);
        return s;
    }
    function base64Bytes(b64) {
        var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        var out = [], i, v1, v2, v3, v4;
        var clean = String(b64).replace(/[^A-Za-z0-9+/=]/g, '');
        for (i = 0; i < clean.length; i += 4) {
            v1 = chars.indexOf(clean.charAt(i));
            v2 = chars.indexOf(clean.charAt(i + 1));
            v3 = chars.indexOf(clean.charAt(i + 2));
            v4 = chars.indexOf(clean.charAt(i + 3));
            out.push(((v1 << 2) | (v2 >> 4)) & 0xff);
            if (v3 >= 0) out.push((((v2 & 0x0f) << 4) | (v3 >> 2)) & 0xff);
            if (v4 >= 0) out.push((((v3 & 0x03) << 6) | v4) & 0xff);
        }
        return out;
    }
    function bytesToUtf8(arr) {
        var out = '', i, c;
        for (i = 0; i < arr.length; i++) {
            c = arr[i];
            if (c < 0x80) { out += String.fromCharCode(c); }
            else if (c >= 0xc0 && c < 0xe0 && i + 1 < arr.length) {
                out += String.fromCharCode(((c & 0x1f) << 6) | (arr[i + 1] & 0x3f)); i++;
            } else if (c >= 0xe0 && c < 0xf0 && i + 2 < arr.length) {
                out += String.fromCharCode(((c & 0x0f) << 12) | ((arr[i + 1] & 0x3f) << 6) | (arr[i + 2] & 0x3f)); i += 2;
            } else if (c >= 0xf0 && i + 3 < arr.length) {
                var cp = ((c & 0x07) << 18) | ((arr[i + 1] & 0x3f) << 12) | ((arr[i + 2] & 0x3f) << 6) | (arr[i + 3] & 0x3f);
                cp -= 0x10000;
                out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff)); i += 3;
            }
        }
        return out;
    }
    function aesCbcDecrypt(b64, keyStr, ivStr) {
        var data = base64Bytes(b64), i, j;
        var key = [], iv = [];
        for (i = 0; i < keyStr.length; i++) key[i] = keyStr.charCodeAt(i) & 0xff;
        for (i = 0; i < ivStr.length; i++) iv[i] = ivStr.charCodeAt(i) & 0xff;
        var w = expandKey(key), out = [], prev = iv;
        for (var off = 0; off < data.length; off += 16) {
            var blk = [];
            for (j = 0; j < 16; j++) blk[j] = data[off + j];
            var dec = decBlock(blk, w);
            for (j = 0; j < 16; j++) out.push(dec[j] ^ prev[j]);
            prev = blk;
        }
        return bytesToUtf8(out).replace(/\0+$/, '');
    }
    // ----------------------------------------------------------

    var id = String(ku9.getQuery(item.url || '', 'id') || item.id || 'star');
    var tag = CHANNELS[id];
    if (!tag) return fail('未知频道: ' + id);

    var res = ku9.get(STREAM_JS, {'User-Agent': UA});
    var text = (res && res.body) ? res.body : String(res || '');
    if (!text || text.indexOf('sTV') < 0) return fail('取官网频道表失败');

    var m1 = text.match(/var\s+sTV\s*=\s*"([^"]+)"/);
    var m2 = text.match(/var\s+sRadio\s*=\s*"([^"]+)"/);
    if (!m1 || !m2) return fail('官网频道表格式变化');
    var sTV = m1[1], sRadio = m2[1];
    var key = sTV.substring(0, 16);
    var iv = sRadio.substring(0, 16);
    var cipher = sTV.substring(16);

    var plain;
    try { plain = aesCbcDecrypt(cipher, key, iv); }
    catch (e) { return fail('频道表解密失败: ' + e); }

    var map;
    try { map = JSON.parse(plain); }
    catch (e2) { return fail('频道表解析失败'); }

    var group = map[GROUP] || map['default'];
    var ch = group && group[tag];
    if (!ch || !ch.m3u8) return fail('频道无直播流: ' + id);

    return {url: ch.m3u8, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 兰州 ====================
__KLHF_MODULES["兰州"] = (function () {
/* ============================================================
 * 省份：兰州
 * 来源：兰州广播电视台 lzbtv.com
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 兰州广播电视台直播 - 酷9 JS版
 * 官方流: https://liveplus.lzr.com.cn/<频道>/HD/live.m3u8
 * 需带 Referer: https://lanzhoubcnew.zainanjing365.com/share/live/detailTv?resourceId=<id>&appscheme=gdmm-ailanzhou
 */

function main(item) {
    var CHANNELS = {
        'xwzh': 'xwzh',  // 新闻综合
        'wlpd': 'wlpd'   // 文旅频道
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = ku9.getQuery(item.url || '', 'id') || item.id || 'xwzh';
    id = String(id).toLowerCase();
    var code = CHANNELS[id];
    if (!code) return fail('未知频道: ' + id);

    var referer = 'https://lanzhoubcnew.zainanjing365.com/share/live/detailTv?resourceId=' + code + '&appscheme=gdmm-ailanzhou';
    return {
        url: 'https://liveplus.lzr.com.cn/' + code + '/HD/live.m3u8',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
            'Referer': referer
        }
    };
}
  return typeof main === "function" ? main : null;
})();

// ==================== 莆田 ====================
__KLHF_MODULES["莆田"] = (function () {
/* ============================================================
 * 地区：莆田
 * 来源：莆田TV mapi.ptbtv.com
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ 
 * 解码：TXT 分组行 DE=1（IJK硬解）。酷9下标：0系统/1IJK硬解/2IJK软解/3EXO硬解/4EXO软解。*/
/**
 * 莆田广播电视台直播（莆田TV）- 酷9 JS版
 *
 * 接口: https://mapi.ptbtv.com/api/v1/channel.php （不带参数，一次返回全部频道）
 *   返回 JSON 数组，每项 m3u8 字段为已签名的主清单地址
 *   （live1/2/3.ptbtv.com/<stream>/playlist.m3u8?_upt=<签名><过期秒>）。
 *
 * 关键：
 *   - 接口与图床挂在网宿人机验证后面，浏览器 UA 会 302 到 JS 挑战页 / 403；
 *     程序化客户端（node）直接返回 JSON，故取接口固定 UA = node。
 *   - m3u8 由接口实时签发（约 2 小时 45 分有效），每次播放实时调接口，非静态直链。
 *   - 主清单只有一路 hd 子清单，子清单与分片由 CDN 各自重新签名，播放器直连
 *     不需要任何请求头，故返回 headers 留空。
 *   - 只收官网真正的 3 路电视（一套/二套/仙游）。接口里 id12「TV直播」、id26「TV融合」
 *     是直播间占位，官网签发的是 _bk.ts 垫片（100kbps 黑屏）；id24/23/25 走已失效的
 *     live3 域名。这些占位流电视端播不出来，已剔除。
 */
function main(item) {
    var API = 'https://mapi.ptbtv.com/api/v1/channel.php';
    var UA = 'node';

    // 频道 id -> 官网接口里的频道 id
    // 只收官网真正的 3 路电视；直播间占位流（id12/24/26 等）签发的都是 _bk.ts 垫片，
    // 电视端播不出来，已剔除。
    var CHANNELS = {
        'pt1':      4,   // 莆田一套
        'pt2':      5,   // 莆田二套
        'ptxy':     6    // 莆田仙游
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'pt1');
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var res = ku9.get(API, {'User-Agent': UA});
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('频道接口返回异常'); }
    if (!data || !data.length) return fail('频道列表为空');

    for (var i = 0; i < data.length; i++) {
        if (Number(data[i].id) !== cid) continue;
        var url = data[i].m3u8 || '';
        if (!url || url.indexOf('playlist.m3u8') < 0) return fail('频道无直播流');
        return {url: url, headers: {}};
    }
    return fail('未找到频道: ' + id);
}
  return typeof main === "function" ? main : null;
})();

// ==================== 无锡 ====================
__KLHF_MODULES["无锡"] = (function () {
/* ============================================================
 * 地区：无锡
 * 来源：无锡博报 bb-share.wifiwx.com
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网页面实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 无锡广播电视台直播（无锡博报）- 酷9 JS版
 *
 * 分享页: https://bb-share.wifiwx.com/wxbb/share/live/?channel_id=4
 *   页面内 window['LIVE_CHANNELS'] = [ {...} ]，每项 m3u8 为已签名的主清单地址
 *   （bb-live.wifiwx.com/<stream>/playlist.m3u8?auth_key=<过期秒>-0-0-<md5>）。
 *
 * 关键：
 *   - 一次请求拿到全部频道，主清单/子清单/分片各自带签名，播放器直连不需要
 *     任何请求头，故返回 headers 留空。
 *   - auth_key 约 2 小时过期，每次播放实时取分享页刷新，非静态直链。
 *   - 签名地址统一成 https（分享页里是 http）。
 */
function main(item) {
    var PAGE = 'https://bb-share.wifiwx.com/wxbb/share/live/?channel_id=4';

    // 频道 id -> 分享页 LIVE_CHANNELS 里的频道 id
    var CHANNELS = {
        'wxgb':    7,   // 无锡新闻广播
        'wxgbam': 19,   // 无锡新闻综合广播
        'wxjjgb': 14,   // 无锡经济广播
        'wxyygb': 15,   // 无锡音乐广播
        'wxjtgb': 16,   // 无锡交通广播
        'wxlxgb': 17,   // 无锡梁溪之声广播
        'wxxw':    4,   // 无锡新闻综合频道
        'wxds':    9,   // 无锡都市资讯频道
        'wxyl':    8,   // 无锡娱乐频道
        'wxjj':   11,   // 无锡经济频道
        'wxsh':   10    // 无锡生活频道
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'wxxw');
    id = String(id).toLowerCase();
    var cid = CHANNELS[id];
    if (!cid) return fail('未知频道: ' + id);

    var res = ku9.get(PAGE, {'User-Agent': 'Mozilla/5.0'});
    var text = (res && res.body) ? res.body : String(res || '');

    // 提取 window['LIVE_CHANNELS' ] = [...];（页面里键名后带空格，等号后可能有空格）
    var m = text.match(/LIVE_CHANNELS[^\=]*=\s*(\[[\s\S]*?\])\s*;?\s*<\/script>/);
    if (!m) m = text.match(/LIVE_CHANNELS[^\=]*=\s*(\[[\s\S]*?\]);/);
    if (!m) return fail('未找到频道数据');

    var data;
    try { data = JSON.parse(m[1]); } catch (e) { return fail('频道数据解析失败'); }
    if (!data || !data.length) return fail('频道列表为空');

    for (var i = 0; i < data.length; i++) {
        if (Number(data[i].id) !== cid) continue;
        var url = data[i].m3u8 || '';
        if (!url || url.indexOf('playlist.m3u8') < 0) return fail('频道无直播流');
        url = url.replace(/^http:\/\//i, 'https://');
        return {url: url, headers: {}};
    }
    return fail('未找到频道: ' + id);
}
  return typeof main === "function" ? main : null;
})();

// ==================== 吉林 ====================
__KLHF_MODULES["吉林"] = (function () {
/* ============================================================
 * 地区：吉林
 * 来源：吉林广播电视台 吉祥新闻网 clientapi.jlntv.cn
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ 
 * 解码：TXT 分组行 DE=1（IJK硬解）。酷9下标：0系统/1IJK硬解/2IJK软解/3EXO硬解/4EXO软解。*/
/**
 * 吉林广播电视台直播（吉祥新闻网）- 酷9 JS版
 *
 * 省级 6 套：接口 https://clientapi.jlntv.cn/broadcast/list?page=1&size=10000&type=1
 *   返回带引号的 JSON 字符串，其中 data 为 base64 的 XXTEA 密文。
 *   密钥 5b28bae827e651b3，解密后是频道 JSON，streamUrl 为腾讯云短签 m3u8。
 * 地市 9 套：固定 HLS（stream2/live-master.jlntv.cn），不加密。
 *
 * 关键：
 *   - 省级地址由接口每次动态签发（txSecret/txTime），非静态直链。
 *   - XXTEA 用纯 JS 实现（普通数组 + 手动 UTF-8），不依赖 TextEncoder/Uint32Array，
 *     兼容酷9的精简 JS 环境。
 *   - 清单与分片裸取即 200，不校验 Referer/UA，headers 留空。
 */
function main(item) {
    var API = 'https://clientapi.jlntv.cn/broadcast/list?page=1&size=10000&type=1';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
    var XXTEA_KEY = '5b28bae827e651b3';
    var DELTA = 0x9E3779B9;

    // 频道 id -> 配置。dynamic=1 走加密接口；否则用固定 url
    var CHANNELS = {
        'jlws':   {id: '1531', dynamic: 1},   // 吉林卫视
        'jlds':   {id: '1532', dynamic: 1},   // 吉林都市
        'jlsh':   {id: '1534', dynamic: 1},   // 吉林生活
        'jlys':   {id: '1535', dynamic: 1},   // 吉林影视
        'jlxc':   {id: '1536', dynamic: 1},   // 吉林乡村
        'jlyywh': {id: '1538', dynamic: 1},   // 吉林综艺文化
        'jlcc':   {url: 'https://stream2.jlntv.cn/jlcc/sd/live.m3u8'},   // 长春综合
        'jlsz':   {url: 'https://stream2.jlntv.cn/jilin1/sd/live.m3u8'}, // 吉林新闻综合
        'jlsp':   {url: 'https://stream2.jlntv.cn/sptv/sd/live.m3u8'},   // 四平新闻综合
        'jlly':   {url: 'https://stream2.jlntv.cn/liaoyuan1/sd/live.m3u8'}, // 辽源新闻综合
        'jlth':   {url: 'https://live-master.jlntv.cn/thhd/sd/live.m3u8'},  // 通化新闻综合
        'jlbs':   {url: 'https://stream2.jlntv.cn/baishan1/sd/live.m3u8'},  // 白山新闻综合
        'jlbc':   {url: 'https://stream2.jlntv.cn/baicheng1/sd/live.m3u8'}, // 白城新闻综合
        'jlsy':   {url: 'https://stream2.jlntv.cn/sytv/sd/live.m3u8'},      // 松原新闻综合
        'jlyb':   {url: 'https://stream2.jlntv.cn/jlyb/sd/live.m3u8'}       // 延边卫视
    };

    function fail(msg) { return {url: '', msg: msg}; }

    // ---------- base64 解码（纯 JS） ----------
    var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    function b64decode(s) {
        var out = [];
        var i = 0;
        while (i < s.length) {
            var c0 = B64.indexOf(s.charAt(i++));
            var c1 = B64.indexOf(s.charAt(i++));
            var c2 = B64.indexOf(s.charAt(i++));
            var c3 = B64.indexOf(s.charAt(i++));
            if (c1 < 0) break;
            out.push(((c0 << 2) | (c1 >> 4)) & 0xff);
            if (c2 >= 0) out.push((((c1 & 0x0f) << 4) | (c2 >> 2)) & 0xff);
            if (c3 >= 0) out.push((((c2 & 0x03) << 6) | c3) & 0xff);
        }
        return out;
    }

    // ---------- 字节 -> JS 字符串（手动 UTF-8 解码） ----------
    function utf8Decode(bytes) {
        var out = '', i = 0;
        while (i < bytes.length) {
            var b = bytes[i++];
            if (b < 0x80) { out += String.fromCharCode(b); }
            else if (b < 0xE0) {
                var b1 = bytes[i++] & 0x3f;
                out += String.fromCharCode(((b & 0x1f) << 6) | b1);
            } else if (b < 0xF0) {
                var b1 = bytes[i++] & 0x3f, b2 = bytes[i++] & 0x3f;
                out += String.fromCharCode(((b & 0x0f) << 12) | (b1 << 6) | b2);
            } else {
                var b1 = bytes[i++] & 0x3f, b2 = bytes[i++] & 0x3f, b3 = bytes[i++] & 0x3f;
                var cp = ((b & 0x07) << 18) | (b1 << 12) | (b2 << 6) | b3;
                cp -= 0x10000;
                out += String.fromCharCode(0xD800 + (cp >> 10), 0xDC00 + (cp & 0x3ff));
            }
        }
        return out;
    }

    // ---------- XXTEA 解密（纯 JS，32 位无符号运算） ----------
    function u32(x) { return x >>> 0; }
    function mx(sum, y, z, p, e, key) {
        return u32(((u32(z >>> 5) ^ u32(y << 2)) + (u32(y >>> 3) ^ u32(z << 4)))
            ^ ((u32(sum ^ y)) + (u32(key[(p & 3) ^ e] ^ z))));
    }
    function xxteaDecrypt(b64text) {
        var bs = b64decode(b64text);
        if (!bs.length || bs.length % 4 !== 0) throw new Error('密文长度无效');
        var n = Math.ceil(bs.length / 4);
        var values = [];
        for (var i = 0; i < n; i++) values.push(0);
        for (var i = 0; i < bs.length; i++) values[i >> 2] = u32(values[i >> 2] | (bs[i] << ((i & 3) << 3)));
        // 加密时 includeLength=true，原文长度已作为最后一个 u32 一起加密，解密后自然带出，
        // 这里不能再额外 push。

        // key: 字符串按 UTF-8 字节，补足 16 字节，分 4 组 u32
        var kb = [];
        for (var i = 0; i < XXTEA_KEY.length; i++) {
            var cc = XXTEA_KEY.charCodeAt(i);
            if (cc < 0x80) kb.push(cc);
            else if (cc < 0x800) kb.push(0xc0 | (cc >> 6), 0x80 | (cc & 0x3f));
            else kb.push(0xe0 | (cc >> 12), 0x80 | ((cc >> 6) & 0x3f), 0x80 | (cc & 0x3f));
        }
        while (kb.length < 16) kb.push(0);
        var key = [];
        for (var i = 0; i < 4; i++) {
            key.push(u32((kb[i * 4] | (kb[i * 4 + 1] << 8) | (kb[i * 4 + 2] << 16) | (kb[i * 4 + 3] << 24))));
        }

        var last = values.length - 1;
        var y = values[0];
        var rounds = Math.floor(6 + 52 / (last + 1));
        var sum = u32(rounds * DELTA);
        while (sum !== 0) {
            var e = (sum >>> 2) & 3;
            for (var p = last; p > 0; p--) {
                var z = values[p - 1];
                y = values[p] = u32(values[p] - mx(sum, y, z, p, e, key));
            }
            var z = values[last];
            y = values[0] = u32(values[0] - mx(sum, y, z, 0, e, key));
            sum = u32(sum - DELTA);
        }
        var declared = values[last];
        var len = Math.min(declared, values.length * 4 - 4);
        var out = [];
        for (var i = 0; i < len; i++) out.push((values[i >> 2] >>> ((i & 3) << 3)) & 0xff);
        return utf8Decode(out);
    }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'jlws');
    id = String(id).toLowerCase();
    var ch = CHANNELS[id];
    if (!ch) return fail('未知频道: ' + id);

    if (!ch.dynamic) return {url: ch.url, headers: {}};

    // 省级：取接口 -> XXTEA 解密 -> 找频道 streamUrl
    var res = ku9.get(API, {'User-Agent': UA, 'Client-Type': 'web', 'Accept': 'application/json, text/plain, */*'});
    var text = (res && res.body) ? res.body : String(res || '');
    var envelope;
    try { envelope = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }
    var cipher = (envelope && typeof envelope === 'object' && !Array.isArray(envelope)) ? envelope.data : envelope;
    var plain;
    try { plain = xxteaDecrypt(cipher); } catch (e) { return fail('频道数据解密失败'); }
    var payload;
    try { payload = JSON.parse(plain); } catch (e) { return fail('频道数据解析失败'); }
    if (!payload || payload.code !== 0 || !payload.data) return fail('接口请求失败');

    for (var i = 0; i < payload.data.length; i++) {
        var x = payload.data[i];
        if (x.contentType === 'tv' && String(x.id) === ch.id && x.data && x.data.streamUrl) {
            return {url: x.data.streamUrl, headers: {}};
        }
    }
    return fail('未找到频道: ' + id);
}
  return typeof main === "function" ? main : null;
})();

// ==================== 宁德 ====================
__KLHF_MODULES["宁德"] = (function () {
/* ============================================================
 * 地区：宁德
 * 来源：宁德市广播电视台 app.0593tv.cn
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 宁德广播电视台直播 - 酷9 JS版
 *
 * 接口: POST https://app.0593tv.cn/jhxtapi/jhxt/Live/detail
 *   表单 uid=0&device=&nid=&lid=<频道id>&siteid=1（分享页 live.js 同款，不用登录）
 *   返回 data.link = live.0593tv.cn/live/<流名>.m3u8（不带签名）
 *
 * 关键：
 *   - 流名虽固定，仍每次播放实时向接口取一次：台里换流名能自动跟上。
 *   - 接口带完整 header（Origin/Referer/UA），照官网分享页。
 *   - 主清单只有一路子清单，清单与分片不校验 Referer、不挑 UA，播放器直连，
 *     headers 留空即可。
 */
function main(item) {
    var API = 'https://app.0593tv.cn/jhxtapi/jhxt/Live/detail';
    var SHARE = 'https://app.0593tv.cn/jhxtapi/jhxt/Live/newsShow/id/';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

    // 频道 id -> 接口 lid（同组 21/22 是广播，不收）
    var CHANNELS = {
        'ndxw': 19,  // 宁德新闻综合
        'ndwl': 20   // 宁德文化旅游
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'ndxw');
    id = String(id).toLowerCase();
    var lid = CHANNELS[id];
    if (!lid) return fail('未知频道: ' + id);

    var headers = {
        'User-Agent': UA,
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'Accept': 'application/json, text/plain, */*',
        'Origin': 'https://app.0593tv.cn',
        'Referer': SHARE + lid
    };
    var body = 'uid=0&device=&nid=&lid=' + lid + '&siteid=1';
    var res = ku9.post(API, headers, body);
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('详情接口返回异常'); }
    if (!data || Number(data.code) !== 200) return fail('接口拒绝: ' + (data && data.message ? data.message : ''));
    var d = data.data;
    if (!d || Number(d.id) !== lid || Number(d.typeId) !== 3) return fail('频道数据异常');

    var url = String(d.link || '').replace(/^http:/, 'https:');
    if (!/^https:\/\/live\.0593tv\.cn\/live\/[0-9a-z]+\.m3u8$/i.test(url)) return fail('直播地址异常');
    return {url: url, headers: {}};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 西藏 ====================
__KLHF_MODULES["西藏"] = (function () {
/* ============================================================
 * 地区：西藏
 * 来源：西藏广播电视台 珠峰云 api.vtibet.cn
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 西藏广播电视台直播 - 酷9 JS版
 *
 * 接口: POST https://api.vtibet.cn/xizangmobileinf/rest/xz/cardgroups
 *   表单 json={"cardgroups":"LIVECAST"}（App 与官网共用，不用登录）
 *   返回 cardgroups[].cards[]，按卡片 id 匹配频道，video.url 为带 secret/time 签名的 m3u8。
 *
 * 关键：
 *   - 地址带短效签名，每次播放实时调接口取最新签名，非静态直链。
 *   - 清单与分片不挑 UA/Referer，播放器直连，headers 留空。
 */
function main(item) {
    var API = 'https://api.vtibet.cn/xizangmobileinf/rest/xz/cardgroups';
    var UA = 'Mozilla/5.0';

    // 频道 id -> 官网卡片 id
    var CHANNELS = {
        'xzws': 'OlyL20211012170000000CH00000029',  // 西藏卫视
        'xzyy': 'OlyL20211126142400000CH00000012',  // 藏语卫视
        'xzhy': 'OlyL20211012175000000CH00000031'   // 影视文化
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'xzws');
    id = String(id).toLowerCase();
    var cardId = CHANNELS[id];
    if (!cardId) return fail('未知频道: ' + id);

    var headers = {
        'User-Agent': UA,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Origin': 'https://www.vtibet.cn'
    };
    var body = 'json=' + encodeURIComponent('{"cardgroups":"LIVECAST"}');
    var res = ku9.post(API, headers, body);
    var text = (res && res.body) ? res.body : String(res || '');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('频道接口返回异常'); }
    if (!data || Number(data.succeed) !== 1) return fail('频道接口返回失败');

    var groups = data.cardgroups || [];
    for (var g = 0; g < groups.length; g++) {
        var cards = groups[g].cards || [];
        for (var c = 0; c < cards.length; c++) {
            if (cards[c].id !== cardId) continue;
            var url = (cards[c].video && cards[c].video.url) || '';
            if (!/^https:\/\/tv\.vtibet\.cn\/live\/[^/]+\.m3u8\?/.test(url)) return fail('直播地址异常');
            return {url: url, headers: {}};
        }
    }
    return fail('未找到频道: ' + id);
}
  return typeof main === "function" ? main : null;
})();

// ==================== 泉州 ====================
__KLHF_MODULES["泉州"] = (function () {
/* ============================================================
 * 地区：泉州
 * 来源：泉州广播电视台 qztv.cn
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 *
 * 注意：TS 分片必须带 Referer 且 UA 不能为 curl 默认值（CDN UA ACL 黑名单），
 *       TXT 分组行已配 HEADERS，JS 也返回同样 headers，勿删。
 * 解码：分组行 DE=1（IJK硬解）。酷9下标：0系统/1IJK硬解/2IJK软解/3EXO硬解/4EXO软解。
 ============================================================ */
/**
 * 泉州广播电视台直播 - 酷9 JS版
 *
 * 接口: POST https://wxqz2.qztv.cn/index/medias/getLivepath
 *   表单 media_id=<频道mediaId>，返回 data = live.qztv.cn/live/<流>.m3u8?auth_key=...
 *
 * 关键：
 *   - 地址带短效 auth_key 签名，每次播放实时向官网取，非静态直链。
 *   - 官网接口挂阿里云 WAF，按出口 IP 频率弹滑块验证；故签名在酷9缓存内复用
 *     （auth_key 前 10 位是过期时间戳，提前 1 分钟失效重取），避免频繁请求被封。
 *   - TS 分片不带签名、但校验 Referer，须由 TXT 分组行 HEADERS 统一带上。
 */
function main(item) {
    var API = 'https://wxqz2.qztv.cn/index/medias/getLivepath';
    var ORIGIN = 'https://wxqz2.qztv.cn';
    var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
    // 播放链 headers：JS 返回的 headers 会覆盖 TXT 分组 HEADERS，
    // 必须自带 Referer，否则 TS 分片 403 播不了。
    var PLAY_HEADERS = {'User-Agent': UA, 'Referer': ORIGIN + '/'};

    // 频道 id -> 官网 mediaId / 流名前缀
    var CHANNELS = {
        'qzxw': {mid: 'wq95wqbDnMKyd8KiwqzChnt0w5nChcKowoHCoQ', key: 'news'}, // 泉州新闻综合
        'qzmn': {mid: 'wq95wqbDnMKyd8KiwqzChnt0w5nChcKofcKh', key: 'mny'}   // 泉州闽南语
    };

    function fail(msg) { return {url: '', msg: msg}; }

    var id = (ku9.getQuery(item.url || '', 'id') || item.id || 'qzxw');
    id = String(id).toLowerCase();
    var ch = CHANNELS[id];
    if (!ch) return fail('未知频道: ' + id);

    // 复用缓存里的签名地址（auth_key 前 10 位为过期时间戳，单位秒）
    var ck = 'qztv_sign_' + id;
    var cached = ku9.getCache(ck);
    if (cached && /^https:\/\/live\.qztv\.cn\/live\//.test(cached)) {
        var m = /auth_key=(\d+)-/.exec(cached);
        if (m && Number(m[1]) * 1000 - 60000 > Date.now()) {
            return {url: cached, headers: PLAY_HEADERS};
        }
    }

    var headers = {
        'User-Agent': UA,
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        'Accept': 'application/json',
        'Origin': ORIGIN,
        'Referer': ORIGIN + '/'
    };
    var body = 'media_id=' + ch.mid;
    var res = ku9.post(API, headers, body);
    var text = (res && res.body) ? res.body : String(res || '');
    if (text.indexOf('aliyun_waf') >= 0) return fail('官网人机验证，请稍后再试');
    var data;
    try { data = JSON.parse(text); } catch (e) { return fail('签名接口返回异常'); }
    if (!data || Number(data.error_code) !== 0 || typeof data.data !== 'string') return fail('官网未签发直播地址');

    var url = data.data;
    if (!new RegExp('^https://live\\.qztv\\.cn/live/' + ch.key + '[0-9a-z_-]*\\.m3u8\\?auth_key=').test(url)) {
        return fail('直播地址异常');
    }
    ku9.setCache(ck, url);
    return {url: url, headers: PLAY_HEADERS};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 香港卫视 ====================
__KLHF_MODULES["香港卫视"] = (function () {
/* ============================================================
 * 地区：香港卫视
 * 来源：香港卫视官网 hkstv.tv
 * 制作：
 * 制作日期：2026-11-28
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 *
 * 注意：清单与 TS 分片必须带 Referer，TXT 分组行已配 HEADERS，勿删。
 * 解码：分组行 DE=1（IJK硬解）。酷9下标：0系统/1IJK硬解/2IJK软解/3EXO硬解/4EXO软解。
 ============================================================ */
/**
 * 香港卫视直播 - 酷9 JS版
 *
 * 两步接口：
 *   1) GET https://hkstv.tv/services/live/default → data.sourceid（当前在播频道 sourceId）
 *   2) GET https://hkstv.tv/lives/api/player/<sourceId>?mode=live&protocal=hls
 *      → url = webcast.hkstv.tv/livestream/<sourceId>/playlist.m3u8（带 hls_ctx 会话参数）
 *
 * 关键：
 *   - sourceId 每次播放实时取（官网在播哪路可能变），非静态直链。
 *   - 接口给的是 http，按官网播放器做法升级为 https。
 *   - 清单与分片校验 Referer，须由 TXT 分组行 HEADERS 统一带上。
 */
function main(item) {
    var SITE = 'https://hkstv.tv';
    var DEFAULT_API = SITE + '/services/live/default';
    var PLAYER_API = SITE + '/lives/api/player/';
    var UA = 'Mozilla/5.0';
    var headers = {'User-Agent': UA, 'Referer': SITE + '/'};

    function fail(msg) { return {url: '', msg: msg}; }
    function getJson(url) {
        var res = ku9.get(url, headers);
        var text = (res && res.body) ? res.body : String(res || '');
        try { return JSON.parse(text); } catch (e) { return null; }
    }

    // 第一步：当前在播频道的 sourceId
    var def = getJson(DEFAULT_API);
    var sourceId = def && def.data && def.data.sourceid;
    if (!sourceId || !/^[A-Za-z0-9_-]+$/.test(sourceId)) return fail('未取到在播频道');

    // 第二步：换 HLS 地址
    var player = getJson(PLAYER_API + encodeURIComponent(sourceId) + '?mode=live&protocal=hls');
    var raw = (player && (player.url || (player.data && player.data.url))) || '';
    if (!raw) return fail('播放器接口未返回地址');
    var url = String(raw).replace(/^http:/, 'https:');
    if (url.indexOf('/livestream/' + sourceId + '/playlist.m3u8') < 0) return fail('直播地址异常');
    // 必须返回带 Referer 的 headers：JS 返回的 headers 会覆盖 TXT 分组 HEADERS，
    // 返回空 {} 会丢掉 Referer，导致清单/分片 403 播不了。
    return {url: url, headers: headers};
}
  return typeof main === "function" ? main : null;
})();

// ==================== 深圳 ====================
__KLHF_MODULES["深圳"] = (function () {
/* ============================================================
 * 地区：深圳
 * 来源：深圳广播电视台 sztv-live.sztv.com.cn
 * 制作：
 * 制作日期：2026-11-29
 * 方案：官网实时签名（本地 pname 算法 + md5 签名），非静态直链
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 深圳广播电视台直播 - 酷9 JS版
 * 依据第三方 shenzhen.js 的本地 pname 算法重写，改用本机实测能通的 sztv-live 链路。
 * 本机实测：sztv-live + ejow 密钥 + 完整 headers，m3u8 与 TS 分片均 200；sztv-hls 域名全 403。
 * 合并版路由已去掉 TXT 原 ?id=szws$1080p 这类清晰度后缀，模块内保留剥离逻辑作兼容。
 */
function main(item) {
    const url = item.url || "";
    var id = ku9.getQuery(url, "id") || "szws";

    // 兼容 ?id=szws$1080p / szws4k$2160p 这类带清晰度后缀的写法
    var dollar = id.indexOf("$");
    if (dollar >= 0) id = id.slice(0, dollar);
    id = String(id).toLowerCase();

    // 频道代码
    var n = {
        "szws4k": "R77mK1v",
        "szws": "AxeFRth",
        "szds": "ZwxzUXr",
        "szdsj": "4azbkoY",
        "szgg": "2q76Sw2",
        "szcj": "3vlcoxP",
        "szcjsh": "3vlcoxP",   // 别名：TXT 里用的财经写法
        "szyl": "1q4iPng",
        "szse": "1SIQj6s",
        "szyd": "wDF6KJ3",
        "szyh": "BJ5u5k2",
        "yhgw": "BJ5u5k2",     // 别名：宜和购物
        "szgj": "sztvgjpd"
    };
    var code = n[id];
    if (!code) return {url: "", msg: "未知深圳频道:" + id};

    const HOST = "https://sztv-live.sztv.com.cn";
    const SALT = "ejow6p6p6hmrm9g96beh2knecdq5kyw9bp0zxyg7";
    const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36";
    const REFERER = "https://www.sztv.com.cn/pindao/index.html?id=7868";
    const ORIGIN = "https://www.sztv.com.cn";

    const pname = getPathname(code);
    const decTime = (Math.floor(Date.now() / 1000) + 7200).toString(16);
    const path = "/" + code + "/500/" + pname + ".m3u8";
    const sign = ku9.md5(SALT + path + decTime);
    const m3u8 = HOST + path + "?sign=" + sign + "&t=" + decTime;

    // 必须返回对象（不是 JSON 字符串），headers 用实测能放行的完整组合
    return {
        url: m3u8,
        headers: {
            "User-Agent": UA,
            "Referer": REFERER,
            "Origin": ORIGIN
        }
    };
}

// 本地 pname 算法（按当天日期），与官网 getCutvHlsLiveKey 接口返回值一致
function getPathname(e) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const o = today.getTime();

    let r = 0, l = 0, d = -1;
    const len = e.length;
    for (let i = 0; i < len; i++) {
        const p = e.charCodeAt(i);
        r += p;
        if (d !== -1) l += d - p;
        d = p;
    }
    r += l;

    const s = r.toString(36);
    let c = o.toString(36);
    let u = 0;
    for (let i = 0; i < c.length; i++) u += c.charCodeAt(i);
    c = c.slice(5) + c.slice(0, 5);
    const f = Math.abs(u - r);
    c = s.split('').reverse().join('') + c;

    const g = c.slice(0, 4);
    const w = c.slice(4);
    const week = new Date().getDay();
    const b = week % 2;

    const m = [];
    for (let i = 0; i < len; i++) {
        if (i % 2 === b) {
            m.push(c[i % c.length]);
        } else {
            const h = i >= 1 ? e[i - 1] : '';
            const v = g.indexOf(h);
            m.push(v === -1 || v >= w.length ? h : w[v]);
        }
    }
    const f36 = f.toString(36);
    const revF = f36.split('').reverse().join('');
    const res = revF + m.join('');
    return res.slice(0, e.length);
}
  return typeof main === "function" ? main : null;
})();

// ==================== 辽宁 ====================
__KLHF_MODULES["辽宁"] = (function () {
/* ============================================================
 * 省份：辽宁
 * 来源：辽宁广播电视台 北方广电
 * 制作：
 * 制作日期：2026-11-27
 * 方案：官网接口实时解析（非静态直链），每次播放实时取流
 * ------------------------------------------------------------
 * 说明：本脚本参照酷9 JS 说明制作，供酷9APP使用。
 ============================================================ */
/**
 * 辽宁广播电视台直播（北斗融媒 bdrm.bdy.lnyun.com.cn）- 酷9 JS版
 * 参照酷9 JS 说明制作
 *
 * 用法：?id=lnws  (辽宁卫视)
 *       ?id=ds    (辽宁都市)
 *       ?id=ys    (辽宁影视剧)
 *       ?id=jyqs  (辽宁教育青少)
 *       ?id=sh    (辽宁生活)
 *       ?id=ty    (辽宁体育休闲)
 *       ?id=bf    (辽宁北方)
 *       ?id=yjgw  (宜佳购物)
 *       ?id=jtlc  (家庭理财)
 *
 * 注：新动漫(xdm)、移动电视(yd) 已被官方下架，频道目录中已不存在，无法播放。
 *
 * 协议：
 *  1) getPlayableUrl 取 m3u8（live 直播 / replay 回看均可播）
 *  2) getOauth 取动态 Referer 与 pullKey（RSA-2048 加密）
 *  3) auth_key = expires-0-0-md5(path-expires-0-0-pullKey)
 *  4) 播放头必须带动态 Referer（形如 http://xxxx.bdy.lnyun.com.cn）
 *
 * 修复历史：
 *  - 签名插入位置范围修正为 a∈[1,2] b∈[a+1,4] c∈[b+1,6] d∈[c+1,9]
 *  - replay 频道不再跳过，实测回看流同样可鉴权播放
 *  - 哈希大小写统一：酷9 内置 md5/sha256 返回大写，协议要求小写，已显式转换
 *  - 【关键】RSA 解密改为纯 JS 大数实现（蒙哥马利乘法），不再依赖 BigInt，
 *    解决了部分酷9 引擎不支持 BigInt 导致的黑屏
 *  - 【2026-11-28 修复域名轮换 403】refer 域名约20小时轮换（getOauth 的
 *    referTimeOut=71854秒），旧值 bqmq 已失效导致全部频道 403。改为每次播放
 *    前台实时调 getOauth 取当前 refer 并立即用于本次请求，同时更新缓存。
 *  - 【2026-12-01 修复"过一天就不能播"·关键】上一条修复把实时取 refer 包在
 *    `if (typeof BigInt === 'function')` 里，但酷9普通 JS 引擎没有 BigInt，
 *    导致该分支永远不执行、只用内置默认 refer(qpqa)，域名隔天轮换后全部 403。
 *    本次去掉该判断，改为无条件用 rsaFast()（内部 BigInt/纯JS 自动选择），
 *    无 BigInt 引擎也能实时解密 refer，与能播的 nodejs 版行为一致。
 *    实测：当前真实 refer=mqvm，内置默认 qpqa 已失效；rsaFast/纯JS/BigInt
 *    三种解密结果一致，实时 refer + auth_key 端到端取 m3u8 返回 200。
 *
 * 感谢：akiralereal/iptv 项目 beidou-research.md 与 vitter 的 PR #199 逆向了完整协议。
 */

function main(item) {
    var API_HOST = 'bdrm.bdy.lnyun.com.cn';
    var UA = 'okhttp/4.12.0';

    var CHANNELS = {
        'lnws': 'c077b260424404846285cba1e1759280',
        'ds':   '10d3de0d03c62e85a1a281bbde8b6952',
        'ys':   '918510749a0f319ec12ff695b1c95230',
        'jyqs': '854e7044de9fef5163ae36fabb72de56',
        'sh':   '078ce87dcf5384d51e4655cb962fda18',
        'ty':   'e0bb9a7fd9afa954658bc50d0681cd49',
        'bf':   '8e95535378bd3e5f7494bc23ab1cb117',
        'yjgw': 'c577efa61117f1ee9687592aa1fd49e8',
        'jtlc': '7e29bde4f41ca08642b7fc3ce4eb1ae4'
    };

    function fail(msg) {
        return {url: '', msg: msg};
    }

    // 兼容酷9不同内核 ku9.get/post 的返回值差异：
    //   A) 直接返回 JSON 字符串  B) 已解析的对象  C) {code,body,headers} 包装对象(body 里才是 JSON 文本)
    // 之前只按 A 处理，引擎返回 B/C 时 JSON.parse 抛异常 → 实时取 refer 被 catch 吞掉 → 退回默认 qpqa。
    function parseResp(r) {
        if (r === null || r === undefined) return null;
        if (typeof r === 'string') {
            try { return JSON.parse(r); } catch (e) { return null; }
        }
        if (typeof r === 'object') {
            if (typeof r.body === 'string') {
                try { return JSON.parse(r.body); } catch (e) {}
            }
            return r;
        }
        return null;
    }

    var inputUrl = item.url || '';
    var id = String(ku9.getQuery(inputUrl, 'id') || item.id || 'lnws').toLowerCase();
    var channelId = CHANNELS[id];
    if (!channelId) return fail('未知频道，可用: lnws, ds, ys, jyqs, sh, ty, bf, yjgw, jtlc');

    var apiHeaders = {
        'User-Agent': UA,
        'backos': 'phone',
        'Referer': 'https://' + API_HOST,
        'Accept': 'application/json'
    };

    // pullKey 永久固定；refer 域名约 20 小时轮换一次（getOauth 返回 referTimeOut=71854秒）。
    // 内置上次验证通过的值作为兜底；每次播放前台实时取新 refer（BigInt 解密仅约50ms），
    // 避免域名轮换后仍用旧 refer 导致 403。
    var DEFAULT_PULLKEY = 'MbLqEBSNY8Di3WFP';
    var DEFAULT_REFER = 'qpqa.bdy.lnyun.com.cn';
    var CACHE_KEY = 'ln_bdrm_auth';
    var CACHE_MS = 18 * 60 * 60 * 1000; // 缓存 18 小时（域名约 20 小时轮换）

    function log(s) { try { console.log('[辽宁] ' + s); } catch (e) {} }

    try {
        // ============ 1. 取当前频道播放地址 ============
        var playUrl = 'https://' + API_HOST + '/cloud/apis/live/api/program/getPlayableUrl?domainId=' + channelId;
        var playJson = parseResp(ku9.get(playUrl, apiHeaders));
        if (!playJson || Number(playJson.code) !== 200 || !playJson.data) return fail('官方播放接口无返回');
        var m3u8 = '';
        var rawUrl = String(playJson.data.playableUrl || '');
        if (rawUrl.charAt(0) === '{') {
            var playable = JSON.parse(rawUrl);
            m3u8 = String(playable.m3u8 || '');
        } else {
            m3u8 = rawUrl;
        }
        if (!m3u8) return fail('官方未返回 m3u8 地址，该频道可能停播');
        log('取到 m3u8，类型=' + String(playJson.data.playableType || ''));

        var t = Math.floor(Date.now() / 1000);

        // ============ 2. 前台实时取 refer/pullKey（关键：本次播放就用新值）============
        // refer 域名约20小时轮换，旧值会 403。

        var refer = DEFAULT_REFER, pullKey = DEFAULT_PULLKEY;
        var referNote = '';   // 诊断: refer 来源/失败原因
        try {
            var cached = ku9.getCache ? ku9.getCache(CACHE_KEY) : null;
            if (cached) {
                var c = parseResp(cached);
                if (c && c.refer) refer = c.refer;
                if (c && c.pullKey) pullKey = c.pullKey;
                log('命中缓存 refer=' + refer);
                referNote = 'from_cache';
            }
        } catch (e) { log('读缓存失败，用默认值'); }

        // 【2026-12-01 修复·过一天不能播】
        // 原代码用 `if (typeof BigInt === 'function')` 包裹实时取 refer，
        // 但酷9普通 JS 引擎没有 BigInt → 永远走不到，只用内置默认 refer(qpqa)，
        // 而 refer 域名约20小时轮换，默认值隔天即失效 → 全部频道 403。
        // 现改为无条件实时取：统一走 rsaFast()（内部优先 BigInt，否则用纯JS
        // 蒙哥马利 RSA 解密，已实测能正确解出 refer/pullKey）。这样无 BigInt
        // 的酷9引擎也能每次播放跟上域名轮换，与能播的 nodejs 版行为一致。
        try {
            var sign = createOauthSign(channelId, t);
            var oauthUrl = 'https://' + API_HOST + '/cloud/apis/live/api/domain/getOauth' +
                '?domainId=' + channelId + '&version=6&sign=' + encodeURIComponent(sign);
            var postResp = ku9.post(oauthUrl, apiHeaders, '');
            var oauthJson = parseResp(postResp);
            referNote = 'post_type=' + (typeof postResp) + (postResp && typeof postResp === 'object' && postResp.body !== undefined ? ',has_body' : '');
            if (oauthJson && Number(oauthJson.code) === 200 && oauthJson.data) {
                var oauth = parseResp(oauthJson.data);
                // rsaFast：有 BigInt 用 BigInt，无 BigInt 用纯JS，保证任何引擎都能实时解密
                var newRefer = rsaFast(oauth.refer);
                var newPullKey = rsaFast(oauth.pullKey);
                if (newRefer && newPullKey) {
                    refer = newRefer;
                    pullKey = newPullKey;
                    referNote = 'live_ok';
                    log('实时取到 refer=' + refer);
                    if (ku9.setCache) {
                        ku9.setCache(CACHE_KEY, JSON.stringify({refer: refer, pullKey: pullKey}), CACHE_MS);
                    }
                } else {
                    referNote += ',decrypt_empty';
                }
            } else {
                referNote += ',oauth_code=' + (oauthJson ? oauthJson.code : 'null');
            }
        } catch (e) {
            referNote += ',ERR=' + (e && e.message ? e.message : e);
            log('实时取 refer 失败，退回缓存/默认 refer=' + refer + ' : ' + (e && e.message ? e.message : e));
        }

        var referer = /^https?:\/\//.test(refer) ? refer : 'http://' + refer;

        // ============ 3. 生成 auth_key 短签名（无需 RSA）============
        var expires = t + 1800;
        var pathname = getPathname(m3u8);
        var digest = String(ku9.md5(pathname + '-' + expires + '-0-0-' + pullKey)).toLowerCase();
        var finalUrl = m3u8 + (m3u8.indexOf('?') >= 0 ? '&' : '?') +
            'auth_key=' + expires + '-0-0-' + digest;

        return {
            url: finalUrl,
            headers: {
                'User-Agent': UA,
                'Referer': referer
            },
            msg: 'Referer=' + referer + ' [' + referNote + ']'
        };
    } catch (e) {
        log('解析失败: ' + (e && e.message ? e.message : e));
        return fail('解析失败: ' + (e && e.message ? e.message : e));
    }
}

// ============ 纯 JS SHA-256（内联，不依赖 ku9.sha256 / Buffer / require）============
// 【2026-12-01 二次修复】酷9 QuickJS 内核的 ku9.sha256 / ku9.encodeBase64 行为与
// 标准不一致（官方 API 表根本没有这两个函数），导致 getOauth 签名返回 400。
// 这里内联标准 SHA-256（纯位运算）与标准 base64，输出与 Node crypto 完全一致，
// 已用真实 getOauth 接口验证签名返回 200。
var _K256 = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function _rotr(x, n) { return ((x >>> n) | (x << (32 - n))) >>> 0; }
function sha256js(s) {
    function R(x, n) { return _rotr(x, n); }
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = [], i, j;
    for (i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i) & 0xff);
    var ml = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    var hi = Math.floor(ml / 0x100000000), lo = ml >>> 0;
    bytes.push((hi>>>24)&0xff,(hi>>>16)&0xff,(hi>>>8)&0xff,hi&0xff,(lo>>>24)&0xff,(lo>>>16)&0xff,(lo>>>8)&0xff,lo&0xff);
    var W = new Array(64);
    for (i = 0; i < bytes.length; i += 64) {
        for (j = 0; j < 16; j++) W[j] = ((bytes[i+j*4]<<24)|(bytes[i+j*4+1]<<16)|(bytes[i+j*4+2]<<8)|bytes[i+j*4+3])>>>0;
        for (j = 16; j < 64; j++) {
            var s0 = R(W[j-15],7)^R(W[j-15],18)^(W[j-15]>>>3);
            var s1 = R(W[j-2],17)^R(W[j-2],19)^(W[j-2]>>>10);
            W[j] = (W[j-16]+s0+W[j-7]+s1)>>>0;
        }
        var a=h[0],bb=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
        for (j = 0; j < 64; j++) {
            var S1 = R(e,6)^R(e,11)^R(e,25);
            var ch = (e&f)^((~e)&g);
            var t1 = (hh+S1+ch+_K256[j]+W[j])>>>0;
            var S0 = R(a,2)^R(a,13)^R(a,22);
            var maj = (a&bb)^(a&c)^(bb&c);
            var t2 = (S0+maj)>>>0;
            hh=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=bb; bb=a; a=(t1+t2)>>>0;
        }
        h[0]=(h[0]+a)>>>0; h[1]=(h[1]+bb)>>>0; h[2]=(h[2]+c)>>>0; h[3]=(h[3]+d)>>>0;
        h[4]=(h[4]+e)>>>0; h[5]=(h[5]+f)>>>0; h[6]=(h[6]+g)>>>0; h[7]=(h[7]+hh)>>>0;
    }
    var out = '';
    for (i = 0; i < 8; i++) { var x = h[i].toString(16); while (x.length < 8) x = '0' + x; out += x; }
    return out;
}
function b64js(s) {
    var C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', o = '', i;
    for (i = 0; i < s.length; i += 3) {
        var a = s.charCodeAt(i) & 255;
        var b = i + 1 < s.length ? (s.charCodeAt(i+1) & 255) : NaN;
        var c = i + 2 < s.length ? (s.charCodeAt(i+2) & 255) : NaN;
        var t = (a << 16) | ((isNaN(b)?0:b) << 8) | (isNaN(c)?0:c);
        o += C[(t>>18)&63] + C[(t>>12)&63] + (isNaN(b)?'=':C[(t>>6)&63]) + (isNaN(c)?'=':C[t&63]);
    }
    return o;
}

// ============ getOauth 签名 ============
// r∈[0,9], a∈[1,2], b∈[a+1,4], c∈[b+1,6], d∈[c+1,9]
// text = 在频道 ID 的 a/b/c/d 位置后插入同一个数字 r
// digest = uppercase(md5(lowercase(sha256(text)) + Unix秒))
// sign = base64(r+a+b+c+d+秒) + digest
function createOauthSign(channelId, seconds) {
    var r = Math.floor(Math.random() * 10);
    var a = 1 + Math.floor(Math.random() * 2);
    var b = a + 1 + Math.floor(Math.random() * (4 - a));
    var c = b + 1 + Math.floor(Math.random() * (6 - b));
    var d = c + 1 + Math.floor(Math.random() * (9 - c));
    var text = '', last = 0;
    var pos = [a, b, c, d];
    for (var i = 0; i < pos.length; i++) {
        text += channelId.substring(last, pos[i]) + r;
        last = pos[i];
    }
    text += channelId.substring(last);
    var sha = sha256js(text).toLowerCase();                       // 内联标准 SHA-256（小写 hex）
    var digest = String(ku9.md5(sha + seconds)).toUpperCase();    // ku9.md5 官方保证小写 hex，转大写
    return b64js('' + r + a + b + c + d + seconds) + digest;      // 内联标准 base64
}

// ============ 取 URL 的 pathname（不含 query）============
function getPathname(url) {
    var s = url.replace(/^https?:\/\/[^/]+/, '');
    var q = s.indexOf('?');
    if (q >= 0) s = s.substring(0, q);
    return s;
}

/* ============================================================
 * 纯 JS 大数运算（不依赖 BigInt，用于 RSA-2048 解密）
 * 大数以 16 位 limb 数组表示，低位在前；蒙哥马利乘法避免除法。
 * ============================================================ */
var BI_B = 65536;
var RSA_N_HEX = 'a66823899664e1b830a7a09587e38e4966d8a7921c22c2baa674afce6d8a01f2c30f5668cb0e76c428e24f8acf7d62760141c44dd9c184bce20c56e7872e99a123817d99b85f25c6619e5446ad0725a3136d3c4636c6620aec53c532581755030a89f129a66e3862c716abcaebc0c90c11737238b292c3657025626065602171601aa43adee42d3c276c4f8542b7086ba9a7e3a620cca7b476943b3fb27f6e044e9e1ceb84012dc4b67f02e2f640457faf2cf6b56ce8cacadef0a3fc035b1550168450a8476ad474cfd3c4cc13dfd44b7fc54f7416c7d83efcb3b8431b20a8d8c2da250bcdf086acab10a5732b81d510e90932c04156b4ce0b85e13497f3b967';
var RSA_D_HEX = '309c3e395c8216bff0129fa1dec2d61752205aff1f11f67180db9859c47ceaa9c85a6c230ba22b868cece35088e1374882807c4043aab8c456824546b8222045c6b1f68757a90fc75e4fda8d94d100291dad2cccd4066ab0872dc76eb7f604e2f10aafb4bb85fa19bccfbe1a7678e8220adcff1259f3ee796ce3b6d3b2f97c7b0116fce3877b14994f1ee91a5a55df17604c84329e2a276367892a544c0ba6ea377513270a77ed0ae982d03bb38ff0cb606dd31861e6318a1971a01069f74bb897d43c2c1275fd373f792104af81ac2946d7db5572646cd10911c9ffaec6ab3cebfbc0a8221b6b59167e2b68b99ff2e1ccffb7509ea6c46167bccf5178ac80bd';
var B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function biFromHex(hex) {
    var a = [], i;
    for (i = hex.length; i > 0; i -= 4) {
        a.push(parseInt(hex.substring(i > 4 ? i - 4 : 0, i), 16));
    }
    while (a.length > 1 && a[a.length - 1] === 0) a.pop();
    return a;
}
function biTrim(a) { while (a.length > 1 && a[a.length - 1] === 0) a.pop(); return a; }
function biCmp(a, b) {
    var x = biTrim(a.slice()), y = biTrim(b.slice());
    if (x.length !== y.length) return x.length < y.length ? -1 : 1;
    for (var i = x.length - 1; i >= 0; i--) {
        if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0) ? -1 : 1;
    }
    return 0;
}
function biSub(a, b) {
    var r = [], borrow = 0;
    for (var i = 0; i < a.length; i++) {
        var v = (a[i] || 0) - (b[i] || 0) - borrow;
        if (v < 0) { v += BI_B; borrow = 1; } else borrow = 0;
        r.push(v);
    }
    return biTrim(r);
}
function biMulSmall(a, s) {
    var r = [], carry = 0;
    for (var i = 0; i < a.length; i++) {
        var v = a[i] * s + carry;
        r.push(v % BI_B);
        carry = Math.floor(v / BI_B);
    }
    while (carry > 0) { r.push(carry % BI_B); carry = Math.floor(carry / BI_B); }
    return biTrim(r);
}
function biMul(a, b) {
    var r = [], i, j;
    for (i = 0; i < a.length + b.length; i++) r.push(0);
    for (i = 0; i < a.length; i++) {
        var carry = 0;
        for (j = 0; j < b.length; j++) {
            var v = r[i + j] + a[i] * b[j] + carry;
            r[i + j] = v % BI_B;
            carry = Math.floor(v / BI_B);
        }
        var k = i + b.length;
        while (carry > 0) {
            var v = r[k] + carry;
            r[k] = v % BI_B;
            carry = Math.floor(v / BI_B);
            k++;
        }
    }
    return biTrim(r);
}
function biMod(a, m) {
    var r = [], i;
    for (i = a.length - 1; i >= 0; i--) {
        r.unshift(a[i]);
        biTrim(r);
        if (biCmp(r, m) >= 0) {
            var lo = 0, hi = BI_B - 1;
            while (lo < hi) {
                var mid = Math.ceil((lo + hi) / 2);
                if (biCmp(biMulSmall(m, mid), r) <= 0) lo = mid; else hi = mid - 1;
            }
            r = biSub(r, biMulSmall(m, lo));
            while (biCmp(r, m) >= 0) r = biSub(r, m);
        }
    }
    return r;
}
function biInv2(a) {
    var x = 1;
    for (var i = 1; i < 16; i++) {
        if (Math.floor((a * x) / Math.pow(2, i)) % 2 === 1) x += Math.pow(2, i);
    }
    return x % BI_B;
}
function biMontMul(a, b, n, np, k) {
    var t = biMul(a, b), i, j;
    while (t.length < 2 * k + 2) t.push(0);
    for (i = 0; i < k; i++) {
        var m = (t[i] * np) % BI_B;
        if (m === 0) continue;
        var carry = 0;
        for (j = 0; j < k; j++) {
            var v = t[i + j] + m * n[j] + carry;
            t[i + j] = v % BI_B;
            carry = Math.floor(v / BI_B);
        }
        var idx = i + k;
        while (carry > 0) {
            var v = t[idx] + carry;
            t[idx] = v % BI_B;
            carry = Math.floor(v / BI_B);
            idx++;
        }
    }
    var r = t.slice(k);
    biTrim(r);
    while (biCmp(r, n) >= 0) r = biSub(r, n);
    return r;
}
function biToHex(a) {
    var s = '';
    for (var i = a.length - 1; i >= 0; i--) {
        var h = a[i].toString(16);
        while (h.length < 4) h = '0' + h;
        s += h;
    }
    return s.replace(/^0+/, '') || '0';
}
function b64ToHex(s) {
    var clean = s.replace(/[^A-Za-z0-9+/]/g, ''), bits = '', hex = '';
    for (var i = 0; i < clean.length; i++) {
        bits += ('000000' + B64C.indexOf(clean.charAt(i)).toString(2)).slice(-6);
    }
    for (var i = 0; i + 8 <= bits.length; i += 8) {
        hex += ('0' + parseInt(bits.substr(i, 8), 2).toString(16)).slice(-2);
    }
    return hex;
}

// R = B^128 mod n，R2 = R^2 mod n，均为固定常量（预先算好，避免运行时 128 次取模）
var RSA_R_HEX = '5997dc76699b1e47cf585f6a781c71b69927586de3dd3d45598b50319275fe0d3cf0a99734f1893bd71db07530829d89febe3bb2263e7b431df3a91878d1665edc7e826647a0da399e61abb952f8da5cec92c3b9c9399df513ac3acda7e8aafcf5760ed65991c79d38e95435143f36f3ee8c8dc74d6d3c9a8fda9d9f9a9fde8e9fe55bc5211bd2c3d893b07abd48f79456581c59df33584b896bc4c04d8091fbb161e3147bfed23b4980fd1d09bfba8050d3094a93173535210f5c03fca4eaafe97baf57b8952b8b302c3b33ec202bb4803ab08be93827c1034c47bce4df57273d25daf4320f795354ef5a8cd47e2aef16f6cd3fbea94b31f47a1ecb680c4699';
var RSA_R2_HEX = '1ac345a4abd582889af5876a16f86e2ef023f97eb2f1494faaa98218fea614fd32ad98295663371ed43718536fffd01e719b5c59d11429c3c6c8eac52eb1711010e5dff6f39da1b2aa9ff4a33ed361debf68f155f96581a38b4b0d372148e24de2defbda40873f93b445fe7fecc614b15777b294c0bc0c6f5c631f6bd15edfda180876f56821d77fa9e80a531b2608906a276691e2dfc9681e9ddd5849094bb4fb08cf5613c877660e544cbbf50e9dd716181fa9e53599153868a73ee45dd0a29d3e582df800c021d8b072410620e0c70e45e6d15756669b1955bb46a1568f6a313d00209f5bab91e17fa9e7c1c724870297bd1dce7ddd586a72d2c1cb0d0985';

// ============ RSA 解密统一入口：优先 BigInt，否则纯 JS ============
function rsaFast(b64) {
    if (typeof BigInt === 'function') {
        try { return rsaDecryptBigInt(b64); } catch (e) { /* 退回纯 JS */ }
    }
    return rsaDecrypt(b64);
}

function rsaDecryptBigInt(b64) {
    // 注意：全部用 BigInt(x) 调用形式，绝不使用 1n/0n 字面量。
    // 老引擎不支持 BigInt 时，字面量会导致整个脚本解析失败（什么提示都没有）。
    var ONE = BigInt(1), ZERO = BigInt(0), TWO = BigInt(2);
    var n = BigInt('0x' + RSA_N_HEX), d = BigInt('0x' + RSA_D_HEX);
    var c = BigInt('0x' + b64ToHex(b64));
    var m = ONE;
    c = c % n;
    while (d > ZERO) {
        if (d % TWO === ONE) m = m * c % n;
        d = d / TWO;
        c = c * c % n;
    }
    var hex = m.toString(16);
    while (hex.length < 512) hex = '0' + hex;
    if (hex.substr(0, 4) !== '0002') throw new Error('RSA padding 错误');
    var sep = -1;
    for (var i = 8; i < hex.length; i += 2) {
        if (hex.substr(i, 2) === '00') { sep = i; break; }
    }
    var out = '';
    for (i = sep + 2; i < hex.length; i += 2) {
        out += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return out;
}

function rsaDecrypt(b64) {
    var n = biFromHex(RSA_N_HEX), d = biFromHex(RSA_D_HEX), c = biFromHex(b64ToHex(b64));
    var k = n.length;
    var np = (BI_B - biInv2(n[0])) % BI_B;
    var R = biFromHex(RSA_R_HEX), R2 = biFromHex(RSA_R2_HEX);
    var resM = R, baseM = biMontMul(c, R2, n, np, k);
    for (i = 0; i < d.length; i++) {
        var limb = d[i];
        for (var bit = 0; bit < 16; bit++) {
            if (limb & 1) resM = biMontMul(resM, baseM, n, np, k);
            limb >>= 1;
            baseM = biMontMul(baseM, baseM, n, np, k);
        }
    }
    var m = biMontMul(resM, [1], n, np, k);
    var hex = biToHex(m);
    while (hex.length < 512) hex = '0' + hex;
    if (hex.substr(0, 4) !== '0002') throw new Error('RSA padding 错误');
    var sep = -1;
    for (i = 8; i < hex.length; i += 2) {
        if (hex.substr(i, 2) === '00') { sep = i; break; }
    }
    var out = '';
    for (i = sep + 2; i < hex.length; i += 2) {
        out += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return out;
}
  return typeof main === "function" ? main : null;
})();

// ==================== 天津 ====================
__KLHF_MODULES["天津"] = (function () {
/* ============================================================
 * 省份：天津
 * 来源：天津广播电视台 津云APP（WiseTV 签发协议）
 * 制作：
 * 制作日期：2026-12-02
 * 方案：酷9 普通 JS 版（纯JS加密链，不依赖 Nodejs/BigInt/内置哈希）
 * ------------------------------------------------------------
 * 用法：?id=tjws  (天津卫视)      ?id=tjxw  (天津新闻)
 *       ?id=tjwy  (天津文艺)      ?id=tjys  (天津影视)
 *       ?id=tjds  (天津都市)      ?id=tjty  (天津体育)
 *       ?id=tjjy  (天津教育)
 * ------------------------------------------------------------
 * 说明：参照酷9 JS 说明制作，供酷9APP 普通 JS 使用。
 * 从 Nodejs 版移植：原版依赖 require('crypto') 的 RSA/3DES，
 * 本版把整条加密链改成纯 JS 内联实现，Node 对照与真机协议均验证通过。
 *
 * 协议流程：
 *  1) POST /v3/fdl/crypt/getWise4PK 取 RSA 公钥（1024位，缓存1小时）
 *  2) 明文「包名|8位会话键|32位频道ID」按64字节分块 RSA-PKCS1 加密
 *     → base64 → 3DES-ECB(内置24字节密钥) → hex → 左移4字符
 *  3) POST /v3/fdl/crypt/getWise4Url 签发 → data.url
 *     右移4字符 → 3DES 解出内层hex → 会话键重复三遍再 3DES 解出入口
 *  4) 入口是 master，解析成 media 清单地址返回（不过期，长播不断流）
 *
 * 关键设计（对照辽宁 JS 的教训）：
 *  - RSA：纯 JS 大数（16位limb + 模幂），e=65537，不依赖 BigInt；
 *  - 3DES：纯 JS DES-ECB（EDE 顺序），与 Node crypto 逐字节一致；
 *  - base64/hex：内联标准实现，不依赖 ku9.encodeBase64（酷9QuickJS行为不标准）；
 *  - 公钥从接口实时解析，平台换密钥也无需改脚本；
 *  - CDN 三家轮换(live-tx/live2/live-bd)，UA 固定 okhttp/4.9.3（live2 绑UA）；
 *  - master 里的 media 地址可能是绝对路径或完整URL，joinUrl 统一处理。
 *
 * 感谢：full_ref/extractors/tianjin 逆向的 WiseTV 协议。
 * ============================================================ */

var BI_B=65536;
function biFromHex(hex){var a=[],i;for(i=hex.length;i>0;i-=4)a.push(parseInt(hex.substring(i>4?i-4:0,i),16));while(a.length>1&&a[a.length-1]===0)a.pop();return a;}
function biTrim(a){while(a.length>1&&a[a.length-1]===0)a.pop();return a;}
function biCmp(a,b){var x=biTrim(a.slice()),y=biTrim(b.slice());if(x.length!==y.length)return x.length<y.length?-1:1;for(var i=x.length-1;i>=0;i--){if((x[i]||0)!==(y[i]||0))return (x[i]||0)<(y[i]||0)?-1:1;}return 0;}
function biSub(a,b){var r=[],borrow=0;for(var i=0;i<a.length;i++){var v=(a[i]||0)-(b[i]||0)-borrow;if(v<0){v+=BI_B;borrow=1;}else borrow=0;r.push(v);}return biTrim(r);}
function biMulSmall(a,s){var r=[],carry=0;for(var i=0;i<a.length;i++){var v=a[i]*s+carry;r.push(v%BI_B);carry=Math.floor(v/BI_B);}while(carry>0){r.push(carry%BI_B);carry=Math.floor(carry/BI_B);}return biTrim(r);}
function biMul(a,b){var r=[],i,j;for(i=0;i<a.length+b.length;i++)r.push(0);for(i=0;i<a.length;i++){var carry=0;for(j=0;j<b.length;j++){var v=r[i+j]+a[i]*b[j]+carry;r[i+j]=v%BI_B;carry=Math.floor(v/BI_B);}var k=i+b.length;while(carry>0){var v=r[k]+carry;r[k]=v%BI_B;carry=Math.floor(v/BI_B);k++;}}return biTrim(r);}
function biMod(a,m){var r=[],i;for(i=a.length-1;i>=0;i--){r.unshift(a[i]);biTrim(r);if(biCmp(r,m)>=0){var lo=0,hi=BI_B-1;while(lo<hi){var mid=Math.ceil((lo+hi)/2);if(biCmp(biMulSmall(m,mid),r)<=0)lo=mid;else hi=mid-1;}r=biSub(r,biMulSmall(m,lo));while(biCmp(r,m)>=0)r=biSub(r,m);}}return r;}
function biShr1(a){var r=[],carry=0;for(var i=a.length-1;i>=0;i--){var v=(carry<<16)|a[i];r.unshift(v>>1);carry=v&1;}return biTrim(r);}
function biPowMod(base,exp,mod){var result=[1],b=biMod(base.slice(),mod),e=exp.slice();while(e.length>1||e[0]>0){if(e[0]&1)result=biMod(biMul(result,b),mod);e=biShr1(e);if(e.length>1||e[0]>0)b=biMod(biMul(b,b),mod);}return result;}
function biToHex(a){var s='';for(var i=a.length-1;i>=0;i--){var h=a[i].toString(16);while(h.length<4)h='0'+h;s+=h;}return s.replace(/^0+/,'')||'0';}
function biFromBytesBE(b){var hex='';for(var i=0;i<b.length;i++)hex+=('0'+b[i].toString(16)).slice(-2);return biFromHex(hex);}
function biToBytesBE(a,len){var hex=biToHex(a);while(hex.length<len*2)hex='0'+hex;var out=[];for(var i=0;i<hex.length;i+=2)out.push(parseInt(hex.substr(i,2),16));return out;}
var B64C='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64ToBytes(s){var clean=String(s).replace(/[^A-Za-z0-9+/]/g,''),out=[],i;for(i=0;i<clean.length;i+=4){var a=B64C.indexOf(clean.charAt(i)),b=B64C.indexOf(clean.charAt(i+1));var c=clean.charAt(i+2)==='='?-1:B64C.indexOf(clean.charAt(i+2));var d=clean.charAt(i+3)==='='?-1:B64C.indexOf(clean.charAt(i+3));var n=(a<<18)|(b<<12)|((c<0?0:c)<<6)|(d<0?0:d);out.push((n>>16)&255);if(c>=0)out.push((n>>8)&255);if(d>=0)out.push(n&255);}return out;}
function bytesToB64(bytes){var out='',i;for(i=0;i<bytes.length;i+=3){var a=bytes[i],b=i+1<bytes.length?bytes[i+1]:-1,c=i+2<bytes.length?bytes[i+2]:-1;var n=(a<<16)|((b<0?0:b)<<8)|(c<0?0:c);out+=B64C[(n>>18)&63]+B64C[(n>>12)&63];out+=(b<0?'=':B64C[(n>>6)&63]);out+=(c<0?'=':B64C[n&63]);}return out;}
function strToBytes(s){var out=[],i;for(i=0;i<s.length;i++)out.push(s.charCodeAt(i)&255);return out;}
function bytesToStr(b){var s='';for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return s;}
function bytesToHex(b){var s='';for(var i=0;i<b.length;i++)s+=('0'+b[i].toString(16)).slice(-2);return s;}
function hexToBytes(h){var s=String(h).replace(/[^0-9a-f]/gi,''),out=[];for(var i=0;i+1<s.length;i+=2)out.push(parseInt(s.substr(i,2),16));return out;}
var IP=[58,50,42,34,26,18,10,2,60,52,44,36,28,20,12,4,62,54,46,38,30,22,14,6,64,56,48,40,32,24,16,8,57,49,41,33,25,17,9,1,59,51,43,35,27,19,11,3,61,53,45,37,29,21,13,5,63,55,47,39,31,23,15,7];
var FP=[40,8,48,16,56,24,64,32,39,7,47,15,55,23,63,31,38,6,46,14,54,22,62,30,37,5,45,13,53,21,61,29,36,4,44,12,52,20,60,28,35,3,43,11,51,19,59,27,34,2,42,10,50,18,58,26,33,1,41,9,49,17,57,25];
var EE=[32,1,2,3,4,5,4,5,6,7,8,9,8,9,10,11,12,13,12,13,14,15,16,17,16,17,18,19,20,21,20,21,22,23,24,25,24,25,26,27,28,29,28,29,30,31,32,1];
var PP=[16,7,20,21,29,12,28,17,1,15,23,26,5,18,31,10,2,8,24,14,32,27,3,9,19,13,30,6,22,11,4,25];
var PC1=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4];
var PC2=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32];
var SHIFT=[1,1,2,2,2,2,2,2,1,2,2,2,2,2,2,1];
var SBOX=[[14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7,0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8,4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0,15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13],[15,1,8,14,6,11,3,4,9,7,2,13,12,0,5,10,3,13,4,7,15,2,8,14,12,0,1,10,6,9,11,5,0,14,7,11,10,4,13,1,5,8,12,6,9,3,2,15,13,8,10,1,3,15,4,2,11,6,7,12,0,5,14,9],[10,0,9,14,6,3,15,5,1,13,12,7,11,4,2,8,13,7,0,9,3,4,6,10,2,8,5,14,12,11,15,1,13,6,4,9,8,15,3,0,11,1,2,12,5,10,14,7,1,10,13,0,6,9,8,7,4,15,14,3,11,5,2,12],[7,13,14,3,0,6,9,10,1,2,8,5,11,12,4,15,13,8,11,5,6,15,0,3,4,7,2,12,1,10,14,9,10,6,9,0,12,11,7,13,15,1,3,14,5,2,8,4,3,15,0,6,10,1,13,8,9,4,5,11,12,7,2,14],[2,12,4,1,7,10,11,6,8,5,3,15,13,0,14,9,14,11,2,12,4,7,13,1,5,0,15,10,3,9,8,6,4,2,1,11,10,13,7,8,15,9,12,5,6,3,0,14,11,8,12,7,1,14,2,13,6,15,0,9,10,4,5,3],[12,1,10,15,9,2,6,8,0,13,3,4,14,7,5,11,10,15,4,2,7,12,9,5,6,1,13,14,0,11,3,8,9,14,15,5,2,8,12,3,7,0,4,10,1,13,11,6,4,3,2,12,9,5,15,10,11,14,1,7,6,0,8,13],[4,11,2,14,15,0,8,13,3,12,9,7,5,10,6,1,13,0,11,7,4,9,1,10,14,3,5,12,2,15,8,6,1,4,11,13,12,3,7,14,10,15,6,8,0,5,9,2,6,11,13,8,1,4,10,7,9,5,0,15,14,2,3,12],[13,2,8,4,6,15,11,1,10,9,3,14,5,0,12,7,1,15,13,8,10,3,7,4,12,5,6,11,0,14,9,2,7,11,4,1,9,12,14,2,0,6,10,13,15,3,5,8,2,1,14,7,4,10,8,13,15,12,9,0,3,5,6,11]];
function permute(bits,table){var out=[],i;for(i=0;i<table.length;i++)out.push(bits[table[i]-1]);return out;}
function bytesToBits(b){var out=[],i,j;for(i=0;i<b.length;i++)for(j=7;j>=0;j--)out.push((b[i]>>j)&1);return out;}
function bitsToBytes(bits){var out=[],i,j,v;for(i=0;i<bits.length;i+=8){v=0;for(j=0;j<8;j++)v=(v<<1)|bits[i+j];out.push(v);}return out;}
function desSubkeys(kb){var bits=bytesToBits(kb),pc1=permute(bits,PC1),c=pc1.slice(0,28),d=pc1.slice(28),keys=[],r;for(r=0;r<16;r++){var sh=SHIFT[r];c=c.slice(sh).concat(c.slice(0,sh));d=d.slice(sh).concat(d.slice(0,sh));keys.push(permute(c.concat(d),PC2));}return keys;}
function feistel(R,k){var e=permute(R,EE),x=[],i;for(i=0;i<48;i++)x.push(e[i]^k[i]);var out=[];for(i=0;i<8;i++){var six=x.slice(i*6,i*6+6),row=(six[0]<<1)|six[5],col=(six[1]<<3)|(six[2]<<2)|(six[3]<<1)|six[4],v=SBOX[i][row*16+col];out.push((v>>3)&1,(v>>2)&1,(v>>1)&1,v&1);}return permute(out,PP);}
function desBlock(block,keys,decrypt){var bits=permute(bytesToBits(block),IP),L=bits.slice(0,32),R=bits.slice(32),ks=decrypt?keys.slice().reverse():keys,r;for(r=0;r<16;r++){var f=feistel(R,ks[r]),tmp=L;L=R;R=tmp.map(function(x,i){return x^f[i];});}return bitsToBytes(permute(R.concat(L),FP));}
function make3Keys(kb){return [desSubkeys(kb.slice(0,8)),desSubkeys(kb.slice(8,16)),desSubkeys(kb.slice(16,24))];}
function tdesEncB(b,k){return desBlock(desBlock(desBlock(b,k[0],false),k[1],true),k[2],false);}
function tdesDecB(b,k){return desBlock(desBlock(desBlock(b,k[2],true),k[1],false),k[0],true);}
function tdesEnc(data,kb){var k=make3Keys(kb),pad=8-(data.length%8),d=data.concat([]),i;for(i=0;i<pad;i++)d.push(pad);var out=[];for(i=0;i<d.length;i+=8)out=out.concat(tdesEncB(d.slice(i,i+8),k));return out;}
function tdesDec(data,kb){var k=make3Keys(kb),out=[],i;for(i=0;i<data.length;i+=8)out=out.concat(tdesDecB(data.slice(i,i+8),k));var pad=out[out.length-1];if(pad>0&&pad<=8)out=out.slice(0,out.length-pad);return out;}
function rsaEnc(plain,nHex,eHex,chunk){var n=biFromHex(nHex),e=biFromHex(eHex),k=n.length*2,out=[],off=0;while(off<plain.length){var ch=plain.slice(off,off+chunk);off+=ch.length;var psLen=k-3-ch.length,em=[0,2];while(em.length<2+psLen){var rb=Math.floor(Math.random()*256);if(rb===0)continue;em.push(rb);}em.push(0);em=em.concat(ch);out=out.concat(biToBytesBE(biPowMod(biFromBytesBE(em),e,n),k));}return out;}
function parsePem(pem){var der=b64ToBytes(pem.replace(/-----[^-]+-----/g,'').replace(/\s+/g,'')),nBytes=null,i;for(i=0;i<der.length-4;i++){if(der[i]===0x02&&der[i+1]===0x81&&der[i+2]===0x81&&i+3+129<=der.length){nBytes=der.slice(i+3,i+3+129);if(nBytes[0]===0)nBytes=nBytes.slice(1);break;}}return {n:bytesToHex(nBytes),e:'010001'};}
function rotateHex(v,forward){return forward?v.slice(4)+v.slice(0,4):v.slice(-4)+v.slice(0,-4);}

/* ============ 天津 WiseTV 协议主函数 ============ */
var TJ_API_HOST = 'jyapi2.wisetv.com.cn';
var TJ_API_PORT = 8684;
var TJ_UA = 'okhttp/4.9.3';
var TJ_BUNDLE_ID = 'cn.com.enorth.jinyun';
var TJ_AK = 'HyQuy347BBv9En+0VZ8ToA==';
var TJ_SK = 'CQNRW8hsdrKKwHr1ofFgdw==';
var TJ_CIPHER_KEY = '298826ae269c0ba92bc6b7fb';

var TJ_CHANNELS = {
    'tjws': '30001110000000000000000000000698', // 天津卫视
    'tjxw': '30001110000000000000000000000699', // 天津新闻
    'tjwy': '30001110000000000000000000000700', // 天津文艺
    'tjys': '30001110000000000000000000000701', // 天津影视
    'tjds': '30001110000000000000000000000702', // 天津都市
    'tjty': '30001110000000000000000000000692', // 天津体育
    'tjjy': '30001110000000000000000000000693'  // 天津教育
};

var TJ_DEVICE_ID = '';
(function () {
    for (var i = 0; i < 16; i++) TJ_DEVICE_ID += '0123456789abcdef'[Math.floor(Math.random() * 16)];
})();

function tjParseResp(r) {
    if (r === null || r === undefined) return null;
    if (typeof r === 'string') { try { return JSON.parse(r); } catch (e) { return null; } }
    if (typeof r === 'object') {
        if (typeof r.body === 'string') { try { return JSON.parse(r.body); } catch (e) {} }
        return r;
    }
    return null;
}

function tjApiHeaders() {
    return {
        'ak': TJ_AK, 'sk': TJ_SK, 'authorization': '',
        'imei': TJ_DEVICE_ID, 'x-appcode': '1', 'x-appversion': '1.0',
        'x-bindarea': '', 'x-bindcp': '', 'x-bindid': '',
        'x-deviceid': TJ_DEVICE_ID, 'x-phoneno': '',
        'x-phonever': 'sdk_gphone_arm64', 'x-platform': 'Android',
        'x-sysver': '11', 'x-userid': '', 'User-Agent': TJ_UA,
        'content-type': 'application/x-www-form-urlencoded'
    };
}

function tjPostApi(path, body) {
    var url = 'https://' + TJ_API_HOST + ':' + TJ_API_PORT + '/v3' + path;
    var resp = ku9.post(url, tjApiHeaders(), body || '');
    var data = tjParseResp(resp);
    if (!data || Number(data.code) !== 200) {
        throw new Error('WiseTV接口失败(' + path + '): ' + (data ? (data.message || data.code) : '无返回'));
    }
    return data;
}

// 缓存公钥到进程内（1小时）
var tjCachedKey = null;
var tjCachedAt = 0;
function tjGetPublicKey() {
    if (tjCachedKey && Date.now() - tjCachedAt < 3600000) return tjCachedKey;
    var data = tjPostApi('/fdl/crypt/getWise4PK');
    var pem = String(data.data || '');
    if (pem.indexOf('BEGIN PUBLIC KEY') < 0) throw new Error('公钥接口未返回有效公钥');
    var keys = parsePem(pem);
    tjCachedKey = keys;
    tjCachedAt = Date.now();
    return keys;
}

// URL 拼接：绝对路径 / 相对路径 / 完整URL
function tjJoinUrl(base, ref) {
    ref = String(ref || '').trim();
    if (/^https?:\/\//i.test(ref)) return ref;
    var m = String(base).match(/^([a-z]+:\/\/[^/]+)(\/.*)?$/i);
    if (!m) return ref;
    var origin = m[1];
    if (ref.charAt(0) === '/') return origin + ref;
    var basePath = m[2] || '/';
    var dir = basePath.replace(/\/[^/]*$/, '/');
    return origin + dir + ref;
}

// master → media playlist（媒体清单不过期，入口签名10分钟后403）
function tjToMediaPlaylist(entryUrl) {
    var text = String(ku9.get(entryUrl, { 'User-Agent': TJ_UA }) || '');
    if (text.indexOf('#EXT-X-STREAM-INF') < 0) return entryUrl; // 已是媒体清单
    var lines = text.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
        if (lines[i].indexOf('#EXT-X-STREAM-INF') < 0) continue;
        for (var j = i + 1; j < lines.length; j++) {
            var u = lines[j].trim();
            if (u && u.charAt(0) !== '#') return tjJoinUrl(entryUrl, u);
        }
    }
    return entryUrl;
}

function main(item) {
    var u = String(item.url || '');
    // 与辽宁版一致：优先取 URL 的 ?id=，避免酷9传入的 item.id 覆盖频道
    var id = '';
    try { id = String(ku9.getQuery(u, 'id') || ''); } catch (e) { id = ''; }
    if (!id) { var m = u.match(/[?&]id=([^&]+)/); if (m) id = decodeURIComponent(m[1]); }
    if (!id && u.indexOf('=') >= 0) id = u.split('=').pop();
    if (!id) id = item.id || 'tjws';
    id = String(id).toLowerCase();

    var channelId = TJ_CHANNELS[id];
    if (!channelId) return { url: '', msg: '未知天津频道: ' + id + '，可用: tjws,tjxw,tjwy,tjys,tjds,tjty,tjjy' };

    try {
        // 1. 公钥
        var keys = tjGetPublicKey();
        // 2. 会话键（8位hex）
        var session = '';
        for (var i = 0; i < 8; i++) session += '0123456789abcdef'[Math.floor(Math.random() * 16)];
        // 3. 明文 → RSA → base64 → 3DES → hex → 左移4
        var plain = TJ_BUNDLE_ID + '|' + session + '|' + channelId;
        var rsa = rsaEnc(strToBytes(plain), keys.n, keys.e, 64);
        var b64 = bytesToB64(rsa);
        var enc3 = tdesEnc(strToBytes(b64), strToBytes(TJ_CIPHER_KEY));
        var paraBody = rotateHex(bytesToHex(enc3), true);
        // 4. 签发
        var signed = tjPostApi('/fdl/crypt/getWise4Url', 'wise4ParaBody=' + encodeURIComponent(paraBody));
        var signedUrl = String(signed.data && signed.data.url || '');
        if (!signedUrl) throw new Error('签发未返回地址');
        // 5. 双层3DES解密
        var hex1 = rotateHex(signedUrl, false);
        var innerHex = bytesToStr(tdesDec(hexToBytes(hex1), strToBytes(TJ_CIPHER_KEY)));
        var entry = bytesToStr(tdesDec(hexToBytes(innerHex), strToBytes(session + session + session)));
        if (!/^https?:\/\//i.test(entry)) throw new Error('签发的不是播放地址: ' + entry.slice(0, 60));
        // 6. master → media
        var media = tjToMediaPlaylist(entry);
        return {
            url: media,
            headers: { 'User-Agent': TJ_UA },
            msg: '天津' + id + ' OK'
        };
    } catch (e) {
        return { url: '', msg: '天津直播获取失败: ' + (e && e.message ? e.message : e) };
    }
}
  return typeof main === "function" ? main : null;
})();

// ==================== 北京 ====================
// 凭证机制：脚本内置 000 假值，usid 由 TXT「北京卫视」行 &usid= 传入并缓存。
__KLHF_MODULES["北京"] = (function () {
/* ============================================================
 * 名称：北京时间（btime.com）直播解析 — 改造版
 * 原始：bjtime2.js（Doubebly，2026/4/4）
 * 改造：   改造日期：2026-12-02
 * ------------------------------------------------------------
 * 用法：http://A/ku9/js/北京.js?id=<频道gid>
 * 频道 gid 见配套 北京.txt（如北京卫视 573ib1kp5nk92irinpumbo9krlb）
 *
 * 从原版修掉的问题：
 *  1) 缓存 30 分钟 → 50 秒：签发地址的 txTime 只有约 60 秒有效，
 *     旧版缓存到期后必然拿着过期地址去请求，直接 403；
 *  2) Referer 根路径 → 完整页面路径 /btv/btvsy_index：
 *     电视台专用 CDN（brtv-play.v.btime.com）校验完整 Referer 路径；
 *  3) 增加 errno 判断：401 返回明确提示「Cookie/usid 已失效」，
 *     不再静默返回空地址让人以为是网络问题；
 *  4) parseResp 兼容 JSON 字符串 / 已解析对象 / {body:...} 包装，
 *     避免酷9不同内核返回格式差异导致 JSON.parse 抛错；
 *  5) 内联标准 base64 解码，不依赖 ku9.decodeBase64
 *     （酷9 QuickJS 的内置 base64 行为可能不标准）；
 *  6) 去掉 console.log，所有异常以 msg 返回，不中断播放流程。
 *
 * usid 自动更新机制（2026-12-02 追加）：
 *  1) 每次请求都检查 errno，401 即判定 usid 过期并给出明确提示；
 *  2) usid 是登录态 Cookie，酷9读不到浏览器 Cookie，官网也不匿名下发，
 *     所以新值需人工从浏览器 F12 → Application/Cookie 复制一次；
 *  3) 复制后只需把 TXT 里「北京卫视」那行末尾的 &usid= 换成新值，点播一次，
 *     脚本自动写入 90 天缓存，之后所有频道都用新 usid——
 *     不用改脚本文件，也不用重新打包 APK。
 * ============================================================ */

// 默认凭证固定为失效假值：usid 只从 TXT 北京卫视行的 &usid= 传入，
// 由脚本写入 90 天缓存供全频道使用——脚本内不存真实凭证，避免写死过期值。
var BTIME_COOKIE_DEFAULT = 'usid=00000000000000000000000000000000; lf=1';
var BTIME_USID_CACHE_KEY = 'btime_usid_v1';
var BTIME_PAGE = 'https://www.btime.com/btv/btvsy_index';
var BTIME_ORIGIN = 'https://www.btime.com';
var BTIME_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36';
var BTIME_SECRET = 'TtJSg@2g*$K4PjUH';

var BT_B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function btB64ToStr(s) {
    var clean = String(s || '').replace(/[^A-Za-z0-9+/=]/g, ''), out = [], i;
    for (i = 0; i < clean.length; i += 4) {
        var a = BT_B64C.indexOf(clean.charAt(i));
        var b = BT_B64C.indexOf(clean.charAt(i + 1));
        var c = clean.charAt(i + 2) === '=' ? -1 : BT_B64C.indexOf(clean.charAt(i + 2));
        var d = clean.charAt(i + 3) === '=' ? -1 : BT_B64C.indexOf(clean.charAt(i + 3));
        if (a < 0 || b < 0) continue;
        var n = (a << 18) | (b << 12) | ((c < 0 ? 0 : c) << 6) | (d < 0 ? 0 : d);
        out.push(String.fromCharCode((n >> 16) & 255));
        if (c >= 0) out.push(String.fromCharCode((n >> 8) & 255));
        if (d >= 0) out.push(String.fromCharCode(n & 255));
    }
    return out.join('');
}

// 优先用通过 ?usid= 更新并缓存的值，没有则用内置默认值
function btGetCookie() {
    var custom = '';
    try { custom = String(ku9.getCache(BTIME_USID_CACHE_KEY) || ''); } catch (e) {}
    return custom || BTIME_COOKIE_DEFAULT;
}

// 凭证指纹：usid 变化时播放地址缓存 key 随之变化，旧地址不会串用
function btHash(s) {
    var h = 5381, i;
    for (i = 0; i < String(s).length; i++) h = ((h << 5) + h + String(s).charCodeAt(i)) >>> 0;
    return h.toString(36);
}

function btParseResp(r) {
    if (r === null || r === undefined) return null;
    if (typeof r === 'string') { try { return JSON.parse(r); } catch (e) { return null; } }
    if (typeof r === 'object') {
        if (typeof r.body === 'string') { try { return JSON.parse(r.body); } catch (e) {} }
        return r;
    }
    return null;
}

// 兼容原版的「反转 + 双层 base64」，也兼容明文 http 地址
function btDecodeStream(v) {
    var s = String(v || '').trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (s.indexOf('//') === 0) return 'https:' + s;
    var rev = s.split('').reverse().join('');
    var once = btB64ToStr(rev);
    var twice = btB64ToStr(once);
    if (/^https?:\/\//i.test(twice)) return twice;
    if (/^https?:\/\//i.test(once)) return once;
    return '';
}

function main(item) {
    var r = {
        url: '',
        headers: {
            'User-Agent': BTIME_UA,
            'Referer': BTIME_PAGE,
            'Origin': BTIME_ORIGIN
        },
        player: 3,
        msg: ''
    };
    var uri = String((item && item.url) || '');
    var pid = '';
    try { pid = String(ku9.getQuery(uri, 'id') || ''); } catch (e) { pid = ''; }
    if (!pid) { var m = uri.match(/[?&]id=([^&]+)/); if (m) pid = decodeURIComponent(m[1]); }
    if (!pid && item && item.id) pid = String(item.id);
    if (!pid) { r.msg = '缺少频道 id 参数'; return r; }

    // 支持通过 URL 参数 ?usid=xxx 更新凭证：写入长期缓存，全频道生效
    var newUsid = '';
    try { newUsid = String(ku9.getQuery(uri, 'usid') || ''); } catch (e) { newUsid = ''; }
    if (!newUsid) { var um = uri.match(/[?&]usid=([^&]+)/); if (um) newUsid = decodeURIComponent(um[1]); }
    if (newUsid && /^[A-Za-z0-9]{16,64}$/.test(newUsid)) {
        try { ku9.setCache(BTIME_USID_CACHE_KEY, 'usid=' + newUsid + '; lf=1', 90 * 24 * 3600 * 1000); } catch (e) {}
    }
    var cookie = btGetCookie();

    var cacheKey = 'btime_' + pid + '_' + btHash(cookie);
    try {
        var cached = ku9.getCache(cacheKey);
        if (cached) { r.url = String(cached); r.msg = '北京时间（缓存）'; return r; }
    } catch (e) {}

    try {
        var t = Math.round(Date.now() / 1000).toString();
        var t2 = Date.now().toString();
        var sign = String(ku9.md5(pid + '151' + t + BTIME_SECRET)).toLowerCase().slice(0, 8);
        var api = 'https://pc.api.btime.com/video/play?from=pc&id=' + pid +
                  '&type_id=151&timestamp=' + t + '&sign=' + sign + '&_=' + t2;
        var headers = {
            'User-Agent': BTIME_UA,
            'Referer': BTIME_PAGE,
            'Origin': BTIME_ORIGIN,
            'Accept': '*/*',
            'Cookie': cookie
        };
        var data = btParseResp(ku9.get(api, headers));
        if (!data) { r.msg = '北京时间接口无返回'; return r; }
        if (Number(data.errno) !== 0) {
            if (Number(data.errno) === 401) {
                try { ku9.setCache(BTIME_USID_CACHE_KEY, '', 1); } catch (e) {}
                r.msg = '北京时间 usid 已过期：F12 复制新 usid，更新 TXT「北京卫视」行末尾的 &usid= 后点播一次';
                return r;
            }
            r.msg = '北京时间接口错误: ' + (data.errmsg || ('errno=' + data.errno));
            return r;
        }
        var streams = data.data && data.data.video_stream;
        var raw = '';
        if (Array.isArray(streams) && streams.length) {
            var s0 = streams[0];
            raw = typeof s0 === 'string' ? s0 : (s0 && (s0.stream_url || s0.url) || '');
        } else if (typeof streams === 'string') {
            raw = streams;
        }
        var playUrl = btDecodeStream(raw);
        if (!playUrl) { r.msg = '北京时间未返回有效播放地址'; return r; }
        // 签名地址约 60 秒有效，缓存必须小于它
        try { ku9.setCache(cacheKey, playUrl, 50000); } catch (e) {}
        r.url = playUrl;
        r.msg = '北京时间 OK';
        return r;
    } catch (e) {
        r.msg = '北京时间解析失败: ' + (e && e.message ? e.message : e);
        return r;
    }
}
  return typeof main === "function" ? main : null;
})();

// ==================== 央视频（yangshipin.cn 央视直播） ====================
__KLHF_MODULES["央视频"] = (function () {
/* ============================================================
 * 平台：央视频 yangshipin.cn/tv/home（央视 1-17、5+、4K/8K、CGTN、剧场、教育）
 * 方案：bkliveinfo 接口实时取流 + cKey 签名（TEA + 校验和 + 异或）
 * 说明：官网接口每次播放实时换签，非静态直链；返回的 m3u8 可直接播
 *       （实测分片不校验 UA/Referer，稳妥起见仍带 okhttp UA）。
 ============================================================ */

function main(item) {
    var API = 'https://bkliveinfo.ysp.cctv.cn/';
    var PLATFORM = 4330403;
    var APPVER = 'V8.22.1035.3031';
    var UA = 'okhttp/3.14.9';
    var REFERER = 'https://live.cctv.cn/';

    // id -> [cnlid, livepid, 清晰度]
    var CHANNELS = {
        'cctv1':   ['2024078201', '600001859', 'fhd'],
        'cctv2':   ['2024075401', '600001800', 'fhd'],
        'cctv3':   ['2024068501', '600001801', 'fhd'],
        'cctv4':   ['2029797101', '600001814', 'fhd'],
        'cctv5':   ['2024078401', '600001818', 'fhd'],
        'cctv5p':  ['2024078001', '600001817', 'fhd'],
        'cctv6':   ['2013693901', '600108442', 'fhd'],
        'cctv7':   ['2024072001', '600004092', 'fhd'],
        'cctv8':   ['2029793001', '600001803', 'fhd'],
        'cctv9':   ['2024078601', '600004078', 'fhd'],
        'cctv10':  ['2024078701', '600001805', 'fhd'],
        'cctv11':  ['2027248701', '600001806', 'fhd'],
        'cctv12':  ['2027248801', '600001807', 'fhd'],
        'cctv13':  ['2029797201', '600001811', 'fhd'],
        'cctv14':  ['2027248901', '600001809', 'fhd'],
        'cctv15':  ['2027249001', '600001815', 'fhd'],
        'cctv16':  ['2027249101', '600098637', 'fhd'],
        'cctv17':  ['2027249401', '600001810', 'fhd'],
        'cctv4k':  ['2029810301', '600002264', 'fhd'],
        'cctv8k':  ['2026774101', '600156816', 'fhd'],
        'cctv164k':['2027249301', '600099502', 'fhd'],
        'cgtn':    ['2024181701', '600014550', 'fhd'],
        'cgtnfr':  ['2024181801', '600084704', 'fhd'],
        'cgtnru':  ['2024181901', '600084758', 'fhd'],
        'cgtnar':  ['2024182001', '600084782', 'fhd'],
        'cgtnes':  ['2024182101', '600084744', 'fhd'],
        'cgtndoc': ['2024182301', '600084781', 'fhd'],
        'fyjc':    ['2025637103', '600099658', 'shd'],
        'dyjc':    ['2026874203', '600099655', 'shd'],
        'hjjc':    ['2026874303', '600099620', 'shd'],
        'cetv1':   ['2022823801', '600171827', 'fhd'],
        'guoxue':  ['2029360403', '600213139', 'fhd'],
        'bjws': ['2024052703', '600002309', 'fhd'],
        'jsws': ['2024171103', '600002521', 'fhd'],
        'dfws': ['2024054503', '600002483', 'fhd'],
        'zjws': ['2024054703', '600002520', 'fhd'],
        'hnws': ['2024054803', '600002475', 'fhd'],
        'hbws': ['2024171203', '600002508', 'fhd'],
        'gdws': ['2024060903', '600002485', 'fhd'],
        'gxws': ['2024060703', '600002509', 'fhd'],
        'hljws': ['2029797003', '600002498', 'fhd'],
        'hainanws': ['2024055603', '600002506', 'fhd'],
        'cqws': ['2024061103', '600002531', 'fhd'],
        'szws': ['2024061303', '600002481', 'fhd'],
        'scws': ['2024061403', '600002516', 'fhd'],
        'henanws': ['2029797303', '600002525', 'fhd'],
        'dnws': ['2024061503', '600002484', 'fhd'],
        'gzws': ['2024061603', '600002490', 'fhd'],
        'jxws': ['2024061703', '600002503', 'fhd'],
        'lnws': ['2024171303', '600002505', 'fhd'],
        'ahws': ['2024171403', '600002532', 'fhd'],
        'hebws': ['2024171503', '600002493', 'fhd'],
        'sdws': ['2029787903', '600002513', 'fhd'],
        'tjws': ['2019927003', '600152137', 'fhd'],
        'jlws': ['2025561503', '600190405', 'fhd'],
        'saxws': ['2029795103', '600190400', 'fhd'],
        'nxws': ['2025608503', '600190737', 'fhd'],
        'nmgws': ['2025561203', '600190401', 'fhd'],
        'ynws': ['2025561303', '600190402', 'fhd'],
        'shanxiws': ['2025560803', '600190407', 'fhd'],
        'qhws': ['2025559103', '600190406', 'fhd'],
        'xizangws': ['2025558003', '600190403', 'fhd'],
        'xjws': ['2019927403', '600152138', 'fhd']
    };

    var CK_TEA = [0x59, 0xb2, 0xf7, 0xcf, 0x72, 0x5e, 0xf4, 0x3c, 0x34, 0xfd, 0xd7, 0xc1, 0x23, 0x41, 0x1e, 0xd3];
    var CK_GTEA = [0x11, 0x0D, 0xBE, 0xC1, 0x0C, 0x23, 0xE7, 0xD2, 0xE5, 0x6A, 0x1C, 0xAD, 0x69, 0x14, 0xEF, 0x1B];
    var CK_XOR = [0x84, 0x2e, 0xed, 0x08, 0xf0, 0x66, 0xe6, 0xea, 0x48, 0xb4, 0xca, 0xa9, 0x91, 0xed, 0x6f, 0xf3];
    var CK_GXOR = [0xb3, 0xc9, 0x53, 0xa0, 0x69, 0x13, 0xad, 0x4d];

    function fail(msg) { return {url: '', msg: msg}; }

    // ---------- 字节工具 ----------
    function rndByte() { return Math.floor(Math.random() * 256) & 0xff; }

    function randHex(n) {
        var s = '';
        for (var i = 0; i < n; i++) {
            var b = rndByte();
            s += (b < 16 ? '0' : '') + b.toString(16);
        }
        return s;
    }

    function hexToBytes(h) {
        var a = [];
        for (var i = 0; i < h.length; i += 2) a.push(parseInt(h.substr(i, 2), 16));
        return a;
    }

    function u32be(v) {
        v = v >>> 0;
        return [(v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff];
    }

    function strBytes(s) {
        var a = [];
        for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i) & 0xff);
        return a;
    }

    function lp(s) {
        var d = strBytes(String(s));
        return [(d.length >>> 8) & 0xff, d.length & 0xff].concat(d);
    }

    function xorBytes(buf, key, mask) {
        var a = [];
        for (var i = 0; i < buf.length; i++) a.push((buf[i] ^ key[i & mask]) & 0xff);
        return a;
    }

    // 校验和：v = (0x83*v + b) & 0x7fffffff
    function cksum(buf) {
        var v = 0;
        for (var i = 0; i < buf.length; i++) v = (0x83 * v + buf[i]) & 0x7fffffff;
        return v;
    }

    // 16 轮 TEA，原地加密 8 字节块
    function teaBlk(blk, off, key) {
        var y = blk[off] * 16777216 + blk[off + 1] * 65536 + blk[off + 2] * 256 + blk[off + 3];
        var z = blk[off + 4] * 16777216 + blk[off + 5] * 65536 + blk[off + 6] * 256 + blk[off + 7];
        var k0 = key[0] * 16777216 + key[1] * 65536 + key[2] * 256 + key[3];
        var k1 = key[4] * 16777216 + key[5] * 65536 + key[6] * 256 + key[7];
        var k2 = key[8] * 16777216 + key[9] * 65536 + key[10] * 256 + key[11];
        var k3 = key[12] * 16777216 + key[13] * 65536 + key[14] * 256 + key[15];
        var s = 0;
        for (var i = 0; i < 16; i++) {
            s = (s + 0x9e3779b9) >>> 0;
            y = (y + (((((z << 4) >>> 0) + k0) ^ ((z + s) >>> 0) ^ (((z >>> 5) >>> 0) + k1)) >>> 0)) >>> 0;
            z = (z + (((((y << 4) >>> 0) + k2) ^ ((y + s) >>> 0) ^ (((y >>> 5) >>> 0) + k3)) >>> 0)) >>> 0;
        }
        blk[off] = (y >>> 24) & 0xff;
        blk[off + 1] = (y >>> 16) & 0xff;
        blk[off + 2] = (y >>> 8) & 0xff;
        blk[off + 3] = y & 0xff;
        blk[off + 4] = (z >>> 24) & 0xff;
        blk[off + 5] = (z >>> 16) & 0xff;
        blk[off + 6] = (z >>> 8) & 0xff;
        blk[off + 7] = z & 0xff;
    }

    // TEA-CBC 打包
    function teaPkt(data, key) {
        var pad = (8 - ((data.length + 10) % 8)) % 8;
        var plain = [(rndByte() & 0xf8) | pad];
        for (var i = 0; i < pad; i++) plain.push(rndByte());
        plain.push(rndByte());
        plain.push(rndByte());
        plain = plain.concat(data);
        for (var j = 0; j < 7; j++) plain.push(0);

        var out = [];
        var pp = [0, 0, 0, 0, 0, 0, 0, 0];   // 上一块明文
        var pc = [0, 0, 0, 0, 0, 0, 0, 0];   // 上一块密文
        for (var off = 0; off < plain.length; off += 8) {
            var mixed = [];
            for (var m = 0; m < 8; m++) mixed.push((plain[off + m] ^ pc[m]) & 0xff);
            var enc = mixed.slice();
            teaBlk(enc, 0, key);
            for (var n = 0; n < 8; n++) {
                out.push((enc[n] ^ pp[n]) & 0xff);
            }
            pp = mixed;
            pc = out.slice(out.length - 8);
        }
        return out;
    }

    function b64url(bytes) {
        var tbl = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        var s = '';
        for (var i = 0; i < bytes.length; i += 3) {
            var b0 = bytes[i], b1 = (i + 1 < bytes.length) ? bytes[i + 1] : 0, b2 = (i + 2 < bytes.length) ? bytes[i + 2] : 0;
            var n = b0 * 65536 + b1 * 256 + b2;
            s += tbl.charAt((n >>> 18) & 63) + tbl.charAt((n >>> 12) & 63);
            s += (i + 1 < bytes.length) ? tbl.charAt((n >>> 6) & 63) : '=';
            s += (i + 2 < bytes.length) ? tbl.charAt(n & 63) : '=';
        }
        return s.replace(/\+/g, '_').replace(/\//g, '-').replace(/=/g, '');
    }

    function tail(v) {
        var t = String(v);
        return t.length >= 5 ? t.substr(t.length - 5) : '';
    }

    // 二次校验串
    function ckGuard(ts, guid) {
        var body = u32be(ts).concat(lp(tail(guid)), lp(tail('null')), lp(tail('null')), lp('-1'));
        // lp() 只接受字符串，这里对字节数组补长度前缀
        var plain = [(body.length >>> 8) & 0xff, body.length & 0xff].concat(body);
        var enc = teaPkt(plain, CK_GTEA).concat(u32be(cksum(plain)));
        return bytesToHex(xorBytes(enc, CK_GXOR, 7)).toUpperCase();
    }

    function bytesToHex(a) {
        var s = '';
        for (var i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16);
        return s;
    }

    // cKey 签名
    function ckey(channelId) {
        var ts = Math.floor(Date.now() / 1000);
        var guid = randHex(16);
        var guard = ckGuard(ts, guid);
        var uid = randHex(4).toUpperCase();

        var body = hexToBytes('0000004200000004000004d2')
            .concat(u32be(PLATFORM), u32be(0), u32be(ts))
            .concat(lp('dcgh'), lp('_zj1A5Gh6QYcxWjIUGos2w=='), lp(APPVER), lp(String(channelId)))
            .concat(lp(guid), u32be(1), u32be(1), lp(uid))
            .concat(lp('nil'), lp('57eab0c4-2c58-44c6-8ae9-dd2757525dc5'), lp('nil'), lp('v0.1.000'))
            .concat(lp('com.cctv.yangshipin.app.iphone'), lp(String(PLATFORM)))
            .concat(lp('ex_json_bus'), lp('ex_json_vs'), lp(guard));

        var pkt = [(body.length >>> 8) & 0xff, body.length & 0xff].concat(body);
        var sum = cksum(pkt);
        pkt[18] = (sum >>> 24) & 0xff;
        pkt[19] = (sum >>> 16) & 0xff;
        pkt[20] = (sum >>> 8) & 0xff;
        pkt[21] = sum & 0xff;

        var enc = teaPkt(pkt, CK_TEA).concat(u32be(cksum(pkt)));
        return {
            cKey: '--01' + b64url(xorBytes(enc, CK_XOR, 15)),
            guid: guid,
            ts: ts,
            flowId: (randHex(16).toUpperCase() + '_' + PLATFORM)
        };
    }

    // ---------- 主流程 ----------
    var id = '';
    try { id = ku9.getQuery(item.url || '', 'id') || ''; } catch (e) { id = item.id || ''; }
    if (!id) id = item.id || '';
    id = String(id).toLowerCase();
    var ch = CHANNELS[id];
    if (!ch) return fail('未知频道：' + id);

    var sid = ch[0], pid = ch[1], defn = ch[2];
    var t = ckey(sid);

    var params = {
        atime: '120', livepid: pid, cnlid: sid,
        appVer: APPVER, app_version: '300090', caplv: '1', cmd: '2',
        defn: defn, device: 'iPhone', encryptVer: '4.2', getpreviewinfo: '0',
        hevclv: '0', lang: 'zh-Hans_CN', livequeue: '0', logintype: '1',
        nettype: '1', newnettype: '1', newplatform: String(PLATFORM),
        platform: String(PLATFORM), sdtfrom: 'v3021', spacode: '23',
        spaudio: '1', spdemuxer: '6', spdrm: '2', spdynamicrange: '1',
        spflv: '1', spflvaudio: '1', sphdrfps: '60', sphttps: '1',
        spvcode: b64url(strBytes('H(30:1080,60:1080|30:1080,60:1080)')),
        spvideo: '4', stream: '1', system: '1',
        sysver: 'ios18.2.1', uhd_flag: '0',
        cKey: t.cKey, guid: t.guid, fntick: String(t.ts), flowid: t.flowId,
        playbacktime: '0'
    };

    var qs = [];
    for (var k in params) {
        if (Object.prototype.hasOwnProperty.call(params, k)) {
            qs.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
        }
    }

    var res = ku9.request(API + '?' + qs.join('&'), 'GET', {'User-Agent': UA, 'Accept': 'application/json'});
    var text = (res && res.body) ? res.body : String(res || '');
    var json;
    try { json = JSON.parse(text); } catch (e) { return fail('接口返回异常'); }
    if (!json) return fail('接口返回异常');
    if (Number(json.iretcode) !== 0) return fail('iretcode=' + json.iretcode + ' ' + (json.errinfo || ''));

    var urls = [];
    if (json.playurl) urls.push(json.playurl);
    var bu = json.backurl_list || json.backurlList || json.backurl;
    if (Object.prototype.toString.call(bu) === '[object Array]') {
        for (var i = 0; i < bu.length; i++) {
            var it = bu[i];
            urls.push(typeof it === 'string' ? it : ((it && (it.url || it.playurl)) || ''));
        }
    } else if (typeof bu === 'string') {
        var arr = bu.split(/[;,]/);
        for (var j = 0; j < arr.length; j++) if (arr[j].trim()) urls.push(arr[j].trim());
    }

    // 去重 + 只留央视 CDN + bklive 节点优先
    var uniq = [];
    for (var u = 0; u < urls.length; u++) {
        var url = urls[u];
        if (!url || url.indexOf('.cctv.') < 0) continue;
        var dup = false;
        for (var d = 0; d < uniq.length; d++) if (uniq[d] === url) { dup = true; break; }
        if (!dup) uniq.push(url);
    }
    if (!uniq.length) return fail('未返回有效播放地址');
    uniq.sort(function (a, b) {
        var ra = a.indexOf('bklive-') >= 0 ? 0 : 1;
        var rb = b.indexOf('bklive-') >= 0 ? 0 : 1;
        return ra - rb;
    });

    return {
        url: uniq[0],
        headers: {'User-Agent': UA, 'Referer': REFERER}
    };
}

  return typeof main === "function" ? main : null;
})();

// ==================== 统一入口 ====================
function main(item) {
  if (!item) item = {};
  var url = item.url || "";
  var id = "";
  if (ku9 && ku9.getQuery) {
    id = ku9.getQuery(url, "id") || "";
  } else {
    var qi = url.indexOf("?");
    if (qi >= 0) {
      var ps = url.substring(qi + 1).split("&");
      for (var pi = 0; pi < ps.length; pi++) {
        var kv = ps[pi].split("=");
        if (kv[0] === "id") { id = decodeURIComponent(kv.slice(1).join("=") || ""); break; }
      }
    }
  }
  // 兼容旧 TXT 里 ?id=szws$1080p 这类清晰度后缀（深圳原独立脚本写法）
  if (id.indexOf("$") >= 0) id = id.split("$")[0];
  var route = __KLHF_ROUTES[id];
  if (!route) return {url: "", msg: "未知频道：" + id};
  var fn = __KLHF_MODULES[route[0]];
  if (typeof fn !== "function") return {url: "", msg: "模块未加载：" + route[0]};
  item.url = "http://A/ku9/js/" + route[0] + ".js?" + route[2];
  // 透传凭证参数（北京靠 ?usid= 更新凭证，改写 URL 时不能丢）
  var extraUsid = "";
  try { if (ku9 && ku9.getQuery) extraUsid = ku9.getQuery(url, "usid") || ""; } catch (e) {}
  if (!extraUsid) { var um = url.match(/[?&]usid=([^&]+)/); if (um) extraUsid = decodeURIComponent(um[1]); }
  if (extraUsid) item.url += "&usid=" + encodeURIComponent(extraUsid);
  item.id = route[1];
  return fn(item);
}
//（注：内容由AI生成）
