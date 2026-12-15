# markdown-themes 完整 API 与参数参考

本文档列出 `@tidaltolabs/markdown-themes-engine@0.2.1`（主入口、`./markdown-it`、`./node`）及子主题包的导出接口。

---

## 1. 引擎核心入口（`@tidaltolabs/markdown-themes-engine`）

### 1.1 `createThemeEngine<Manifest extends ThemeManifest = ThemeManifest>()`

返回一个强类型主题注册与样式合成实例：

| 方法 | 精确签名 | 说明 |
|---|---|---|
| `register` | `(definition: ThemeDefinition<Manifest>) => void` | 校验 `manifestVersion === 1`、`id` 正则 `^[a-z0-9]+(?:-[a-z0-9]+)*$`、安全 `entry` 路径且不可重复；首注册项自动成为默认主题 |
| `setDefault` | `(id: string) => void` | 修改实例默认主题 ID（不存在则报错） |
| `resolve` | `(id?: string) => ThemeDefinition<Manifest>` | 按 ID 解析已注册主题，省略 `id` 返回当前默认主题 |
| `list` | `() => Manifest[]` | 按注册顺序返回全部主题清单列表 |
| `getCss` | `(id?: string) => Promise<string>` | 解析并拼接该主题全部安全重写后的 CSS 层 |

### 1.2 类型与低阶函数

- **`ThemeManifest`**：`{ manifestVersion: number; id: string; entry: string; base?: string; print?: string }`
- **`ThemeDefinition<Manifest>`**：`{ manifest: Manifest; sharedAssets?: boolean; readCss(path: string): Promise<string>; assetUrl(themeId: string, path: string): string }`
- **`resolveThemeLayers(definition: ThemeDefinition): Promise<string[]>`**：返回按顺序解析的各层 CSS 字符串数组。

---

## 2. `markdown-it` 容器插件（`@tidaltolabs/markdown-themes-engine/markdown-it`）

- **`markdownItTheme(markdown: MarkdownIt, options: ThemePluginOptions): void`**
  - `options.resolve(id?: string): { manifest: ThemeManifest }`
  - `options.containerId?: string`（默认 `"write"`）
  - 渲染时读取 `env.themeId`，外层包裹 `<article id="${containerId}" data-theme="${themeId}">...</article>`。

---

## 3. Node 安全文件读取（`@tidaltolabs/markdown-themes-engine/node`）

- **`resolveThemeFile(directory: string, relativePath: string): Promise<string>`**：结合 `normalizeThemePath` 校验目标文件真实路径位于 `directory` 之内。
- **`readThemeCss(directory: string, path: string): Promise<string>`**：安全读取 UTF-8 CSS 文件内容。

---

## 4. 全部 15 套内置主题包（`0.2.1`）

见 [THEMES.md](THEMES.md)：涵盖政务公文系列（`gov-red-letter`, `gov-red-standard`, `red-briefing`, `enterprise-red-simple`）、正式报告/招投标系列（`formal-report`, `formal-feasibility`, `formal-regulation`, `tender-blind`, `tender-business-blue`, `tender-classic`）与轻量阅读系列（`slate`, `typora-github`, `typora-like`, `typora-pixyll`, `typora-whitey`）及共用资源 `@tidaltolabs/markdown-theme-assets`。
