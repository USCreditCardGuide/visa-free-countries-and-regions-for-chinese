# 中国护照免签落地签地图

[查看地图](https://visa.uscreditcardguide.com/) · [查看各地的详细入境条件](https://www.uscreditcardguide.com/china-visa-free-map/)

## 更新地图

在 [countries.json](countries.json) 找到国家或地区对应的两位代码。每个地区保留一行。`zh` 和 `en` 用于悬停提示，`display` 决定颜色，`also` 保存旧图中的其他分类，不参与着色。需恢复为灰色的地区，移除相应行。

| display | 图例 | 颜色 |
| --- | --- | --- |
| visa_free | 免签 | 绿 |
| on_arrival | 落地签 | 深蓝 |
| evisa | 电子签 | 浅蓝 |
| us_visa | 持有美签可以免签 | 黄 |

原图在 2026 年 10 月 27 日更新。此次迁移按第 452 版实际着色处理了 163 条记录，合并后有 139 个地区。23 个地区同时有落地签和电子签，按原图展示电子签。哥伦比亚按原图展示持有美签可以免签。原图把中国大陆标为绿色。地图仅作示意，签证政策和适用范围以目的地政府的最新规定为准。

## 本地运行

使用 Node.js 22 或更高版本，依次运行以下命令。

```sh
npm ci --ignore-scripts
npm run check
npm run test:browser
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

浏览器测试默认使用 /usr/bin/google-chrome，其他位置可通过 CHROME_BIN 指定。测试用独立页面模拟文章内嵌地图，核对着色、缩放复位、PNG 下载、手机图例布局和外站请求。

## 自动发布

合入 master 后，[GitHub Actions](https://github.com/USCreditCardGuide/visa-free-countries-and-regions-for-chinese/actions/workflows/map.yml) 先运行数据检查和浏览器测试。测试通过后单独的发布任务核对 master 仍指向该提交，再使用 GitHub OIDC 短期凭证上传。Worker 核对签发方、仓库及所有者 ID、工作流、提交、分支和文件摘要。PR 和手动运行只执行检查。GitHub 无需保存 Cloudflare 账号权限。

自动发布覆盖 index.html、map.js、categories.js、style.css 和 countries.json。五个文件作为一个版本写入隔离的 Workers KV。发布后对照线上各文件和提交号，可以从 [版本信息](https://visa.uscreditcardguide.com/version) 查到对应的 Git 提交与运行 ID。节点间缓存更新需要一点时间。

回退日常修改用 git revert 合入 master，通过检查后重新发布。底图库、发布程序和安全响应头由基础设施部署维护，升级时需另外刷新静态资源与 Worker。Worker 或 KV 故障时，可切回带有独立静态副本的部署。

## 资源与恢复

构建时从锁定的 ammap3 3.21.15 生成运行文件，发布目录是 dist。worldHigh.js 与迁移时的底图逐字节比对。保留 amCharts 署名和随附许可。导出工具只在打开菜单时加载，构建时将 Fabric 和 pdfmake 的动态属性访问改为普通函数，以便启用同源脚本限制。

Worker 名称为 usccg-visa-map。重新部署基础设施时使用 npm run check 生成 dist 静态目录和 build/worker.mjs 模块。Cloudflare Workers Static Assets 绑定为 ASSETS，KV 命名空间 usccg-visa-map-releases 绑定为 RELEASES。配置 run_worker_first 为 /、/index.html、/map.js、/categories.js、/style.css、/countries.json。保留 _headers 规则。图库和导出工具由 Static Assets 直接响应。KV 读取失败或还没有发布记录时，从 ASSETS 提供完整静态版本。

仅升级或回退 Worker 代码不会回退 KV 中的地图内容。发生故障时，可在 Deployments 中选用迁移当天添加版本查询后的静态版本，随后修复并重新部署。

## 嵌入

```html
<iframe title="中国护照免签落地签地图" src="https://visa.uscreditcardguide.com/" width="100%" height="570" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
```
