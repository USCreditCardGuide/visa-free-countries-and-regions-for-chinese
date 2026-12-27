# 中国护照免签落地签地图

[查看地图](https://visa.uscreditcardguide.com/) · [相关文章](https://www.uscreditcardguide.com/china-visa-free-map/)

## 地图和交互

底图采用 Wikimedia Commons 的 [BlankMap-World.svg](https://commons.wikimedia.org/wiki/File:BlankMap-World.svg)（2026-12-13 版，Public Domain）。仓库保存压缩的原始 SVG。构建时解压并校验文件，只提取轮廓和原图自带的定位圆点，保留独立地区，忽略隐藏的重叠边界、脚本和样式。底图上 246 个国家和地区都可交互。其中 90 个小国或地区另有圆点，着色由当日政策和勾选项决定。全图上相邻圆点会略微错开，放大后逐渐移向实际岛屿。当轮廓大到足以辨认时，圆点自动隐藏。

D3 Zoom 负责平移和缩放。缩放库、许可和地图数据随站点一起部署。鼠标悬停或轻点轮廓、圆点可查看中英文名称。着色地区同时显示签证分类。灰色表示当前选择下没有匹配的分类。点击加号可以绕选中的位置放大。导出包括带图例的 SVG、PNG、JPG 和单页 PDF。PDF 使用高清 JPG，以便保留中文图例。手绘标注仅保留在当前页面中，可随地图一起导出或打印。

## 可选免签条件

读者可以独立勾选美签、美国绿卡、加签和申根签。默认只勾选美签，刷新后恢复默认。对发证地直接入境、特定机场、签发国、签证类型和剩余有效期等限制，点开地区查看说明。切换时保留缩放位置、选中的地区和手绘标注。导出和打印的图例只列当前地图使用的颜色。

## 更新地图

在 [countries.json](countries.json) 找到国家或地区对应的两位代码。每个地区保留一行。`zh` 和 `en` 用于悬停提示，`display` 是主分类，`also` 是由其他适用分类组成的可选数组。要给灰色地区着色，按相同格式添加一行。要恢复灰色，移除对应行即可。灰色地区的名称来自 [categories.js](categories.js) 的 regionNames，缺失时使用浏览器的 Intl.DisplayNames。

| 分类代码 | 图例 | 颜色 |
| --- | --- | --- |
| visa_free | 免签 | 绿 |
| on_arrival | 落地签 | 深蓝 |
| evisa | 简单电子签 | 浅蓝 |
| us_visa | 持美签免签 | 金黄 |
| us_green_card | 持美国绿卡免签 | 青绿 |
| ca_visa | 持加签免签 | 珊瑚红 |
| schengen_visa | 持申根签免签 | 紫 |

无条件免签始终显示绿色。其余地区优先显示已勾选的免签条件。若同时符合多个勾选条件，按 `display`、`also` 的顺序取首个匹配颜色，提示框列出所有匹配条件。未匹配时按同样的顺序回到简单电子签或落地签分类，均无则显示灰色。每项条件单独录入，不从其他证件推断。

截至 2026 年 12 月 27 日，已核对原图合并后的 139 条记录并补充其他目的地。各地条件、资料链接、与原图的差异及特殊口径见[逐地区核对记录](data/visa-review-2026-12-27.md)。普通护照短期旅游以目的地当局最新规定为准。

- `note` 是入境条件。`labels` 可以覆盖某一类别的提示标题，例如区分进入申根区与第三国免签。若无符合勾选条件的颜色，`fallbackNote` 可在灰色状态显示。阿根廷仅在勾选美国绿卡时着色，其他时候由灰色提示说明适用的美签类别。
- `regionLabel` 是固定的地理标注，例如“关岛 · 美国属地 · 凭美签入境”中的“美国属地”。灰色时仍显示，多种证件同时匹配时只显示一次。属地的入境政策仍逐项填写。
- 只需在灰色地区附提醒时，用 `display: null` 和非空的 `note`，不填其他分类。
- 已确认生效日的规则可放入 `next`。其中 `from` 必须指定时区，其他字段完整描述届时替换的分类与说明。日期按目的地当地时间换算。页面初始加载、切回页面、到期后一分钟内都会检查。普通文本中的日期不会触发自动变色。到期后核实最新公告，移除已完成的切换并相应更新测试。
- 修改数据时同步补充来源和适用范围。对单独国家的证件优惠逐条查证，保留有分歧的口径，不从一种证件推断另一种证件。

## 简单电子签复核（2026 年 12 月 27 日）

以中国普通护照持有人短期自由行为准。能在线申请，材料通常可自行准备的电子签或电子旅行授权，归入“简单电子签”。数月银行流水、资金证明及保险都算个人可备材料。需要邀请函的，须确认有面向散客、可单独办理的常规服务。实质审核财力及回国约束力、要求特定担保人或尚未确认有简易途径的，保留其他适用分类及提示。个案仍可能补件或被拒。

原 JSFiddle 有 43 个地区包含电子签记录（含与其他颜色重叠的记录），上版地图有 59 个，合并去重后复核了 63 个。本次保留原图的 36 个以及上版已修正的加蓬、伊拉克和巴基斯坦，合计 39 个。按所有适用分类统计，含同时符合落地签或第三国证件免签的目的地。完整名单见[数据测试](tests/data.test.mjs)。下表补充[初次核对记录](data/visa-review-2026-12-27.md)中电子签分类的变更依据。

| 目的地及资料 | 处理依据 |
| --- | --- |
| [澳大利亚](<https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas>)、[新西兰](<https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/genuine-intentions-to-visit-or-work-in-new-zealand/>) | 访客签审核财力和离境意愿。澳大利亚相关岛屿同样不标浅蓝。保留新西兰[从澳大利亚出发的 NZeTA 安排](<https://www.immigration.govt.nz/about-us/news-centre/easier-travel-from-australia-to-new-zealand-for-chinese-visitors/>)。 |
| [哥伦比亚](<https://cancilleria.gov.co/en/node/26938>) | 申请要求包括财力证明。难度说明沿用[原文](<https://www.uscreditcardguide.com/china-visa-free-map/>)的申请反馈，未推算通过率。保留[有条件免签](<https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minrelaciones_5488_2022.htm>)，停留时间和过境签例外参考[中国领事服务网](<https://cs.mfa.gov.cn/zggmcg/ljmdd/nmz_657827/glby_658201/>)。 |
| [巴林](<https://www.npra.gov.bh/en/services/visas-residence-permit/visa-services/type/visit-visa-two-weeks-single-entry/>) | 两周单次电子签需近三个月银行流水。保留落地签和简单电子签，仍显示落地签。 |
| [尼泊尔](<https://immigration.gov.np/eta-visa-nepal/>) | 移民局可直接签发 ETA，与[落地签预填表](<https://nepaliport-new.immigration.gov.np/on-arrival/IO01>)分开。保留两项，仍显示落地签。 |
| [吉尔吉斯斯坦](<https://m.bjnews.com.cn/detail/1761976291129254.html>) | 保留长期美签、申根签免签。另有[电子签申请表](<https://www.evisa.e-gov.kg/images/turism_ts.pdf#page=1>)，如需邀请函，[中国护照持有人](<https://globalconnect.uz/kyrgyzstan-visa-for-chinese-citizens>)可向[旅行社单独申请](<https://globus-kyrgyzstan.kg/en/visa/>)。 |
| [摩尔多瓦](<https://mfa.gov.md/en/content/visa-regime-foreigners>) | 保留原有四项证件免签。[电子签网站的邀请函名单](<https://www.evisa.gov.md/Info/StateCuInvitatie/1000?c=en-US>)与外交部信息有出入，按外交部的名单及[材料要求](<https://mfa.gov.md/en/content/types-visas-requirements>)归入简单电子签。[申请入口](<https://www.evisa.gov.md/VisaFile/Inregistrare/?c=en-US>)有每日名额限制。 |
| [安圭拉](<https://evisa.gov.ai/>)、[日本](<https://www.mofa.go.jp/j_info/visit/visa/visaonline.html?lv=true>)、厄瓜多尔 | 分别涉及雇主信、居住地和指定代办机构、可能的领事面谈。安圭拉保留第三国证件免签。 |
| [尼日利亚](<https://immigration.gov.ng/info-center/tourism-visa-f5a/>)、[赤道几内亚](<https://www.equatorialguinea-evisa.com/tourist-visa.html>) | 电子签分别要求180天、90天银行流水。赤道几内亚要求逐页盖章，可用电子章。 |
| [巴布亚新几内亚](<https://icsa.gov.pg/zh-hans/explore-visa/visit/visitor>) | 自由行可凭本人申请信、行程及资金证明等申请电子签。[团队落地签](<https://icsa.gov.pg/do-i-need-a-visa?country=CN&purpose=visit>)只在备注说明。 |
| [乌克兰](<https://mfa.gov.ua/en/consular-affairs/entry-and-stay-foreigners-ukraine/e-visa>) | 电子签需资金证明和医疗保险。保留战时签发及入境提醒。 |
| [加纳](<https://evisa.immigration.gov.gh/applicant-guide.html>)、[特立尼达和多巴哥](<https://foreign.gov.tt/documents/489315/896007/eVisas_Supporting_Documents_%E7%94%B5%E5%AD%90%E7%AD%BE%E8%AF%81%E6%89%80%E9%9C%80%E8%AF%81%E6%98%8E%E6%96%87%E4%BB%B6.pdf/4681e8a8-f710-a4b7-db7f-49dc09327ada#page=1>) | 本次未调整，仍需核实除财力证明以外的申请条件。 |
| [圣赫勒拿](<https://evisa.sainthelena.gov.sh/faq/>)、[纳米比亚](<https://na.china-embassy.gov.cn/chn/lsyw/lsbhyxz/202604/W020260428821885098451.pdf#page=7>)、[乍得](<https://evisa.td/>) | 需核实财力、保险或公证等材料。 |
| [博茨瓦纳](<https://gov.bw/visa-applications/visa-application-tourism-visa?page=0>)、[布基纳法索](<https://www.visaburkina.bf/en/entry-visas-to-burkina-faso-the-short-term-visa/>) | 申请材料分别涉及认证副本、体检证明。 |
| [毛里塔尼亚](<https://mr.china-embassy.gov.cn/lsfw/zytz/202607/t20260717_11985414.htm>)、[南苏丹](<https://tradeinfohub.gov.ss/procedure/308/step/499>)、[圭亚那](<https://portal.gov.gy/services/SVC-A59EC2>) | 邀请函或当地担保人。 |
| [索马里](<https://usa.mfa.gov.so/how-to-apply-somali-evisa-online/>)、[土库曼斯坦](<https://www.gov.uk/foreign-travel-advice/turkmenistan/entry-requirements>) | 未确认中国普通护照自由行的简易办理条件，保留办签和口岸提醒。 |
| [刚果（金）](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/ggj_649497/zggslg_649551/>)、[莱索托](<https://www.homeaffairs.gov.ls/e-visa/>)、[津巴布韦](<https://zw.china-embassy.gov.cn//zjjbbw/fjxz/>) | 维持上次对原图的修正，前两者灰色，津巴布韦落地签。 |
| [加蓬](<https://cs.mfa.gov.cn/zggmcg/ljmdd/fz_648564/jp_649807/>)、[伊拉克](<https://cs.mfa.gov.cn/zggmcg/ljmdd/yz_645708/ylk_648128/rjjl_648138/>)、[巴基斯坦](<https://visa.nadra.gov.pk/Chinese_guide.pdf#page=4>) | 维持上版对原图的修正，出发前在线申请，具体入境要求见备注。 |

## 本地运行

使用 Node.js 22 或更高版本，依次运行以下命令。

```sh
npm ci --ignore-scripts
npm run check
npm run test:browser
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

浏览器测试默认使用 /usr/bin/google-chrome，其他位置可通过 CHROME_BIN 指定。测试用独立页面模拟文章内嵌地图，核对中英文名称、可选免签条件、着色、圆点触控、缩放复位、手绘与撤销、四种导出、手机布局和外站请求。

## 自动发布

合入 master 后，[GitHub Actions](https://github.com/USCreditCardGuide/visa-free-countries-and-regions-for-chinese/actions/workflows/map.yml) 先运行数据检查和浏览器测试。测试通过后单独的发布任务核对 master 仍指向该提交，再使用 GitHub OIDC 短期凭证上传。Worker 核对签发方、仓库及所有者 ID、工作流、提交、分支和文件摘要。PR 和手动运行只执行检查。GitHub 无需保存 Cloudflare 账号权限。

自动发布覆盖 index.html、map.js、categories.js、style.css 和 countries.json。发布前先核对线上两份静态资源和文件名内的摘要。五个应用文件作为一个版本写入隔离的 Workers KV。发布后对照线上各文件和提交号，可以从 [版本信息](https://visa.uscreditcardguide.com/version) 查到对应的 Git 提交与运行 ID。节点间缓存更新需要一点时间。

## 静态资源和恢复

普通数据和界面修改随 master 自动发布。更新底图或缩放库时，先执行 npm run build。若静态资源摘要改变，按构建输出更新 map.js 中的文件名，再运行 npm run check 与浏览器测试。上线顺序如下。

1. 在原有 Worker 的静态资源中加入新版 dist/assets 文件，保留线上仍在用的旧资源。确认新文件能以正确类型获取。
2. 合入 master，等待自动发布和线上验证。核对 /version、桌面和移动端。
3. 用已验证版本的 dist 更新整套静态资源作为 KV 故障时的备用页面。保留上一版 Cloudflare 部署供回退。

Worker 名称为 usccg-visa-map。模块为 build/worker.mjs，静态目录 dist 绑定为 ASSETS，KV 命名空间 usccg-visa-map-releases 绑定为 RELEASES。配置 run_worker_first 为 /、/index.html、/map.js、/style.css、/countries.json、/categories.js。保留 _headers 规则。

回退应用修改用 git revert 合入 master 并重新发布，保留后续其他人的修改。若涉及底图或缩放库，先恢复同时含两套资源的 Cloudflare 部署，等旧版应用重新发布并验证后再切换静态备用页。单独回退 Worker 不会撤销 KV 中的应用版本。

## 嵌入

```html
<iframe title="中国护照免签落地签地图" src="https://visa.uscreditcardguide.com/" width="100%" height="570" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
```
