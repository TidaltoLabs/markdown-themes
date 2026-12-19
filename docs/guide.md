# markdown-themes 使用指南

本指南说明如何注册多套主题包、理解 CSS 层的加载与安全重写机制，以及在预览与打印模式下组合主题样式。

---

## 1. CSS 三层叠序与 `resolveThemeLayers`

`createThemeEngine().getCss(id)`（底层调用 `resolveThemeLayers(definition)`）按确定性顺序展开最多三层样式：
1. **`base`**（若清单存在 `manifest.base`）：基础排版变量与通用重置规则；
2. **`entry`**（必填 `manifest.entry`）：主题核心视觉定义；
3. **`print`**（若清单存在 `manifest.print`）：`@media print` 与分页专用微调样式。

每个 CSS 文件内部若包含 `@import`，递归展开且受最大深度 **`8` 层（`maximumImportDepth = 8`）** 与循环引用检测保护，防止无限递归。

---

## 2. 安全路径边界与资源 URL 重写

为确保主题包即使在离线电子公文或无外网 Docker 容器内渲染也不会请求未知外网资源：
- **相对路径规范化（`normalizeThemePath`）**：拦截绝对路径 `/...`、`..` 父级跳脱、空字节 `\0` 与未知协议 URL（如 `http:`/`https:`/`file:`）；
- **`theme-shared:` 共享字体协议**：仅当 `definition.sharedAssets === true` 时允许通过 `url("theme-shared:fonts/...")` 引用 `@tidaltolabs/markdown-theme-assets` 的共享资产，并通过 `assetUrl("_shared", path)` 交由宿主统一路由映射；
- **Node 端安全读取**：`@tidaltolabs/markdown-themes/node` 提供 `loadBuiltinThemes`、`loadLocalThemes`、`resolveThemeFile` 与 `readThemeCss`，严格检验 `realpath` 归属。

---

## 3. 多主题共存与按次请求切换

`markdownItTheme` 支持在单个 `MarkdownIt` 单例中通过 `render(source, { themeId })` 动态切换每个文档使用的 `<article id="write" data-theme="...">` 属性，无需为每套主题重复创建 `MarkdownIt` 实例。
