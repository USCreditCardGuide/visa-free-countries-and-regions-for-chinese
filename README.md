# 中国护照免签落地签地图

[查看地图](https://visa.uscreditcardguide.com/) · [相关文章](https://www.uscreditcardguide.com/china-visa-free-map/)

## 地图和交互

底图采用 Wikimedia Commons 的 [BlankMap-World.svg](https://commons.wikimedia.org/wiki/File:BlankMap-World.svg)（2026-12-13 版，Public Domain）。仓库保存压缩的原始 SVG。构建时解压并校验文件，只提取轮廓和原图自带的定位圆点，保留独立地区，忽略隐藏的重叠边界、脚本和样式。底图上 246 个国家和地区都可交互。其中 90 个小国或地区另有圆点，着色由当日政策和勾选项决定。全图上相邻圆点会略微错开，放大后逐渐移向实际岛屿。当轮廓大到足以辨认时，圆点自动隐藏。

D3 Zoom 负责平移和缩放。缩放库、许可和地图数据随站点一起部署。鼠标悬停或轻点轮廓、圆点可查看中英文名称。着色地区同时显示签证分类。灰色表示当前选择下没有匹配的分类。点击加号可以绕选中的位置放大。导出包括带图例的 SVG、PNG、JPG 和单页 PDF。PDF 使用高清 JPG，以便保留中文图例。手绘标注仅保留在当前页面中，可随地图一起导出或打印。

## 可选免签条件

读者可以独立勾选美签、美国绿卡、加签和申根签。默认只勾选美签，刷新后恢复默认。对发证地直接入境、特定机场、签发国、签证类型和剩余有效期等限制，点开地区查看说明。切换时保留缩放位置、选中的地区和手绘标注。导出和打印的图例只列当前地图使用的颜色。

## 更新地图

日常政策更新只需编辑 [countries.json](countries.json)。按两位代码或中文名查找目的地，每个地区保留一行，`zh` 和 `en` 用于悬停提示。把所有适用的入境方式写进 `policies` 数组，每项只写一次。仅免签填 `"policies": ["visa_free"]`，同时可办简单电子签填 `"policies": ["visa_free", "evisa"]`。

下表按显示优先级从高到低排列。四种证件免签只匹配读者已勾选的证件，每项条件单独录入。提示框按表中顺序列出所有匹配方式，地图使用第一项的颜色，无匹配时显示灰色。数据录入顺序、图例顺序和勾选先后都不影响优先级。

| 分类代码 | 图例 | 颜色 |
| --- | --- | --- |
| visa_free | 免签 | 绿 |
| us_green_card | 持美国绿卡免签 | 深青 |
| us_visa | 持美签免签 | 金黄 |
| ca_visa | 持加签免签 | 珊瑚红 |
| schengen_visa | 持申根签免签 | 紫 |
| evisa | 简单电子签 | 浅蓝 |
| on_arrival | 落地签 | 深蓝 |

截至 2026 年 12 月 27 日，已核对原图合并后的 139 条记录并补充其他目的地。各地条件、资料链接、与原图的差异及特殊口径见[逐地区核对记录](data/visa-review-2026-12-27.md)。普通护照短期旅游以目的地当局最新规定为准。

- `note` 是入境条件。`labels` 可以覆盖某一类别的提示标题，例如区分进入申根区与第三国免签。没有匹配分类时，`fallbackNote` 可继续显示提醒。
- 仅接受部分美签的目的地可用 `"limitedUsVisa": true`。勾选美签且没有其他匹配项时显示黄白斜纹，不添加通用美签标签。用备注说明适用类别。若政策取消，移除此字段。若改为按一般美签免签，移除此字段并在 `policies` 中加入 `"us_visa"`。
- `regionLabel` 是固定的地理标注，例如“关岛 · 美国属地 · 凭美签入境”中的“美国属地”。灰色时仍显示，多种证件同时匹配时只显示一次。属地的入境政策仍逐项填写。
- 没有适用的签证减免政策时，保留地名和洲别，填 `"policies": []`。如有具体条件则写进 `note`。没有备注时，文字版自动显示“暂无已知的签证减免政策”。以后补上政策或备注，这句提示会自动消失。
- 已确认生效日的规则可放入 `next`。`from` 必须包含目的地当地时区，`policies` 填生效后的全部入境方式。届时整条规则替换，仍需保留的标签、备注和 `limitedUsVisa` 也要写进 `next`。页面初始加载、切回页面、到期后一分钟内都会检查。普通文本中的日期不会触发自动变色。到期后核实最新公告，可把生效后的规则移到当前字段，移除用完的 `next`。
- 逐条查证政策，适用条件写在备注中，来源可记在提交说明里。下方核对记录保留当时的判断。提交到 `master` 后自动测试和发布，无需另改测试文件。新增签证类别或变更显示逻辑时才需要同步调整代码和相应测试。

## 自动更新的 PNG

文章配图使用固定地址 [https://visa.uscreditcardguide.com/map.png](https://visa.uscreditcardguide.com/map.png)。图片为 1600 × 900，展示交互地图的初始状态。第一行图例显示基础类别，第二行保留全部证件选项，包括默认未勾选的彩色空框。勾选状态和地图配色都跟随 `categories.js` 里的 `defaultConditions`，不受读者操作影响。更新政策只需维护 `countries.json`，不用手动导出或改图片链接。

构建时用本地 Chrome 加载同一版本的交互地图和图例，隐藏工具栏和页脚，检查配色、图例和勾选状态后生成 PNG。配图专用布局只在构建时生效，网页和手动导出功能保持原样。除当前图片外，按 `next.from` 中的时区预生成各个会改变默认配色的版本。只改备注或其他证件的可用范围时，如果默认地图没有变化，就复用同一张图。Worker 按请求时刻选择已生成的静态文件。ETag 取自图片内容，以便同一链接在切换后返回新图。外部平台自行缓存的副本可能延迟刷新。

## 文章文字版

WordPress 插件 USCCG Visa Policy List 从地图正式发布的 `countries.json` 同步数据，短代码为 `[visa_policy_list]`。原有目的地只改政策字段即可。每个底图区域都有 `continent`，可选 `asia`、`europe`、`north-america`、`south-america`、`africa`、`oceania`、`antarctica`。除护照签发地中国大陆外，所有目的地都在各洲正文中按英文名排序。

`npm run build` 在 `build/visa-policies.md` 生成构建时的文字预览，各洲按英文名排序，列出全部适用类别。WordPress 会按目的地时间自行切换 `next`。仅更换底图或调整图例、优先级、分组时，需把新生成的 `build/visa-index.json` 一并打包到插件中。索引包含地名、洲别、图例和通用提示，各地政策及备注均从地图同步。

## 免签和落地签复核（2026 年 12 月 27 日）

| 目的地和来源 | 本次处理 |
| --- | --- |
| [阿根廷](<https://cshan.cancilleria.gob.ar/es/exenci%C3%B3n-de-visado-para-ciudadanos-chinos-ave-para-ingresar-la-rep%C3%BAblica-argentina>) | 用黄白斜纹提示美签类别限制，保留原有美国绿卡分类和 30 天的说明。 |
| [格鲁吉亚](<https://www.matsne.gov.ge/en/document/view/2867377>) | 保留[普通护照免签](<https://ge.china-embassy.gov.cn/chn/lsfw/202405/t20240527_11312566.htm>)，补充[第 256 号令](<https://matsne.gov.ge/en/document/download/2867377/0/en/pdf#page=2>)所列美签、美国绿卡、加签和申根签的停留规则。 |
| [塞尔维亚](<https://www.mfa.gov.rs/en/citizens/travel-serbia/visa-requirements>) | 补充美签、美国绿卡和申根签。[塞外交部答疑](https://www.mfa.gov.rs/en/citizens/frequently-asked-questions)说明了中国护照持有人的 30 天和 90 天两种情形。 |
| [菲律宾](<https://cn.chongqingpcg.ph/>) | 区分[指定机场 14 天免签](<https://www.nia.gov.cn/n1817144/c1830153/content.html>)和[持指定签证 7 天免签](<https://beijingpe.dfa.gov.ph/images/2020/visa-eng-chn/Visa-Free-for-Chinese-Nationals_in_English.pdf#page=1>)，仅后者可申请延长 14 天。 |
| [危地马拉](<https://minex.gob.gt/index.php/din/3020-disposiciones-especiales-de-cambio-de-categoria-de-visado>) | 按[第 29 条](<https://igm.gob.gt/wp-content/uploads/2025/09/24.1.3-Reglamento-de-Visas-ACUERDO-NUMERO-IGM-015-2025.pdf#page=12>)提示持有效居留且能证明连续居住满 3 年的条件，保留灰色。 |
| [肯尼亚](<https://immigration.go.ke/eta/>) | 增加免签，保留出发前须取得[电子旅行授权](<https://etakenya.go.ke/general-information/>)的说明。 |
| [萨摩亚](<https://mpmc.gov.ws/divisions/immigration/permits-2/>) | 按[互免协定](https://ws.china-embassy.gov.cn/eng/lsfw_142098/lszj/202507/t20250703_11664605.htm)保留免签，另说明抵达时申请访客许可的条件。 |
| [皮特凯恩群岛](<https://www.government.pn/immigration>) | 以同船抵离、停留不超过 14 天的短期访客签为准，列为落地签。 |
| [埃及](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/aj_648628/rjjl_648638/>) | 补充落地签现金数额、往返机票和酒店订单，保留[开罗机场数字落地签](<https://eg.china-embassy.gov.cn/lsfw/202608/t20260801_11996650.htm>)说明。 |
| [玻利维亚](<https://santacruz.china-consulate.gov.cn/chn/lgzxtz/202604/t20260422_11897787.htm>) | 提醒备齐行程、财力和住宿材料，前往黄热病疫区还需接种证明。 |
| [洪都拉斯](<https://hn.china-embassy.gov.cn/lqfw/zytz/202612/t20261225_12086245.htm>) | 将事先报备并获批的要求置于首句，提示联系人和邀请函。 |
| [乌拉圭](<https://www.gub.uy/presidencia/comunicacion/noticias/uruguay-exime-ciudadanos-chinos-presentar-visa-consular-viajes-turismo>) | 保留[现行条件](<https://cs.mfa.gov.cn/zggmcg/ljmdd/nmz_657827/wlg_658511/rjjl_658521/>)。当地 2027 年 1 月 1 日起切换到免签，注明芯片护照、到访目的、五个入境口岸和停留期限。 |
| [挪威](https://www.sysselmesteren.no/en/visas-and-immigration) | 斯瓦尔巴群岛未单独绘制。在挪威备注中解释当地免签和往返申根区所需的入境次数。 |

## 简单电子签复核（2026 年 12 月 27 日）

以中国普通护照持有人短期自由行为准。能在线申请，材料通常可自行准备的电子签或电子旅行授权，归入“简单电子签”。数月银行流水、资金证明及保险通常可自行准备。护照副本需认证的，保留电子签并在备注中明确写出。需要邀请函的，须确认有面向散客、可单独办理的常规服务。实质审核财力及回国约束力、要求特定担保人或尚未确认有简易途径的，保留其他适用分类及提示。个案仍可能补件或被拒。

原 JSFiddle 有 43 个地区包含电子签记录，初次核对时有 59 个，合并去重后复核了 63 个。保留原图的 38 个以及加蓬、伊拉克和巴基斯坦，另补 4 个可用电子签停留更久的免签目的地。复核当日电子类共 45 地，其中 42 地显示简单电子签，肯尼亚、斯里兰卡、南非显示电子旅行授权。当前名单以 [countries.json](countries.json) 的生效规则为准。下表补充[初次核对记录](data/visa-review-2026-12-27.md)中电子签分类的变更依据。

| 目的地及资料 | 处理依据 |
| --- | --- |
| [泰国](<https://thaiconsulatela.thaiembassy.org/en/publicservice/tourist-visa-tourism-and-leisure-activities>) | [互免协定](<https://hochiminh.thaiembassy.org/th/content/agreement-between-the-government-of-the-kingdom-of>)限每次 30 天、每 180 天累计 90 天。可通过[泰国电子签系统](https://www.thaievisa.go.th/)自行办理 TR 签证，每次最多停留 60 天。 |
| [阿曼](<https://evisa.rop.gov.om/visa-eligibility>) | 保留[14 天免签条件](<https://www.fm.gov.om/en/visitors/entry-visas/>)。阿曼皇家警察局的[电子签申请指南](<https://evisa.rop.gov.om/documents/10183/42859/Apply%2Bfor%2BVisa_v3.pdf#page=9>)将中国列入第一组，可申请无需当地担保人的 30 天 26B 电子签。 |
| [贝宁](<https://sgg.gouv.bj/doc/decret-2023-489/download>) | 第 2023-489 号法令规定自首次入境起 90 天内累计免签 30 天。计划停留更久可[行前自行申请](<https://evisa.bj/faqs>)[90 天多次入境电子签](<https://evisa.bj/articles/costs-of-entry-visas-to-benin/8c948600-ca08-443e-bac9-33aae6583b54>)。 |
| [莫桑比克](<https://evisa.gov.mz/requirements>) | [免签 30 天须提前办 eTA](<https://mz.china-embassy.gov.cn/lqfw/202603/t20260327_11882385.htm>)。官方平台明确免签旅客计划停留更久可另办[电子签](<https://evisa.gov.mz/tourist-visa.html>)，可申请 60 天或 90 天，须备财力、住宿和返程票等材料。 |
| [澳大利亚](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas>)、[新西兰](<https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/genuine-intentions-to-visit-or-work-in-new-zealand/>) | 访客签审核财力和离境意愿。澳大利亚相关岛屿同样不标浅蓝。保留新西兰[从澳大利亚出发的 NZeTA 安排](<https://www.immigration.govt.nz/about-us/news-centre/easier-travel-from-australia-to-new-zealand-for-chinese-visitors/>)。 |
| [哥伦比亚](<https://cancilleria.gov.co/en/node/26938>) | 电子签要求用近六个月的流水证明月收入至少达法定最低月薪的十倍，另需医疗保险。难度说明沿用[原文](<https://www.uscreditcardguide.com/china-visa-free-map/>)的申请反馈，未推算通过率。保留[有条件免签](<https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minrelaciones_5488_2022.htm>)，停留时间和过境签例外参考[中国领事服务网](<https://cs.mfa.gov.cn/zggmcg/ljmdd/nmz_657827/glby_658201/>)。 |
| [巴林](<https://www.npra.gov.bh/en/services/visas-residence-permit/visa-services/type/visit-visa-two-weeks-single-entry/>) | 两周单次电子签需近三个月银行流水，显示至少1,000美元的稳定收入。保留简单电子签和落地签。 |
| [尼泊尔](<https://immigration.gov.np/eta-visa-nepal/>) | 移民局可直接签发 ETA，与[落地签预填表](<https://nepaliport-new.immigration.gov.np/on-arrival/IO01>)分开。两项都保留。 |
| [吉尔吉斯斯坦](<https://m.bjnews.com.cn/detail/1761976291129254.html>) | 保留长期美签、申根签免签。另有[电子签申请表](<https://www.evisa.e-gov.kg/images/turism_ts.pdf#page=1>)，如需邀请函，[中国护照持有人](<https://globalconnect.uz/kyrgyzstan-visa-for-chinese-citizens>)可向[旅行社单独申请](<https://globus-kyrgyzstan.kg/en/visa/>)。 |
| [摩尔多瓦](<https://mfa.gov.md/en/content/visa-regime-foreigners>) | 保留原有四项证件免签。[电子签网站的邀请函名单](<https://www.evisa.gov.md/Info/StateCuInvitatie/1000?c=en-US>)与外交部信息有出入，按外交部的名单及[材料要求](<https://mfa.gov.md/en/content/types-visas-requirements>)归入简单电子签。[申请入口](<https://www.evisa.gov.md/VisaFile/Inregistrare/?c=en-US>)有每日名额限制。 |
| [安圭拉](<https://evisa.gov.ai/>)、[日本](<https://www.mofa.go.jp/j_info/visit/visa/visaonline.html?lv=true>)、厄瓜多尔 | 分别涉及雇主信、居住地和指定代办机构、可能的领事面谈。安圭拉保留第三国证件免签。 |
| [尼日利亚](<https://immigration.gov.ng/info-center/tourism-visa-f5a/>)、[赤道几内亚](<https://www.equatorialguinea-evisa.com/tourist-visa.html>) | 电子签分别要求180天、90天银行流水。赤道几内亚要求逐页盖章，可用电子章。 |
| [巴布亚新几内亚](<https://icsa.gov.pg/zh-hans/explore-visa/visit/visitor>) | 自由行可凭本人申请信、行程及资金证明等申请电子签。[团队落地签](<https://icsa.gov.pg/do-i-need-a-visa?country=CN&purpose=visit>)只在备注说明。 |
| [乌克兰](<https://mfa.gov.ua/en/consular-affairs/entry-and-stay-foreigners-ukraine/e-visa>) | 电子签需资金证明和医疗保险。保留战时签发及入境提醒。 |
| [加纳](<https://evisa.immigration.gov.gh/applicant-guide.html>)、[特立尼达和多巴哥](<https://foreign.gov.tt/documents/489315/896007/eVisas_Supporting_Documents_%E7%94%B5%E5%AD%90%E7%AD%BE%E8%AF%81%E6%89%80%E9%9C%80%E8%AF%81%E6%98%8E%E6%96%87%E4%BB%B6.pdf/4681e8a8-f710-a4b7-db7f-49dc09327ada#page=1>) | 本次未调整，仍需核实除财力证明以外的申请条件。 |
| [圣赫勒拿](<https://evisa.sainthelena.gov.sh/faq/>) | 保险须涵盖医疗转运。停留满48小时还需无犯罪记录证明、旧护照及现护照所有页面等。 |
| [纳米比亚](<https://na.china-embassy.gov.cn/chn/lsyw/lsbhyxz/202604/W020260428821885098451.pdf#page=7>)、[乍得](<https://evisa.td/>) | 纳米比亚境外申请注意公证、译本及翻译证明。乍得保留原有材料提示。 |
| [博茨瓦纳](<https://gov.bw/visa-applications/visa-application-tourism-visa?page=1>) | 恢复简单电子签。网申要求经认证的护照副本等材料，须合成一个 PDF。 |
| [布基纳法索](<https://www.visaburkina.bf/en/entry-visas-to-burkina-faso-the-short-term-visa/>) | 需无传染病的体检证明和覆盖停留期的医疗保险。 |
| [毛里塔尼亚](<https://mr.china-embassy.gov.cn/lsfw/zytz/202607/t20260717_11985414.htm>)、[圭亚那](<https://portal.gov.gy/services/SVC-A59EC2>) | 邀请函或当地担保人。 |
| [南苏丹](<https://tradeinfohub.gov.ss/procedure/308/step/499>) | 官方通用清单列出邀请函和黄热病疫苗接种证明。[申请人反馈](<https://www.tripadvisor.com/ShowTopic-g2201790-i24471-k15457572-South_Sudan_eVisa_notes-South_Sudan.html>)还涉及当地担保人，具体以申请途径为准。 |
| [索马里](<https://www.immigration.gov.so/news/somalia-launches-e-visa-etas-system>)、[土库曼斯坦](<https://www.gov.uk/foreign-travel-advice/turkmenistan/entry-requirements>) | 索马里须提前申请电子旅行授权，[接待方材料说明](<https://dstravel.so/faq/>)提到邀请函。土库曼斯坦电子签注意旅行社担保和办理口岸。 |
| [刚果（金）](<https://evisa.gouv.cd/helps/faqs>) | 可提前申请入境批件，抵达后另付费办理7天签证。当地邀请函的公证、认证及邀请人身份证明见[申请人反馈](<https://www.tripadvisor.co.uk/ShowTopic-g294186-i9962-k15528750-DRC_evisa_notes-Democratic_Republic_of_the_Congo.html>)。 |
| [莱索托](<https://www.homeaffairs.gov.ls/e-visa/>) | 电子签系统暂停，改用邮件申请。担保人来信、体检等见[政府公布的申请清单](<https://www.gov.ls/eservice/format-for-non-citizens-service-delivery-charter/>)。 |
| [津巴布韦](<https://www.zimimmigration.gov.zw/?p=7186>) | 中国在 B 类名单，移民局鼓励提前在线办签。保留[落地签](<https://zw.china-embassy.gov.cn//zjjbbw/fjxz/>)，恢复简单电子签，按[官网建议](<https://www.evisa.gov.zw/faq.html>)提醒提前三周申请。 |
| [阿富汗](<https://eafghans.com/e-visa/visa-requirements.html>) | 资格查询同时检查国籍和居住地。中国护照搭配美国居住地可申请，搭配中国居住地则不可申请。[入境口岸](<https://evisa.mfa.gov.af/>)仅限喀布尔国际机场。 |
| [科威特](<https://kuwaitvisa.moi.gov.kw/tourist-visa-instructions>) | 按证件和居留条件核对资格，海合会居民注意职业要求。[中国驻科威特使馆说明](<https://kw.china-embassy.gov.cn/chn/lsfw/fkxz/200908/t20090824_1647722.htm>)。 |
| [利比亚](<https://evisa.gov.ly/visa-types?type=tourist>) | 需注册旅行社担保及团组函件，另有资金要求。 |
| [叙利亚](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/xly_648004/rjjl_648014/>) | 电子签受理情况须确认。保留使馆安全提醒及[以色列出入境记录限制](<https://www.gov.uk/foreign-travel-advice/syria/entry-requirements>)。 |
| [委内瑞拉](<https://francia.consuladovenezuela.org/?page_id=14314>) | 电子签需财力、住宿及行程材料。无犯罪记录证明按领区核对，另见[驻华使馆清单](<https://china.embajada.gob.ve/tramites-a-extranjeros/visas/visa-de-turista-t/>)。 |
| [加蓬](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jp_649807/>)、[伊拉克](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/ylk_648128/rjjl_648138/>)、[巴基斯坦](<https://visa.nadra.gov.pk/Chinese_guide.pdf#page=4>) | 均需出发前在线申请。加蓬在机场贴签时还须携带健康及接种证明。[巴基斯坦驻华使馆](<https://www.pakbj.org/evisainstructions/56.htm>)列明个人游客可用酒店预订代替邀请函。 |

## 本地运行

使用 Node.js 22 或更高版本，依次运行以下命令。

```sh
npm ci --ignore-scripts
npm run check
npm run test:browser
npm run poster
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

浏览器测试默认使用 /usr/bin/google-chrome，其他位置可通过 CHROME_BIN 指定。测试读取实际数据，检查字段格式、地区代码、规则切换、弹窗及各证件组合的着色，并用独立示例验证多标签、特殊填色和定时切换。测试还覆盖圆点触控、缩放复位、手绘与撤销、四种导出、打印、手机布局和外站请求。自动检查无法判断入境政策本身是否正确。

`npm run poster` 需要先构建地图。中文图例使用随开发依赖安装的 Noto Sans SC，线上网页不加载该字体。命令生成当前的 `dist/map.png` 和供同次发布使用的 `build/posters.json`，两者均不需要提交。

## 自动发布

合入 master 后，[GitHub Actions](https://github.com/USCreditCardGuide/visa-free-countries-and-regions-for-chinese/actions/workflows/map.yml) 先运行数据检查和浏览器测试。测试通过后单独的发布任务核对 master 仍指向该提交，再使用 GitHub OIDC 短期凭证上传。Worker 核对签发方、仓库及所有者 ID、工作流、提交、分支和文件摘要。PR 和手动运行只执行检查。GitHub 无需保存 Cloudflare 账号权限。

自动发布覆盖 index.html、map.js、categories.js、style.css、countries.json 和 map.png。发布前先核对线上两份静态资源和文件名内的摘要。Worker 按内容摘要写入 PNG，再一次性切换五个应用文件和图片索引。普通地图请求无需读取图片。发布后对照线上各文件、当前 PNG 的摘要和提交号，可以从 [版本信息](https://visa.uscreditcardguide.com/version) 查到对应的 Git 提交与运行 ID。节点间缓存更新需要一点时间。

## 静态资源和恢复

普通数据和界面修改随 master 自动发布。更新底图或缩放库时，先执行 npm run build。若静态资源摘要改变，按构建输出更新 map.js 中的文件名，再运行 npm run check 与浏览器测试。上线顺序如下。

1. 在原有 Worker 的静态资源中加入新版 dist/assets 文件，保留线上仍在用的旧资源。确认新文件能以正确类型获取。
2. 合入 master，等待自动发布和线上验证。核对 /version、桌面和移动端。
3. 运行 npm run poster，用已验证版本的 dist 更新整套静态资源作为 KV 故障时的备用页面和图片。保留上一版 Cloudflare 部署供回退。

Worker 名称为 usccg-visa-map。模块为 build/worker.mjs，静态目录 dist 绑定为 ASSETS，KV 命名空间 usccg-visa-map-releases 绑定为 RELEASES。配置 run_worker_first 为 /、/index.html、/map.js、/style.css、/countries.json、/categories.js、/map.png。保留 _headers 规则。

回退应用修改用 git revert 合入 master 并重新发布，保留后续其他人的修改。若涉及底图或缩放库，先恢复同时含两套资源的 Cloudflare 部署，等旧版应用重新发布并验证后再切换静态备用页。单独回退 Worker 不会撤销 KV 中的应用版本。

## 嵌入

```html
<iframe title="中国护照免签落地签地图" src="https://visa.uscreditcardguide.com/" width="100%" height="570" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
```
