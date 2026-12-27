# 中国普通护照短期旅行入境政策核对记录

本文保留 2026 年 12 月 27 日首次核对的快照，含当时的统计和分类。当天后续调整见 [README 中的免签、落地签和简单电子签复核](../README.md)。当前地图以 [countries.json](../countries.json) 和 [categories.js](../categories.js) 为准。

## 统计口径

底图有 246 个独立区域。全部取消勾选时有 127 个区域着色，默认只勾美签时有 150 个，四项全选时有 198 个。数字包含中国大陆和各自单列的属地。

| 选项 | 关联区域 | 其中直接使用本地证件或进入本签证区 |
| --- | ---: | --- |
| 美签 | 28 | 美国及独立绘制的 4 个美国属地 |
| 美国绿卡 | 26 | 美国及独立绘制的 4 个美国属地 |
| 加签 | 21 | 加拿大 |
| 申根签 | 65 | 29 个申根成员国。另有经申根区前往的小国、部分只认可法国签发的签证的属地等 |

- 同一地区可关联多个条件，不能相加。关掉某种证件时，若另有适用的电子签或落地签，会恢复相应颜色。勾选条件改变的是可见的入境途径，不能用于计算新增免签国数量。
- 以持中国普通护照短期旅游为主。仅限过境、邮轮、组团、特定年龄或部分地区的便利措施不单独触发全境免签。国家和地区按底图分开核实。
- 电子签 / ETA 包含线上签发的普通访客签、电子旅行授权和须提前取得的线上签证批件，仍可能需要担保、面谈、缴费或采集生物信息。对已免签但仍须填入境卡或办旅行授权的目的地，在提示中注明。
- 灰色表示当前未收录适用分类。表中没有附链接的灰色区域仅保留名称，没有据此认定必须办理贴纸签。地图不覆盖通行安全、过境或每类签证的全部条件。

## 需要复核的例外

- 阿根廷初版只在勾选美国绿卡时着色，复核后另用黄白斜纹提示部分美签适用。阿方按 O、J 整类列出，仅列 H-1B，未列 F 类。按[美国签证分类表](https://travel.state.gov/content/dam/visas/Statistics/Non-Immigrant-Statistics/MonthlyNIVIssuances/Nonimmigrant%20Visa%20Symbols.pdf)，O-3、J-2 分属 O、J 类，H-4 和 F-2 不在适用范围。配偶应按自己持有的有效证件判断。
- 乌拉圭按当地 2027 年 1 月 1 日零时生效。北马其顿按使馆公布的临时安排到期日撤色，若有续期公告须更新。其他含日期的提示没有设置定时切换。
- 塞内加尔的公开名单和中国驻塞使馆对普通护照的出行提醒有冲突，按须先办签处理。斯威士兰官方名单有歧义，未凭通用电子签网站给中国护照着色。
- 黑山航空公布的 2026 年 11 月新规列入加签，政府概览未列入。图上已提示先向使领馆核实。苏丹落地签的出发地限制据航空服务机构转述的驻华使馆通知，另附中国驻苏使馆的安全提醒。
- 巴拿马按移民局及第 196 号修正令处理。旧说明中的多次、曾用和至少六个月有效期限制已由修正条文替代。申根签须核实签发国是否属于欧盟。
- 领事服务网部分旧链接可能显示维护页，必要时从 [中国领事服务网](https://cs.mfa.gov.cn/) 按目的地重新查找。请优先核实移民局、使领馆的最新公告和承运人要求。

## 地区索引

| 代码 | 国家或地区 | 原分类 | 本次核对 | 适用条件与提醒 | 依据 |
| --- | --- | --- | --- | --- | --- |
| AD | 安道尔 | 灰色 | 申根签 | 经法国或西班牙往返。离开安道尔返回申根区须有再次入境资格。 | [govern.ad](<https://www.govern.ad/ca/ministeris-i-secretaries-d-estat/ministeri-d-afers-exteriors/el-ministeri/afers-bilaterals-i-consulars/afers-consulars/visats-turistics?delta=8&start=2>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| AE | 阿联酋 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| AF | 阿富汗 | 灰色 | 灰色 | 须先向阿富汗使领馆确认签证要求，并查阅最新安全提醒。 | [mfa.gov.af](<https://mfa.gov.af/en/page/38999>) |
| AG | 安提瓜和巴布达 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| AI | 安圭拉 | 灰色 | 美签、美国绿卡、加签、电子签 / ETA | 可凭有效美签、加签或美国居留证件入境。其余旅客可提前申请当地电子签。 | [evisa.gov.ai](<https://evisa.gov.ai/>) |
| AL | 阿尔巴尼亚 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| AM | 亚美尼亚 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| AO | 安哥拉 | 免签 | 免签 | 旅游每次最多30天，每年累计最多90天。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/agl_648752/rjjl_648762/>) |
| AQ | 南极洲 | 灰色 | 灰色 | — | — |
| AR | 阿根廷 | 灰色 | 美国绿卡 | B1/B2、H-1B、O-1、O-3、J-1、J-2 等美签和美国绿卡免签，F-1、F-2、H-4 等美签不免签。须持本人有效证件，限旅游或商务，最多30天。 | [cshan.cancilleria.gob.ar](<https://cshan.cancilleria.gob.ar/es/exenci%C3%B3n-de-visado-para-ciudadanos-chinos-ave-para-ingresar-la-rep%C3%BAblica-argentina>) · [cbeij.cancilleria.gob.ar](<https://cbeij.cancilleria.gob.ar/es/exenci%C3%B3n-de-visado-para-ciudadanos-chinos>) |
| AS | 美属萨摩亚 | 灰色 | 灰色 | 美属萨摩亚另有入境许可要求，请先向当地移民部门核实。 | [americansamoa.gov](<https://www.americansamoa.gov/_files/ugd/4bfff9_78a60e8d715741919cf3928e9a144df0.pdf#page=2>) |
| AT | 奥地利 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| AU | 澳大利亚 | 灰色 | 电子签 / ETA | 须提前申请访客签证（如600类），可能需要补交材料或采集生物信息。 | [immi.homeaffairs.gov.au](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/>) · [china.embassy.gov.au](<https://china.embassy.gov.au/files/bjng/Visitor%20Visa%20-%20Tourist%20Stream%20%28Subclass%20600%29%20-%20CN.pdf#page=1>) |
| AW | 阿鲁巴 | 美签 | 美签、美国绿卡、加签、申根签 | 美签、加签或申根签须为有效多次入境。有效美国居留卡亦可。各岛停留及返程要求另计。 | [netherlandsworldwide.nl](<https://www.netherlandsworldwide.nl/caribbean-visa/visa-needed-caribbean>) |
| AZ | 阿塞拜疆 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| BA | 波黑 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| BB | 巴巴多斯 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| BD | 孟加拉国 | 落地签 | 落地签 | 达卡国际机场可申请旅游或商务落地签。须备邀请函、往返机票和酒店订单等。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/mjlg_647136/rjjl_647146/>) |
| BE | 比利时 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| BF | 布基纳法索 | 灰色 | 电子签 / ETA | 须提前申请。请查阅最新安全提醒。 | [new-york.diplomatie.gov.bf](<https://new-york.diplomatie.gov.bf/index.php/services/visa/>) · [gov.uk](<https://www.gov.uk/foreign-travel-advice/burkina-faso/entry-requirements>) |
| BG | 保加利亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| BH | 巴林 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可经巴林国际机场申请落地签，停留14天或30天。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/bl_646082/rjjl_646092/>) |
| BI | 布隆迪 | 落地签 | 落地签 | 请在出发前向布隆迪移民局在线申请落地签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/bld_649000/>) |
| BJ | 贝宁 | 免签 | 免签 | — | [mofcom.gov.cn](<https://www.mofcom.gov.cn/dl/gbdqzn/upload/beining.pdf#page=66>) |
| BL | 圣巴泰勒米 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043834425>) |
| BM | 百慕大 | 美签 | 美签、美国绿卡、加签 | 须可再次入境美国、加拿大或英国。护照及相应证件在预计离开百慕大时须至少还有效45天。 | [gov.bm](<https://www.gov.bm/news/bermuda-immigration-and-protection-prohibition-entry-order-2025>) · [gov.bm](<https://www.gov.bm/bermuda-entry-visas>) |
| BN | 文莱 | 免签 | 免签 | 护照有效期至少6个月，停留不超过14天。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/wl_647756/rjjl_647766/>) |
| BO | 玻利维亚 | 落地签 | 落地签 | 限旅游。出发前向入境口岸确认材料和收费，工作签证须提前办。 | [bo.china-embassy.gov.cn](<https://bo.china-embassy.gov.cn/lsfw/zhxx/202408/t20240823_11478370.htm>) · [santacruz.china-consulate.gov.cn](<https://santacruz.china-consulate.gov.cn/chn/lgzxtz/202604/t20260422_11897787.htm>) |
| BQ | 加勒比荷兰 | 美签 | 美签、美国绿卡、加签、申根签 | 美签、加签或申根签须为有效多次入境。有效美国居留卡亦可。各岛停留及返程要求另计。 | [netherlandsworldwide.nl](<https://www.netherlandsworldwide.nl/caribbean-visa/visa-needed-caribbean>) |
| BR | 巴西 | 免签 | 免签 | 短期免签已延至2028年12月31日。旅游停留不超过30天，不可延期。 | [gqb.gov.cn](<https://www.gqb.gov.cn/news/2026/1202/63591.shtml>) · [recife.china-consulate.gov.cn](<https://recife.china-consulate.gov.cn/chn/lsfw/zxtz/202605/t20260510_11907941.htm>) |
| BS | 巴哈马 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| BT | 不丹 | 电子签 / ETA | 电子签 / ETA | 出发前须获批，并按规定缴纳可持续发展费。 | [bhutan.travel](<https://bhutan.travel/visa>) |
| BW | 博茨瓦纳 | 电子签 / ETA | 电子签 / ETA | 提前在线申请旅游签证，按批复要求办理入境手续。 | [gov.bw](<https://gov.bw/visa-applications/visa-application-tourism-visa?page=1>) |
| BY | 白俄罗斯 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| BZ | 伯利兹 | 美签 | 美签、美国绿卡、加签、申根签 | 签证须为有效多次入境，或持有效美国永久居民卡。一般最多30天。 | [immigration.gov.bz](<https://immigration.gov.bz/visa/visa-who-qualify/>) |
| CA | 加拿大 | 灰色 | 美国绿卡、加签入境 | 美国永久居民须备好有效绿卡等身份证明及护照，无需加拿大 eTA。仅持美签不适用。 | [ircc.canada.ca](<https://www.ircc.canada.ca/english/helpcentre/answer.asp?qnum=1053&top=16>) · [canada.ca](<https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html>) |
| CC | 科科斯（基林）群岛 | 灰色 | 电子签 / ETA | 一般须先获澳大利亚签证，并核实经停、岛屿入境和生物安全规定。 | [immi.homeaffairs.gov.au](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/>) · [china.embassy.gov.au](<https://china.embassy.gov.au/files/bjng/Visitor%20Visa%20-%20Tourist%20Stream%20%28Subclass%20600%29%20-%20CN.pdf#page=1>) · [infrastructure.gov.au](<https://www.infrastructure.gov.au/territories-regions/territories/indian-ocean-territories-christmas-island-and-cocos-keeling-islands/christmas-island/christmas-island-travel-information>) |
| CD | 刚果（金） | 电子签 / ETA | 灰色 | 机场签证须事先获批，适用对象有限。普通旅游请先向刚果（金）使领馆办签证。 | [evisa.gouv.cd](<https://evisa.gouv.cd/helps/faqs>) · [cd.china-embassy.gov.cn](<https://cd.china-embassy.gov.cn/chn/lsfw/lsfw/201905/t20190511_6712017.htm>) |
| CF | 中非共和国 | 灰色 | 灰色 | — | — |
| CG | 刚果（布） | 灰色 | 灰色 | — | — |
| CH | 瑞士 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| CI | 科特迪瓦 | 电子签 / ETA | 电子签 / ETA | 须提前在线申请并获批，持批准文件到阿比让机场采集指纹、办签。 | [snedai.com](<https://snedai.com/e-visa/>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/ktdw_650117/rjjl_650127/>) |
| CK | 库克群岛 | 免签 | 免签 | 一般游客可获最多31天访客许可，须有离境安排。 | [cookislands.travel](<https://cookislands.travel/entry>) |
| CL | 智利 | 美签 | 美签、美国绿卡、加签 | 美签或加签剩余有效期至少6个月，不含 C 类过境签。有效美国绿卡亦可。 | [chile.gob.cl](<https://www.chile.gob.cl/beijing/noticias/visa-de-estados-unidos-o-canada>) |
| CM | 喀麦隆 | 电子签 / ETA | 电子签 / ETA | 须事先取得预签证二维码，在雅温得或杜阿拉机场办理贴签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/kml_649931/rjjl_649941/>) |
| CN | 中国大陆 | 护照签发地 | 护照签发地 | 按中国普通护照持有人返回内地显示。 | — |
| CO | 哥伦比亚 | 美签、电子签 / ETA | 美签、美国绿卡、申根签、电子签 / ETA | 美签或申根签入境时至少还须有效180天。美国居留证件须有效。没有上述证件时须提前申请哥伦比亚签证。 | [cancilleria.gov.co](<https://www.cancilleria.gov.co/node/26928>) · [cancilleria.gov.co](<https://www.cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/visa/abece-de-visas>) |
| CR | 哥斯达黎加 | 美签 | 美签、美国绿卡、加签、申根签 | 须持符合条件的多次入境签证或居留证件。申根签限多次 C 或 D 类，单纯过境签不适用。 | [embajadadecostarica.org](<https://www.embajadadecostarica.org/wp-content/uploads/2026/12/Requisitos-visa-de-turismo-pagina-web-V031226.pdf#page=8>) · [embajadadecostarica.org](<https://www.embajadadecostarica.org/wp-content/uploads/2025/12/Directrices-Generales-de-Visas-Noviembre-2025-Alcance-148-Gaceta-N%C2%B0-216-17-11-2025.pdf#page=15>) |
| CU | 古巴 | 免签 | 免签 | 持普通护照短期停留最多90天，护照剩余有效期须超过6个月。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/gb_656197/>) |
| CV | 佛得角 | 落地签 | 落地签 | 须提前在 EASE 登记并确认口岸可办落地签。出发前请向航司核实登机要求。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/fdj_649310/rjjl_649320/>) · [ease.gov.cv](<https://www.ease.gov.cv/assets/lista_de_paises.pdf#page=4>) · [gov.cv](<https://www.gov.cv/en/paises-isentos-de-visto-para-cabo-verde>) |
| CW | 库拉索 | 美签 | 美签、美国绿卡、加签、申根签 | 美签、加签或申根签须为有效多次入境。有效美国居留卡亦可。各岛停留及返程要求另计。 | [netherlandsworldwide.nl](<https://www.netherlandsworldwide.nl/caribbean-visa/visa-needed-caribbean>) |
| CX | 圣诞岛 | 灰色 | 电子签 / ETA | 一般须先获澳大利亚签证，并核实经停、岛屿入境和生物安全规定。 | [immi.homeaffairs.gov.au](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/>) · [china.embassy.gov.au](<https://china.embassy.gov.au/files/bjng/Visitor%20Visa%20-%20Tourist%20Stream%20%28Subclass%20600%29%20-%20CN.pdf#page=1>) · [infrastructure.gov.au](<https://www.infrastructure.gov.au/territories-regions/territories/indian-ocean-territories-christmas-island-and-cocos-keeling-islands/christmas-island/christmas-island-travel-information>) |
| CY | 塞浦路斯 | 灰色 | 申根签 | 须持有效两次或多次入境申根 C 签，停留受签证剩余有效期和可用天数限制。 | [gov.cy](<https://www.gov.cy/media/sites/145/2025/12/Information-on-visas.pdf#page=2>) |
| CZ | 捷克 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| DE | 德国 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| DJ | 吉布提 | 电子签 / ETA、落地签 | 电子签 / ETA | 请在出发前办妥签证。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jbt_649559/rjjl_649569/>) |
| DK | 丹麦 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| DM | 多米尼克 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| DO | 多米尼加共和国 | 美签 | 美签、美国绿卡、加签、申根签 | 限旅游，须持有效签证或居留卡。申根签须由欧盟成员国签发，按要求办旅游卡。 | [chn.mirex.gob.do](<https://chn.mirex.gob.do/preguntas-frecuentes/>) |
| DZ | 阿尔及利亚 | 灰色 | 灰色 | — | — |
| EC | 厄瓜多尔 | 灰色 | 电子签 / ETA | 普通护照旅游须提前办签，领事部门可能要求面谈。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [cancilleria.gob.ec](<https://www.cancilleria.gob.ec/2025/04/26/sistema-de-visas-electronicas-del-ecuador-evisas-100-en-linea-eficiente-y-seguro/>) |
| EE | 爱沙尼亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| EG | 埃及 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可申请落地签，开罗机场提供数字落地签。备好现金、返程票和酒店订单。 | [eg.china-embassy.gov.cn](<https://eg.china-embassy.gov.cn/lsfw/202608/t20260801_11996650.htm>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/aj_648628/rjjl_648638/>) · [visa2egypt.gov.eg](<https://www.visa2egypt.gov.eg/eVisa/FAQ>) |
| EH | 西撒哈拉 | 灰色 | 灰色 | — | — |
| ER | 厄立特里亚 | 灰色 | 灰色 | — | — |
| ES | 西班牙 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| ET | 埃塞俄比亚 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 旅游也可在亚的斯亚贝巴博莱国际机场申请落地签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/aseby_648690/rjjl_648700/>) |
| FI | 芬兰 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| FJ | 斐济 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| FK | 福克兰群岛 | 灰色 | 灰色 | — | — |
| FM | 密克罗尼西亚联邦 | 灰色 | 免签 | 短期访问最多30天，须持返程或续程机票。 | [wsb.sh.gov.cn](<https://wsb.sh.gov.cn/wsb2023/wsbs/ygcgjgl/qzyq/dyz/20231219/970b59d867844a26bae49036ecc83168.html>) · [fsmembassy.fm](<https://fsmembassy.fm/for-guests-visitors/>) |
| FO | 法罗群岛 | 灰色 | 灰色 | 普通申根签不自动适用。须确认签证明确涵盖本目的地。 | [nyidanmark.dk](<https://nyidanmark.dk/en-GB/You-want-to-apply/Short-stay-visa/Visa-to-the-Faroe-Island-or-Greenland>) |
| FR | 法国 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| GA | 加蓬 | 免签 | 电子签 / ETA | 电子签须提前获批，在利伯维尔国际机场办理贴签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jp_649807/>) · [evisa.dgdi.ga](<https://evisa.dgdi.ga/?lang=en>) |
| GB | 英国 | 灰色 | 灰色 | — | — |
| GD | 格林纳达 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| GE | 格鲁吉亚 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| GF | 法属圭亚那 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024403998/2026-03-05>) |
| GG | 根西岛 | 灰色 | 灰色 | — | — |
| GH | 加纳 | 灰色 | 电子签 / ETA | — | [evisa.immigration.gov.gh](<https://evisa.immigration.gov.gh/>) |
| GI | 直布罗陀 | 灰色 | 申根签 | 按直布罗陀现行短期入境安排使用有效申根签。 | [gibraltar.gov.gi](<https://www.gibraltar.gov.gi/press-releases/technical-notice-reminder-concerning-visa-arrangements-5582026-12201>) · [gibraltar.gov.gi](<https://www.gibraltar.gov.gi/treaty>) |
| GL | 格陵兰 | 灰色 | 灰色 | 普通申根签不自动适用。须确认签证明确涵盖本目的地。 | [nyidanmark.dk](<https://nyidanmark.dk/en-GB/You-want-to-apply/Short-stay-visa/Visa-to-the-Faroe-Island-or-Greenland>) |
| GM | 冈比亚 | 灰色 | 灰色 | — | — |
| GN | 几内亚 | 电子签 / ETA | 电子签 / ETA | 提前网上申请，获批后按指定口岸要求办理。 | [paf.gov.gn](<https://www.paf.gov.gn/visa/>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jny_649621/rjjl_649631/>) |
| GP | 瓜德罗普 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024403998/2026-03-05>) |
| GQ | 赤道几内亚 | 电子签 / ETA | 电子签 / ETA | 提前申请，按签证指定口岸入境。 | [guineaecuatorialpress.com](<https://www.guineaecuatorialpress.com/index.php/noticias/ya_esta_operativo_el_visado_online_en_guinea_ecuatorial>) |
| GR | 希腊 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| GS | 南乔治亚和南桑威奇群岛 | 免签 | 灰色 | 须事先取得当地入境许可，另有旅行及登陆限制。 | [gov.gs](<https://gov.gs/entry-control-order-permit-application/>) |
| GT | 危地马拉 | 灰色 | 灰色 | 持美签、加签或申根签可能简化申请手续，仍须事先办妥危地马拉签证。 | [minex.gob.gt](<https://minex.gob.gt/index.php/din/26-visas-para-extranjeros>) · [igm.gob.gt](<https://igm.gob.gt/wp-content/uploads/2025/09/24.1.3-Reglamento-de-Visas-ACUERDO-NUMERO-IGM-015-2025.pdf#page=13>) |
| GU | 关岛 | 美国入境 · 美签、美国绿卡 | 美国入境 · 美签、美国绿卡 | 持中国护照及十年期 B1、B2 或 B1/B2 美签出行，须事先完成 EVUS 登记。绿卡持有人按永久居民返美规定办理。 | [losangeles.china-consulate.gov.cn](<https://losangeles.china-consulate.gov.cn/lbqw/lsbhyxz/lstx/202507/t20250704_11665068.htm>) · [help.cbp.gov](<https://www.help.cbp.gov/s/article/Article-1430?language=en_US>) |
| GW | 几内亚比绍 | 落地签 | 落地签 | 必须事先向移民与边境管理局申请落地签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jnybs_649683/>) |
| GY | 圭亚那 | 灰色 | 电子签 / ETA | 须由圭亚那当地担保人协助申请并事先获批。 | [portal.gov.gy](<https://portal.gov.gy/services/SVC-A59EC2>) |
| HK | 香港 | 灰色 | 灰色 | 内地居民赴港澳旅游一般须持往来港澳通行证及有效签注。持护照过境另有条件。 | [immd.gov.hk](<https://www.immd.gov.hk/eng/services/visas/visit_transit.html>) · [fsm.gov.mo](<https://www.fsm.gov.mo/PSP/cht/psp_top7_sm_2_6.html>) |
| HM | 赫德岛和麦克唐纳群岛 | 灰色 | 灰色 | — | — |
| HN | 洪都拉斯 | 美签 | 美签、美国绿卡、加签、申根签 | 美、加、申根签须与访洪目的相符且至少还有效6个月。持绿卡须出示有效居留证明。出发前须按访洪目的向洪移民局报备并获批。 | [hn.china-embassy.gov.cn](<https://hn.china-embassy.gov.cn/lqfw/zytz/202612/t20261225_12086245.htm>) · [portalunico.iaip.gob.hn](<https://portalunico.iaip.gob.hn/ver_archivo/MTc3NTk4NQ%3D%3D#page=1>) · [rree.gob.sv](<https://rree.gob.sv/emision-de-visa-consular-y-de-cortesia/>) |
| HR | 克罗地亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| HT | 海地 | 免签 | 免签 | 入境须持返程机票。出行前请查阅最新安全提醒。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/hd_656383/rjjl_656393/>) |
| HU | 匈牙利 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| ID | 印度尼西亚 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可在指定口岸办理旅游落地签。 | [siak.imigrasi.go.id](<https://siak.imigrasi.go.id/en/sebelum-masuk-wilayah-indonesia>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/ydnxy_648376/qz/>) |
| IE | 爱尔兰 | 灰色 | 灰色 | — | — |
| IL | 以色列 | 灰色 | 灰色 | — | — |
| IM | 马恩岛 | 灰色 | 灰色 | — | — |
| IN | 印度 | 灰色 | 灰色 | 赴印旅游请按印度使领馆对中国普通护照的要求事先办签。 | [eoibeijing.gov.in](<https://www.eoibeijing.gov.in/page/tourist-visa/>) |
| IO | 英属印度洋领地 | 灰色 | 灰色 | — | — |
| IQ | 伊拉克 | 落地签 | 电子签 / ETA | 自2025年3月1日起须提前办电子签。库尔德地区的入境规定另查。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/ylk_648128/rjjl_648138/>) |
| IR | 伊朗 | 免签 | 免签 | 旅游、商务最多21天。出发前请查阅最新安全和口岸信息。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/yl_648190/>) |
| IS | 冰岛 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| IT | 意大利 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| JE | 泽西岛 | 灰色 | 灰色 | — | — |
| JM | 牙买加 | 免签 | 免签 | 限旅游，备好返程票、住宿和旅费证明。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/ymj_657703/rjjl_657713/>) |
| JO | 约旦 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 可提前办理电子签，部分口岸也可办落地签。陆路入境请先确认口岸。 | [jo.china-embassy.gov.cn](<https://jo.china-embassy.gov.cn/zygxyw/202603/t20260301_11866655.htm>) |
| JP | 日本 | 灰色 | 电子签 / ETA | 仅限符合居住地等规定的短期单次旅游签。在中国内地须通过指定旅行社办理。 | [mofa.go.jp](<https://www.mofa.go.jp/j_info/visit/visa/visaonline.html>) · [cn.emb-japan.go.jp](<https://www.cn.emb-japan.go.jp/itpr_zh/visa_kanko.html>) |
| KE | 肯尼亚 | 电子签 / ETA、落地签 | 电子签 / ETA | 须在出发前取得电子旅行授权。 | [immigration.go.ke](<https://immigration.go.ke/eta/>) · [etakenya.go.ke](<https://etakenya.go.ke/general-information/>) |
| KG | 吉尔吉斯斯坦 | 电子签 / ETA | 美签、申根签、电子签 / ETA | 限有效护照上的3年及以上长期美签或申根签，经比什凯克玛纳斯机场入境，最多7天，离境21天后可再用。绿卡不适用。其他情形可办电子签。 | [kg.china-embassy.gov.cn](<https://kg.china-embassy.gov.cn/lsqws/lsfw/202406/t20240614_11436438.htm>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/jejsst_646578/rjjl_646588/>) |
| KH | 柬埔寨 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 2026年6月15日至10月15日的试行免签期已过。可办电子签或落地签。 | [kh.china-embassy.gov.cn](<https://kh.china-embassy.gov.cn/lsfws/lingshifuwu/202609/t20260926_12031577.htm>) · [kh.china-embassy.gov.cn](<https://kh.china-embassy.gov.cn/lsfws/lsbh/202606/t20260620_11949230.htm>) |
| KI | 基里巴斯 | 灰色 | 免签 | 护照有效期至少6个月，每12个月累计不超过90天。 | [kiribatitourism.gov.ki](<https://kiribatitourism.gov.ki/entry-requirements-visa-info/>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/jlbs_659072/>) |
| KM | 科摩罗 | 落地签 | 落地签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/kml_650055/rjjl_650065/>) |
| KN | 圣基茨和尼维斯 | 免签 | 免签 | 旅游、商务最多90天。出行前须按规定办妥电子旅行授权（eTA）。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/sjchnws_657269/>) · [technology.gov.kn](<https://technology.gov.kn/launch-of-electronic-travel-authorization-eta-enhanced-form/>) |
| KP | 朝鲜 | 灰色 | 灰色 | — | — |
| KR | 韩国 | 灰色 | 灰色 | 济州岛和经韩国前往或返回第三国的部分行程有免签安排。须符合航线、证件和停留条件，普通赴韩旅游不通用。 | [overseas.mofa.go.kr](<https://overseas.mofa.go.kr/ca-en/brd/m_5238/view.do?seq=727682>) · [overseas.mofa.go.kr](<https://overseas.mofa.go.kr/us-sanfrancisco-en/brd/m_24317/view.do?page=1&seq=24>) · [overseas.mofa.go.kr](<https://overseas.mofa.go.kr/sg-en/brd/m_2435/view.do?page=1&seq=761394>) |
| KW | 科威特 | 灰色 | 灰色 | — | — |
| KY | 开曼群岛 | 美签 | 美签、美国绿卡、加签 | 持美签或加签须从签发国直抵。绿卡持有人须从美国直抵并出示返美机票。最长30天。 | [gov.ky](<https://gov.ky/en/web/cbc/travel/visas-extensions/visitors-visas/list-of-countries-visa-required>) |
| KZ | 哈萨克斯坦 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| LA | 老挝 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可办落地签。电子签和落地签适用口岸不同，请按行程确认。 | [luangprabang.china-consulate.gov.cn](<https://luangprabang.china-consulate.gov.cn/chn/lsfw/flwxz/202601/t20260107_11807949.htm>) · [laoevisa.gov.la](<https://laoevisa.gov.la/port-entry>) |
| LB | 黎巴嫩 | 落地签 | 落地签 | 须备好返程票和住宿信息。出发前请查阅最新安全和口岸信息。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/lbn_646888/rjjl_646898/>) |
| LC | 圣卢西亚 | 免签 | 免签 | 普通护照短期访问最多42天，以移民官批准为准。 | [stluciaconsulate.ca](<https://stluciaconsulate.ca/wp-content/uploads/forms/Saint-Lucia-Visa-Requirements-by-Country-of-Citizenship.pdf#page=2>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/slxy_657331/rjjl_657341/>) |
| LI | 列支敦士登 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| LK | 斯里兰卡 | 电子签 / ETA | 电子签 / ETA | 中国公民可免费申请30天旅游 ETA，出行前须办妥。 | [immigration.gov.lk](<https://immigration.gov.lk/pages_e.php?id=60>) · [eta.gov.lk](<https://www.eta.gov.lk/slvisa/visainfo/center.jsp?locale=en_US>) |
| LR | 利比里亚 | 灰色 | 灰色 | — | — |
| LS | 莱索托 | 电子签 / ETA | 灰色 | 电子签系统暂停服务。出发前请按莱索托移民局公布的替代方式申请签证。 | [homeaffairs.gov.ls](<https://www.homeaffairs.gov.ls/e-visa/>) |
| LT | 立陶宛 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| LU | 卢森堡 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| LV | 拉脱维亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| LY | 利比亚 | 灰色 | 灰色 | 利比亚有电子签平台，须事先确认中国护照、目的地和口岸是否适用。请留意外交部安全提醒。 | [evisa.gov.ly](<https://www.evisa.gov.ly/>) · [evisa.gov.ly](<https://evisa.gov.ly/visa-types?type=tourist>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/ljmdd/fz_648564/lby_650365/lxfxdjhaqtx/>) |
| MA | 摩洛哥 | 免签 | 免签 | 短期旅游最多90天。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/mlg_650861/rjjl_650871/>) |
| MC | 摩纳哥 | 灰色 | 申根签 | 通常经法国进入，短期旅行须持适用的申根签。 | [monservicepublic.gouv.mc](<https://monservicepublic.gouv.mc/content/download/48067/file/welcomeofficeFR.pdf#page=18>) |
| MD | 摩尔多瓦 | 电子签 / ETA | 美签、美国绿卡、加签、申根签、电子签 / ETA | 适用有效非过境美签、加签、申根签或美国居留证件。未持相应证件可申请当地电子签。 | [mfa.gov.md](<https://mfa.gov.md/en/content/types-visas-requirements>) · [evisa.gov.md](<https://www.evisa.gov.md/Info/ThingsYouShouldKnow?c=en-US>) |
| ME | 黑山 | 美签 | 美签、美国绿卡、加签、申根签 | 凭相应有效签证或居留证件最多停留30天，且不得超过证件有效期。加签持有人请先向黑山使领馆确认。 | [airmontenegro.com](<https://www.airmontenegro.com/en/news/changes-to-montenegros-visa-regime-effective-1-november-2026/>) · [gov.me](<https://www.gov.me/en/diplomatic-missions/embassies-and-consulates-of-montenegro/china>) |
| MF | 法属圣马丁 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043834425>) |
| MG | 马达加斯加 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可申请旅游落地签。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/mdjsj_650551/rjjl_650561/>) · [ambamad-washington.diplomatie.gov.mg](<https://ambamad-washington.diplomatie.gov.mg/index.php/mg/visa/requirements-payment-methods-supporting-documents>) |
| MH | 马绍尔群岛 | 灰色 | 灰色 | 须事先向马绍尔群岛移民局申请签证。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/mseqd_659258/rjjl_659268/>) |
| MK | 北马其顿 | 美签 | 美签、加签、申根签 | 至2026年12月31日，须持多次入境美签、加签贴签或申根 C 签，超出计划停留期至少5天。每次最多15天，申根 D 签不适用。 当地 2027-01-01 起暂按灰色处理。使馆公布的上一期安排已到期。请向北马其顿使领馆确认新规。 | [mk.china-embassy.gov.cn](<https://mk.china-embassy.gov.cn/chn/lsyw/zytz/202612/t20261216_12081141.htm>) |
| ML | 马里 | 灰色 | 灰色 | — | — |
| MM | 缅甸 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 指定机场可申请旅游落地签，试行期延至2027年8月29日。出发前请查阅安全提醒。 | [moip.gov.mm](<https://moip.gov.mm/notice/tourist>) · [tourism.gov.mm](<https://tourism.gov.mm/en/information-pages/visa-on-arrival>) · [mdn.gov.mm](<https://mdn.gov.mm/index.php/en/myanmar-tourism-promotion-office-open-kunming>) |
| MN | 蒙古 | 电子签 / ETA | 电子签 / ETA | 可提前在线申请 K2 旅游电子签。 | [mn.china-embassy.gov.cn](<https://mn.china-embassy.gov.cn/chn/zytz/202312/t20231225_11210940.htm>) |
| MO | 澳门 | 灰色 | 灰色 | 内地居民赴港澳旅游一般须持往来港澳通行证及有效签注。持护照过境另有条件。 | [immd.gov.hk](<https://www.immd.gov.hk/eng/services/visas/visit_transit.html>) · [fsm.gov.mo](<https://www.fsm.gov.mo/PSP/cht/psp_top7_sm_2_6.html>) |
| MP | 北马里亚纳群岛（塞班岛等） | 美国入境 · 美签、美国绿卡 | 美国入境 · 美签、美国绿卡 | 塞班岛 EVS-TAP 自2026年10月30日起暂停。持中国护照及十年 B1、B2 或 B1/B2 美签须事先完成 EVUS 登记。 | [losangeles.china-consulate.gov.cn](<https://losangeles.china-consulate.gov.cn/lbqw/lsbhyxz/lstx/202507/t20250704_11665068.htm>) · [help.cbp.gov](<https://www.help.cbp.gov/s/article/Article-1430?language=en_US>) · [govinfo.gov](<https://www.govinfo.gov/app/details/FR-2026-10-27/2026-21880>) |
| MQ | 马提尼克 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024403998/2026-03-05>) |
| MR | 毛里塔尼亚 | 落地签 | 电子签 / ETA | 自2025年1月5日起，须在出发前申请电子签。 | [mr.china-embassy.gov.cn](<https://mr.china-embassy.gov.cn/chn/lsfw/zytz/202505/t20250513_11621778.htm>) |
| MS | 蒙特塞拉特 | 电子签 / ETA | 电子签 / ETA | — | [immigration.ms](<https://www.immigration.ms/faqs>) |
| MT | 马耳他 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| MU | 毛里求斯 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| MV | 马尔代夫 | 免签 | 免签 | 抵达前96小时内填报 IMUGA 旅客声明。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [mv.china-embassy.gov.cn](<https://mv.china-embassy.gov.cn/chn/lsfw/lsbhzytz/202505/t20250511_11618803.htm>) |
| MW | 马拉维 | 电子签 / ETA、落地签 | 电子签 / ETA | 普通护照请在出发前办妥签证。 | [embassymalawi.be](<https://embassymalawi.be/wp-content/uploads/2020/07/IMMIGRATION-AMENDMENT-REGULATIONS-2025_125837_260102_154611-2.pdf#page=1>) · [immigration.gov.mw](<https://www.immigration.gov.mw/visa/visa-application-process/>) |
| MX | 墨西哥 | 美签 | 美签、美国绿卡、加签、申根签 | 限旅游等非受雇活动。签证须有效且可多次入境。美国绿卡须在有效期内，延期信不能替代有效证件。 | [embamex.sre.gob.mx](<https://embamex.sre.gob.mx/serbia/index.php/before-applying-for-a-mexican-visa-for-holders-of-u-s-a-canada-u-k-and-schengen-visas-please-click-here>) |
| MY | 马来西亚 | 免签 | 免签 | 单次最多30天，每180天累计不超过90天。入境前按规定填报 MDAC。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [my.china-embassy.gov.cn](<https://my.china-embassy.gov.cn/fwzc/lsyw/zytz/qzxgtz/202507/t20250714_11670211.htm>) |
| MZ | 莫桑比克 | 免签 | 免签 | 旅游、商务通常最多30天。至少提前48小时办妥电子入境许可（eTA）。 | [mz.china-embassy.gov.cn](<https://mz.china-embassy.gov.cn/lqfw/202603/t20260327_11882385.htm>) |
| NA | 纳米比亚 | 灰色 | 电子签 / ETA | 须提前申请并获批旅游电子签。 | [eservices.mhaiss.gov.na](<https://eservices.mhaiss.gov.na/form/FactSheetVisaRequirementstoNamibia.pdf#page=1>) |
| NC | 新喀里多尼亚 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024389411/2026-04-11>) |
| NE | 尼日尔 | 灰色 | 灰色 | — | — |
| NF | 诺福克岛 | 灰色 | 电子签 / ETA | 一般须先获澳大利亚签证，并核实经停、岛屿入境和生物安全规定。 | [immi.homeaffairs.gov.au](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/>) · [china.embassy.gov.au](<https://china.embassy.gov.au/files/bjng/Visitor%20Visa%20-%20Tourist%20Stream%20%28Subclass%20600%29%20-%20CN.pdf#page=1>) · [infrastructure.gov.au](<https://www.infrastructure.gov.au/territories-regions-cities/territories/norfolk-island/governance-administration/extension-commonwealth-arrangements>) |
| NG | 尼日利亚 | 电子签 / ETA | 电子签 / ETA | 自2025年5月1日起取消落地签，须提前办签并按要求填报出入境卡。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/nrly_651233/rjjl_651243/>) · [immigration.gov.ng](<https://immigration.gov.ng/wp-content/uploads/2026/04/SERVICE-LEVEL-AGREEMENT-2026_.pdf#page=23>) |
| NI | 尼加拉瓜 | 灰色 | 灰色 | 普通护照旅游请提前核实并办妥签证。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/bmz_655327/njlg_657145/>) |
| NL | 荷兰 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| NO | 挪威 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| NP | 尼泊尔 | 电子签 / ETA、落地签 | 落地签 | 可预先在线填表，抵达后在指定口岸办签。 | [immigration.gov.np](<https://immigration.gov.np/user-manual-for-visa-fee-payment>) · [immigration.gov.np](<https://immigration.gov.np/eta-visa-nepal/>) |
| NR | 瑙鲁 | 落地签 | 落地签 | 建议事先请当地邀请方协助办理，并向航司确认登机所需的文件。 | [ronlaw.gov.nr](<https://ronlaw.gov.nr/assets/docs/acts/2014/Immigration%20Act%202014_serv6.pdf#page=47>) · [nauru.gov.nr](<https://www.nauru.gov.nr/media/201721/gazette_224-24.pdf#page=2>) · [wsb.sh.gov.cn](<https://wsb.sh.gov.cn/wsb2023/wsbs/ygcgjgl/qzyq/dyz/20240509/ff647f296fd842e2b24d7d076949cc6b.html>) |
| NU | 纽埃 | 免签 | 免签 | 通常入境时获30天访客许可，须备好返程票和住宿信息。 | [niueisland.com](<https://www.niueisland.com/stay/other>) |
| NZ | 新西兰 | 灰色 | 电子签 / ETA | 一般须提前办访客签证。持合资格澳签从澳大利亚出发，可按试行规定事先申请 NZeTA。 | [immigration.govt.nz](<https://www.immigration.govt.nz/assets/inz/documents/forms-and-guides/visitor-visa-online-application-guide-simplified-chinese.pdf#page=6>) · [immigration.govt.nz](<https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/using-evisas-and-visa-labels/>) · [immigration.govt.nz](<https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/chinese-and-pacific-island-visitors-travelling-from-australia/>) · [immigration.govt.nz](<https://www.immigration.govt.nz/about-us/news-centre/easier-travel-from-australia-to-new-zealand-for-chinese-visitors/>) |
| OM | 阿曼 | 免签 | 免签 | 最多14天，须备妥返程机票、住宿、医疗保险及旅费证明。 | [fm.gov.om](<https://www.fm.gov.om/en/visitors/entry-visas/>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/cgqz/qzxx_660462/202110/P020231208361019295346.pdf#page=1>) |
| PA | 巴拿马 | 美签 | 美签、美国绿卡、加签、申根签 | 可用有效美签、加签、欧盟成员国签发的签证或有效美国绿卡。备好返程票和财力证明，登机前向航司核实。 | [migracion.gob.pa](<https://www.migracion.gob.pa/wp-content/uploads/2026/09/Nacionales-que-requieren-Visa-de-Acuerdo-a-Pasaporte-ordinario.pdf#page=7>) · [embassyofpanama.org](<https://www.embassyofpanama.org/visas-1>) · [pa.china-embassy.gov.cn](<https://pa.china-embassy.gov.cn/chn/zytz/202301/t20230105_11001023.htm>) |
| PE | 秘鲁 | 美签 | 美签、美国绿卡、加签、申根签 | 签证入境时还须有效至少6个月，或持有效美国永久居民证明。 | [leyes.congreso.gob.pe](<https://www.leyes.congreso.gob.pe/Documentos/2016_2021/Boletin_de_Normas_Legales/NL20160901.pdf#page=31>) · [cdn.www.gob.pe](<https://cdn.www.gob.pe/uploads/document/file/4876914/RESOLUCION%20JEFATURAL-000501-2023-JZ17CALLAO-MIGRACIONES.pdf#page=8>) |
| PF | 法属波利尼西亚 | 免签 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。另可通过指定旅行社办免签证明，最多14天。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [papeete.china-consulate.gov.cn](<https://papeete.china-consulate.gov.cn/chn/lsfw/202406/t20240619_11438189.htm>) · [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/web/france-visas/chine>) |
| PG | 巴布亚新几内亚 | 电子签 / ETA、落地签 | 电子签 / ETA | 个人旅游须提前申请电子签。落地签仅限符合要求的当地注册旅行社团队。 | [icsa.gov.pg](<https://icsa.gov.pg/do-i-need-a-visa?country=CN&purpose=visit>) |
| PH | 菲律宾 | 免签 | 免签 | 旅游或商务最多14天，仅限马尼拉和宿务指定机场入境。政策已延至2028年1月15日。 | [nia.gov.cn](<https://www.nia.gov.cn/n1817144/c1830153/content.html>) · [tourism.gov.ph](<https://www.tourism.gov.ph/dot/news/statement-of-the-department-of-tourism-on-the-extension-of-visa-free-entry-for-chinese-nationals/>) |
| PK | 巴基斯坦 | 免签 | 电子签 / ETA | 出发前通过巴基斯坦签证系统申请并获批，按批准文件入境。 | [dgip.gov.pk](<https://dgip.gov.pk/visa/categories.php>) · [pakbj.org](<https://www.pakbj.org/evisainstructions/56.htm>) |
| PL | 波兰 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| PM | 圣皮埃尔和密克隆群岛 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024403998/2026-03-05>) |
| PN | 皮特凯恩群岛 | 灰色 | 灰色 | — | — |
| PR | 波多黎各 | 美国入境 · 美签、美国绿卡 | 美国入境 · 美签、美国绿卡 | 持中国护照及十年期 B1、B2 或 B1/B2 美签出行，须事先完成 EVUS 登记。绿卡持有人按永久居民返美规定办理。 | [losangeles.china-consulate.gov.cn](<https://losangeles.china-consulate.gov.cn/lbqw/lsbhyxz/lstx/202507/t20250704_11665068.htm>) · [help.cbp.gov](<https://www.help.cbp.gov/s/article/Article-1430?language=en_US>) |
| PS | 巴勒斯坦 | 免签 | 灰色 | 需按路线事先办理以色列签证或相应通行许可。请核实口岸开放和安全限制。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/blst_646020/rjjl_646030/>) |
| PT | 葡萄牙 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| PW | 帕劳 | 落地签 | 落地签 | 通常可停留30天，须持有效期6个月以上的护照及离境机票。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/pl_659692/rjjl_659702/>) · [bcbp.pw](<https://bcbp.pw/?page_id=165>) |
| PY | 巴拉圭 | 灰色 | 灰色 | — | — |
| QA | 卡塔尔 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| RE | 留尼汪 | 免签 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。另可至少提前7天通过合资格旅行社办免签证明，最多14天。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [xuancheng.gov.cn](<https://www.xuancheng.gov.cn/Content/show/1736933.html>) · [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/web/france-visas/chine>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/id/JORFTEXT000024403998/2026-03-05>) |
| RO | 罗马尼亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| RS | 塞尔维亚 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| RU | 俄罗斯 | 免签 | 免签 | 普通护照短期旅游单次最多30天，现行政策至2027年12月31日。 | [ru.china-embassy.gov.cn](<https://ru.china-embassy.gov.cn/lsfw/zytz_142816/202607/t20260721_11989093.htm>) |
| RW | 卢旺达 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可在抵达时办理落地签。 | [migration.gov.rw](<https://www.migration.gov.rw/visa-on-arrival>) · [migration.gov.rw](<https://www.migration.gov.rw/index.php?id=11>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/lwd_650489/>) |
| SA | 沙特阿拉伯 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可办理旅游落地签。朝觐和进入麦加另有限制。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/stalb_647384/rjjl_647394/>) |
| SB | 所罗门群岛 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| SC | 塞舌尔 | 免签 | 免签 | 出发前须取得旅行授权（Travel Authorisation）。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [ics.gov.sc](<https://www.ics.gov.sc/index.php/visa-and-travel/visiting-seychelles>) |
| SD | 苏丹 | 灰色 | 落地签 | 中国驻苏丹使馆提醒近期暂勿前往。落地签安排限自中国口岸出发，须事先核实口岸和承运人要求。 | [caschina.cn](<https://www.caschina.cn/index.php/shows/145/1654.html>) · [sd.china-embassy.gov.cn](<https://sd.china-embassy.gov.cn/chn/lsfw/lsbhjxz/aqtx/202606/t20260616_11946937.htm>) |
| SE | 瑞典 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| SG | 新加坡 | 免签 | 免签 | 短期停留最多30天。入境前按要求提交 SG Arrival Card。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [ica.gov.sg](<https://www.ica.gov.sg/about-ica/news-and-publications/media-room/mutual-30-day-visa-exemption-arrangement-between-singapore-and-the-people-s-republic-of-china>) |
| SH | 圣赫勒拿 | 电子签 / ETA、落地签 | 电子签 / ETA | 仅指圣赫勒拿岛，其他岛屿需另查入境许可。 | [evisa.sainthelena.gov.sh](<https://evisa.sainthelena.gov.sh/faq/>) |
| SI | 斯洛文尼亚 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| SK | 斯洛伐克 | 灰色 | 申根区入境 | 须覆盖目的地和行程，按签证注明的次数及天数停留。短期停留全申根区合计每180天最多90天。 | [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/schengen-area/>) · [consilium.europa.eu](<https://www.consilium.europa.eu/en/policies/eu-visa-policy/>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| SL | 塞拉利昂 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可申请落地签。出发前先核实口岸要求。 | [ntb.gov.sl](<https://ntb.gov.sl/visa-on-arrival-to-sierra-leone/>) · [slid.gov.sl](<https://slid.gov.sl/notices>) |
| SM | 圣马力诺 | 免签 | 免签 | 需经意大利抵达，先满足申根区入境要求。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) |
| SN | 塞内加尔 | 落地签 | 灰色 | 两国公开信息不一致。中国驻塞内加尔使馆提醒，普通护照持有人须在出发前办妥签证。 | [sn.china-embassy.gov.cn](<https://sn.china-embassy.gov.cn/lsfw/zytz/202511/t20251125_11759227.htm>) · [diplomatie.gouv.sn](<https://diplomatie.gouv.sn/en/node/20>) |
| SO | 索马里 | 落地签 | 电子签 / ETA | 前往摩加迪沙须事先办妥电子授权。其他地区另查，请留意安全提醒。 | [immigration.gov.so](<https://www.immigration.gov.so/news/somalia-launches-e-visa-etas-system>) |
| SR | 苏里南 | 免签 | 免签 | 出入境前按要求在线填报移民和海关申报表（ICF）。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/nmz_657827/sln_658387/rjjl_658397/>) |
| SS | 南苏丹 | 电子签 / ETA | 电子签 / ETA | 出发前办妥电子签并查阅最新安全提醒。 | [evisa.gov.ss](<https://www.evisa.gov.ss/>) |
| ST | 圣多美和普林西比 | 电子签 / ETA、落地签 | 美签、申根签、电子签 / ETA | 凭有效美签或申根签最多停留15天，护照有效期须超过3个月。其他情况可提前申请电子签。 | [smf.st](<https://www.smf.st/noticiaSingle.php?idnews=20&loock=noticiasSingle>) · [turismo.gov.st](<https://turismo.gov.st/fr/guide-pratique/informations-utiles>) · [smf.st](<https://www.smf.st/fq.php>) |
| SV | 萨尔瓦多 | 美签 | 美签、美国绿卡、加签、申根签 | 凭有效美签、加签、申根签或符合条件的美国居留证件入境。须按规定购买入境旅游卡。 | [rree.gob.sv](<https://rree.gob.sv/emision-de-visa-consular-y-de-cortesia/>) · [jurisprudencia.gob.sv](<https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2010-2019/2019/05/D5109.PDF#page=14>) |
| SX | 荷属圣马丁 | 美签 | 美签、美国绿卡、加签、申根签 | 美签、加签或申根签须为有效多次入境。有效美国居留卡亦可。各岛停留及返程要求另计。 | [netherlandsworldwide.nl](<https://www.netherlandsworldwide.nl/caribbean-visa/visa-needed-caribbean>) |
| SY | 叙利亚 | 灰色 | 灰色 | 中国驻叙利亚使馆提醒近期暂勿前往。签证和口岸政策须单独确认。 | [eaip.gaca.gov.sy](<https://eaip.gaca.gov.sy/eaip/SY-AIP-20261028T002236Z-cdec0a9a92c4/section/40>) · [sy.china-embassy.gov.cn](<https://sy.china-embassy.gov.cn/lsyw/qzfw/202602/t20260215_11860524.htm>) |
| SZ | 斯威士兰 | 灰色 | 灰色 | 当地公布的名单对中国护照表述不一致。请事先向移民部门确认签证要求。 | [evisa.gov.sz](<https://evisa.gov.sz/FAQ>) · [gov.sz](<https://www.gov.sz/index.php?id=315&view=article>) |
| TC | 特克斯和凯科斯群岛 | 免签 | 免签 | — | [gov.tc](<https://www.gov.tc/bordercontrol/services/visa>) |
| TD | 乍得 | 灰色 | 电子签 / ETA | 须提前申请并取得入境批准。 | [journalofficiel.gouv.td](<https://journalofficiel.gouv.td/storage/v1/object/public/archiva/journaux/2025/11/1764341988840-lxjz5cgawd.pdf#page=5>) · [diplomatie.gouv.fr](<https://www.diplomatie.gouv.fr/fr/information-par-pays/tchad/conseils-aux-voyageurs-entree-sejour>) |
| TF | 法属南部领地 | 灰色 | 灰色 | — | — |
| TG | 多哥 | 电子签 / ETA、落地签 | 电子签 / ETA | 须提前在多哥政府旅行平台提交申请并获批。 | [dgdn.gouv.tg](<https://dgdn.gouv.tg/faq>) |
| TH | 泰国 | 免签 | 免签 | 按中泰互免协定，单次停留不超过30天。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) · [th.china-embassy.gov.cn](<https://th.china-embassy.gov.cn/sgxw/202609/t20260902_12014753.html>) |
| TJ | 塔吉克斯坦 | 电子签 / ETA | 电子签 / ETA | 55岁及以上中国公民另有最长14天的免签安排。 | [mfa.tj](<https://mfa.tj/en/main/view/14951/the-list-of-countries-eligible-for-the-unilateral-visa-free-entry-system-has-been-expanded-and-the-visa-application-process-for-citizens-of-certain-countries-to-the-republic-of-tajikistan-has>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/tjkst_647508/fwxx/201612/t20161229_936031.shtml>) |
| TK | 托克劳 | 灰色 | 灰色 | — | — |
| TL | 东帝汶 | 落地签 | 落地签 | 帝力国际机场等指定口岸适用，陆路入境须预先确认办签要求。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/ddw_646268/zggslg_646322/>) |
| TM | 土库曼斯坦 | 灰色 | 电子签 / ETA | 出发前须通过官方系统取得旅游电子签并确认指定口岸。 | [ayauk.gov.tm](<https://ayauk.gov.tm/item/6062?lang=en>) · [gov.uk](<https://www.gov.uk/foreign-travel-advice/turkmenistan/entry-requirements>) |
| TN | 突尼斯 | 免签 | 免签 | 仅限旅游，须有往返机票和覆盖停留期的已付费酒店订单。民宿订单可能不被接受。 | [tn.china-embassy.gov.cn](<https://tn.china-embassy.gov.cn/chn/lsfw/lsbhyxz/202609/t20260925_12031068.htm>) |
| TO | 汤加 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| TR | 土耳其 | 免签 | 免签 | 仅限旅游或过境，每180天内累计不超过90天。 | [tr.china-embassy.gov.cn](<https://tr.china-embassy.gov.cn/sgxw/202601/t20260112_11811289.htm>) |
| TT | 特立尼达和多巴哥 | 灰色 | 电子签 / ETA | 普通护照须提前办签，按使领馆要求提交材料。 | [foreign.gov.tt](<https://foreign.gov.tt/web/ministry-of-foreign-and-caricom-affairs/w/embassy-in-beijing-china>) · [homelandsecurity.gov.tt](<https://homelandsecurity.gov.tt/divisions/immigrationdivision/evisa-online/>) |
| TV | 图瓦卢 | 落地签 | 落地签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/twl_660064/rjjl_660074/>) |
| TW | 台湾 | 灰色 | 灰色 | 须按居住地、出发地及旅行目的核实证件和入境许可。 | [immigration.gov.tw](<https://www.immigration.gov.tw/5382/5385/7244/7250/7257/7266/36084/>) |
| TZ | 坦桑尼亚 | 电子签 / ETA、落地签 | 电子签 / ETA、落地签 | 也可申请落地签。前往桑给巴尔另查当地保险要求。 | [wsb.sh.gov.cn](<https://wsb.sh.gov.cn/wsbs/ygcgjgl/qzyq/fz/20240509/2aadcb130a254ad593b7ca3784cb3727.html>) · [visa.immigration.go.tz](<https://visa.immigration.go.tz/guidelines>) |
| UA | 乌克兰 | 电子签 / ETA | 电子签 / ETA | 签证资格不代表口岸开放。战时请核实签发、入境限制及安全提醒。 | [mfa.gov.ua](<https://mfa.gov.ua/en/consular-affairs/entry-and-stay-foreigners-ukraine/entry-regime-ukraine-foreign-citizens>) · [mfa.gov.ua](<https://mfa.gov.ua/en/events/mfa-resumes-issuing-electronic-visas-e-visa-foreigners>) |
| UG | 乌干达 | 电子签 / ETA、落地签 | 电子签 / ETA | 须在出发前网上申请并获批。 | [immigration.go.ug](<https://immigration.go.ug/node/198>) · [immigration.go.ug](<https://www.immigration.go.ug/mandatory-online-visa-applications-all-visa-prone-travellers-uganda>) |
| US | 美国 | 美国入境 · 美签、美国绿卡 | 美国入境 · 美签、美国绿卡 | 持中国护照及十年期 B1、B2 或 B1/B2 美签出行，须事先完成 EVUS 登记。绿卡持有人按永久居民返美规定办理。 | [losangeles.china-consulate.gov.cn](<https://losangeles.china-consulate.gov.cn/lbqw/lsbhyxz/lstx/202507/t20250704_11665068.htm>) · [help.cbp.gov](<https://www.help.cbp.gov/s/article/Article-1430?language=en_US>) |
| UY | 乌拉圭 | 美签 | 美签、加签、申根签 | 护照有效期须有6个月以上，美、加或欧盟签证有效期至少1年，须核实入境口岸。2027年1月1日起电子普通护照旅游、商务免签。 当地 2027-01-01 起改为免签。限内含电子芯片的中国普通护照，短期旅游或商务。参加会议、研讨会等不适用。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/nmz_657827/wlg_658511/rjjl_658521/>) · [gub.uy](<https://www.gub.uy/presidencia/institucional/normativa/resolucion-sn026-partir-del-1-enero-2027-ciudadanos-republica-popular-china>) · [gub.uy](<https://www.gub.uy/presidencia/comunicacion/noticias/uruguay-exime-ciudadanos-chinos-presentar-visa-consular-viajes-turismo>) |
| UZ | 乌兹别克斯坦 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| VA | 梵蒂冈 | 灰色 | 申根签 | 经意大利前往，须先符合意大利入境条件。 | [home-affairs.ec.europa.eu](<https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/ljmdd/oz_652287/fdg_653343/>) |
| VC | 圣文森特和格林纳丁斯 | 灰色 | 灰色 | 普通护照须事先申请入境签证。 | [tourism.gov.vc](<https://tourism.gov.vc/tourism/index.php/svg-facts/459-entry-requirements>) |
| VE | 委内瑞拉 | 灰色 | 灰色 | 普通护照旅游须事先向委内瑞拉使领馆确认签发方式并办妥签证。 | [mppre.gob.ve](<https://mppre.gob.ve/index.php/descripcion/30>) · [ve.china-embassy.gov.cn](<https://ve.china-embassy.gov.cn/chn/lsyw/fuzhuzaiguoxuzhi/202312/t20231205_11194701.htm>) |
| VG | 英属维尔京群岛 | 美签 | 免签 | 英属维尔京群岛对中国公民旅游、商务免签，最长6个月。 | [bvi.org.uk](<https://bvi.org.uk/visas/>) |
| VI | 美属维尔京群岛 | 美国入境 · 美签、美国绿卡 | 美国入境 · 美签、美国绿卡 | 持中国护照及十年期 B1、B2 或 B1/B2 美签出行，须事先完成 EVUS 登记。绿卡持有人按永久居民返美规定办理。 | [losangeles.china-consulate.gov.cn](<https://losangeles.china-consulate.gov.cn/lbqw/lsbhyxz/lstx/202507/t20250704_11665068.htm>) · [help.cbp.gov](<https://www.help.cbp.gov/s/article/Article-1430?language=en_US>) |
| VN | 越南 | 电子签 / ETA | 电子签 / ETA | 限指定口岸。申请前请确认所持护照适用，并核对入境口岸。 | [evisa.gov.vn](<https://evisa.gov.vn/faq>) · [vietnam.travel](<https://vietnam.travel/cn/plan-your-trip/official-vietnam-evisa-application/>) |
| VU | 瓦努阿图 | 免签 | 免签 | — | [immigration.gov.vu](<https://immigration.gov.vu/visa-exempted-countries/>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/dyz_658636/wnat_660250/rjjl_660260/>) |
| WF | 瓦利斯和富图纳 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000051759404/2026-07-20>) |
| WS | 萨摩亚 | 免签 | 免签 | — | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html>) |
| XK | 科索沃 | 灰色 | 申根签 | 须持有效多次入境申根签，最多15天。 | [ambasadat.net](<https://ambasadat.net/visas/>) |
| YE | 也门 | 灰色 | 灰色 | — | — |
| YT | 马约特 | 灰色 | 申根签 | 短期申根签须由法国领馆签发、多次入境，有效期6个月至5年。出发前请按具体属地核实。 | [france-visas.gouv.fr](<https://www.france-visas.gouv.fr/en/web/france-visas/visa-de-court-sejour>) · [legifrance.gouv.fr](<https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000051759443/2026-04-24>) |
| ZA | 南非 | 电子签 / ETA | 电子签 / ETA | 限符合条件的护照及指定口岸。出发前确认可用电子旅行授权或需另办签证。 | [eta.dha.gov.za](<https://eta.dha.gov.za/eta-landing>) · [gov.za](<https://www.gov.za/news/speeches/minister-leon-schreiber-launch-south-africa%E2%80%99s-electronic-travel-authorisation-12-aug>) |
| ZM | 赞比亚 | 免签 | 免签 | — | [wsb.changzhou.gov.cn](<https://wsb.changzhou.gov.cn/html/wsb/2026/MBCNJFPA_1015/9522.html>) · [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/zby_652101/>) |
| ZW | 津巴布韦 | 电子签 / ETA、落地签 | 落地签 | 限短期旅游，须按要求缴费。 | [cs.mfa.gov.cn](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jbbw_649869/>) · [zimimmigration.gov.zw](<https://www.zimimmigration.gov.zw/?p=7186>) |
