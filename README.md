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

## 资源与恢复

构建时从锁定的 ammap3 3.21.15 生成运行文件，发布目录是 dist。worldHigh.js 与迁移时的底图逐字节比对。保留 amCharts 署名和随附许可。导出工具只在打开菜单时加载，构建时将 Fabric 和 pdfmake 的动态属性访问改为普通函数，以便启用同源脚本限制。

Worker 名称为 usccg-visa-map。Cloudflare Workers Static Assets 托管地图和依赖。首次接入无需修改主题或安装插件。在 Cloudflare 中可从该 Worker 的 Deployments 选择上一版本恢复。Git 回退仅 revert 对应改动，保留其他提交。

## 嵌入

```html
<iframe title="中国护照免签落地签地图" src="https://visa.uscreditcardguide.com/" width="100%" height="570" frameborder="0" allow="fullscreen" allowfullscreen></iframe>
```
