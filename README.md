# 中国护照免签落地签地图

[查看地图](https://visa.uscreditcardguide.com/) · [查看各地的详细入境条件](https://www.uscreditcardguide.com/china-visa-free-map/)

## 地图和交互

底图采用 Wikimedia Commons 的 [BlankMap-World.svg](https://commons.wikimedia.org/wiki/File:BlankMap-World.svg)（2026-12-13 版，Public Domain）。仓库保存压缩的原始 SVG。构建时解压并校验文件，只提取轮廓和原图自带的定位圆点，保留独立地区，忽略隐藏的重叠边界、脚本和样式。底图上 246 个国家和地区都可交互。默认勾选美签时，139 个着色地区中有 49 个带圆点，107 个灰色地区中有 41 个带圆点。全图上相邻圆点会略微错开，放大后逐渐移向实际岛屿。当轮廓大到足以辨认时，圆点自动隐藏。

D3 Zoom 负责平移和缩放。缩放库、许可和地图数据随站点一起部署。鼠标悬停或轻点轮廓、圆点可查看中英文名称。着色地区同时显示签证分类。灰色表示当前选择下没有匹配的分类。点击加号可以绕选中的位置放大。导出包括带图例的 SVG、PNG、JPG 和单页 PDF。PDF 使用高清 JPG，以便保留中文图例。手绘标注仅保留在当前页面中，可随地图一起导出或打印。

## 可选免签条件

读者可以独立勾选美签、美国绿卡、加签和申根签。默认只勾选美签，刷新后恢复默认。选项旁的“数据待补”表示尚未录入该条件，添加第一条对应数据后提示自动消失。切换时保留缩放位置、选中的地区和手绘标注。导出和打印的图例只列当前地图使用的颜色。

## 更新地图

在 [countries.json](countries.json) 找到国家或地区对应的两位代码。每个地区保留一行。`zh` 和 `en` 用于悬停提示，`display` 是主分类，`also` 是由其他适用分类组成的可选数组。要给灰色地区着色，按相同格式添加一行。要恢复灰色，移除对应行即可。灰色地区的名称来自 [categories.js](categories.js) 的 regionNames，缺失时使用浏览器的 Intl.DisplayNames。

| 分类代码 | 图例 | 颜色 |
| --- | --- | --- |
| visa_free | 免签 | 绿 |
| on_arrival | 落地签 | 深蓝 |
| evisa | 电子签 | 浅蓝 |
| us_visa | 持美签免签 | 金黄 |
| us_green_card | 持美国绿卡免签 | 青绿 |
| ca_visa | 持加签免签 | 珊瑚红 |
| schengen_visa | 持申根签免签 | 紫 |

无条件免签始终显示绿色。其余地区优先显示已勾选的免签条件。若同时符合多个勾选条件，按 `display`、`also` 的顺序取首个匹配颜色，提示框列出所有匹配条件。未匹配时按同样的顺序回到原有电子签或落地签分类，均无则显示灰色。每项条件单独录入，不从其他证件推断。

原图在 2026 年 10 月 27 日更新。此次迁移按第 452 版实际着色处理了 163 条记录，合并后有 139 个地区。23 个地区同时有落地签和电子签，按原图展示电子签。哥伦比亚默认按原图显示持美签免签，取消美签后显示电子签。原图把中国大陆标为绿色。地图仅作示意，签证政策和适用范围以目的地政府的最新规定为准。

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
