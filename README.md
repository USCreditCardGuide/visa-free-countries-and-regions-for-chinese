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
| evisa | 电子签 / ETA | 浅蓝 |
| us_visa | 持美签免签 | 金黄 |
| us_green_card | 持美国绿卡免签 | 青绿 |
| ca_visa | 持加签免签 | 珊瑚红 |
| schengen_visa | 持申根签免签 | 紫 |

无条件免签始终显示绿色。其余地区优先显示已勾选的免签条件。若同时符合多个勾选条件，按 `display`、`also` 的顺序取首个匹配颜色，提示框列出所有匹配条件。未匹配时按同样的顺序回到原有电子签或落地签分类，均无则显示灰色。每项条件单独录入，不从其他证件推断。

截至 2026 年 12 月 27 日，已核对原图合并后的 139 条记录并补充其他目的地。各地条件、资料链接、与原图的差异及特殊口径见[逐地区核对记录](data/visa-review-2026-12-27.md)。普通护照短期旅游以目的地当局最新规定为准。

- `note` 是入境条件。`labels` 可以覆盖某一类别的提示标题，例如区分进入申根区与第三国免签。若无符合勾选条件的颜色，`fallbackNote` 可在灰色状态显示。阿根廷仅在勾选美国绿卡时着色，其他时候由灰色提示说明适用的美签类别。
- 只需在灰色地区附提醒时，用 `display: null` 和非空的 `note`，不填其他分类。
- 已确认生效日的规则可放入 `next`。其中 `from` 必须指定时区，其他字段完整描述届时替换的分类与说明。日期按目的地当地时间换算。页面初始加载、切回页面、到期后一分钟内都会检查。普通文本中的日期不会触发自动变色。到期后核实最新公告，移除已完成的切换并相应更新测试。
- 修改数据时同步补充来源和适用范围。对单独国家的证件优惠逐条查证，保留有分歧的口径，不从一种证件推断另一种证件。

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
