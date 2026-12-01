# H.R. Giger 完整网页源码 · 高清图片版

## 用 VS Code 打开

1. 完整解压压缩包，得到 `HR-Giger-VSCode` 文件夹。
2. 在 VS Code 选择“文件 → 打开文件夹”，选中这个文件夹。
3. 也可以在 VS Code 打开 `HR-Giger.code-workspace`。
4. 双击 `index.html`，用 Chrome 或 Edge 浏览网页。若已安装 Live Server，也可以右键该文件，选择 Open with Live Server。

无需 npm、Node.js、构建命令或服务器。页面图片和交互可离线使用；博物馆官网、生平来源等外部链接需联网。

## 两种完整版本

| 文件 | 使用方式 |
| --- | --- |
| `index.html` | 适合在 VS Code 修改：与 CSS、JS、图片文件夹配套使用。 |
| `standalone.html` | 独立完整文件，内部已包含样式、图片和交互，可单独复制到其他位置打开。 |

两个版本打开时呈现相同页面。它们是独立副本：修改编辑版后，单文件版不会自动同步。

## 编辑哪个文件

| 内容 | 文件 |
| --- | --- |
| 标题、介绍、导航、卡片、时间轴 | `index.html` |
| 配色、字号、布局、手机适配 | `HRG.css` |
| 菜单、导航高亮、图片放大、方向键和触摸切换 | `script.js` |
| 首页背景 | `assets/images/hero-mask.webp` |
| 其他高清图片 | `assets/images/` 下的 12 张图片 |
| 标签页图标 | `assets/favicon.svg` |
| 图片增强说明与提示词 | `assets/image-sources.json` |

## 常用修改

- 调整全站颜色：修改 `HRG.css` 开头 `:root` 中的颜色变量。
- 调整手机布局：修改 `@media (max-width: 760px)` 和 `@media (max-width: 420px)` 对应样式。
- 替换照片：使用同名图片覆盖对应文件；若格式或文件名改变，还需修改 HTML 或 CSS 中的路径。
- 编辑版请保留所有配套文件。若只想发送一个文件，使用 `standalone.html`。

## 图片与检查说明

包含 13 个图片文件，高清素材长边约 1400–2048 像素。图片根据用户提供的低分辨率参考图经 AI 增强与细节重建，并非原作的精确高清扫描。原作权利归相应权利人所有；页面为非官方视觉主题展示。

已检查图片解码、文件相对路径、页面锚点、JavaScript 语法和压缩包完整性。未进行本轮真实浏览器或手机设备实测。
