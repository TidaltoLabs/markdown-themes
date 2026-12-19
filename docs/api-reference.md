# markdown-themes 完整 API 与参数参考

本文档列出 `@tidaltolabs/markdown-themes@0.8.1`（主入口、`./browser`、`./styles`、`./node`、`./markdown-it`、`./themes` 与 `./themes/<id>`）及共享资产包 `@tidaltolabs/markdown-theme-assets@0.8.1` 的核心导出接口。

---

## 1. 引擎核心入口（`@tidaltolabs/markdown-themes`）

### 1.1 `createThemeEngine<Manifest extends ThemeManifest = ThemeManifest>()`

返回一个强类型主题注册与样式合成实例：

| 方法 | 精确签名 | 说明 |
|---|---|---|
| `register` | `(definition: ThemeDefinition<Manifest>, options?: ThemeEngineRegisterOptions) => void` | 校验 `manifestVersion === 1`、`id` 正则 `^[a-z0-9]+(?:-[a-z0-9]+)*$`、安全 `entry` 路径且不可重复；首注册项自动成为默认主题 |
| `setDefault` | `(id: string) => void` | 修改实例默认主题 ID（不存在则报错） |
| `resolve` | `(id?: string) => ThemeDefinition<Manifest>` | 按 ID 解析已注册主题，省略 `id` 返回当前默认主题 |
| `list` | `() => Manifest[]` | 按注册顺序返回全部主题清单列表 |
| `getCss` | `(id?: string) => Promise<string>` | 解析并拼接该主题全部安全重写后的 CSS 层 |

### 1.2 类型与样式纯函数（`./styles`，零 `zod` 运行时依赖）

- **`ThemeManifest`**：`{ manifestVersion: number; id: string; entry: string; base?: string; print?: string }`
- **`ThemeDefinition<Manifest>`**：`{ manifest: Manifest; sharedAssets?: boolean; readCss(path: string): Promise<string>; assetUrl(themeId: string, path: string): string }`
- **`TAILWIND_PREFLIGHT_SAFE_CSS`**：单例化置顶的 `[data-theme]` 安全重置样式
- **`normalizeThemePath(path: string): string`**：拦截绝对路径、`..` 与未知协议
- **`scopeCssToDataTheme(...)`**：将主题样式收敛至 `[data-theme]` / `#write` 作用域，避免全局污染
- **`resolveBrowserFontUrls(css, themeId, assetBaseUrl?)`**：重写浏览器字体资源地址
- **`resolveThemeLayers(definition: ThemeDefinition): Promise<string[]>`**：返回按顺序解析的各层 CSS 字符串数组

---

## 2. 浏览器挂载入口（`@tidaltolabs/markdown-themes/browser`）

- **`mountStaticStyle(options: MountStaticStyleOptions): MountedStaticStyleHandle`**：挂载静态样式并去重
- **`mountThemeStyle(options: MountThemeStyleOptions): MountedThemeStyleHandle`**：挂载已编译主题 CSS
- **`mountTheme(options: MountThemeOptions): Promise<MountedThemeStyleHandle>`**：按主题对象挂载样式（支持 `extraCss` 附加层）
- **`clearMountedThemeStyleCache(): void`**：清理已挂载样式缓存

---

## 3. `markdown-it` 容器插件（`@tidaltolabs/markdown-themes/markdown-it`）

- **`markdownItTheme(markdown: MarkdownIt, options: ThemePluginOptions): void`**
  - `options.resolve(id?: string): { manifest: ThemeManifest }`
  - `options.containerId?: string`（默认 `"write"`）
  - 渲染时读取 `env.themeId`，外层包裹 `<article id="${containerId}" data-theme="${themeId}">...</article>`。

---

## 4. Node 安全文件读取与批量加载（`@tidaltolabs/markdown-themes/node`）

- **`getBuiltinThemesRoot(): string`**：返回包内随附内置主题目录
- **`loadBuiltinThemes(options?: LoadThemesOptions): Promise<ThemeEngine<ThemeManifest>>`**：批量加载内置主题；`0.8.1` 起支持自定义 `bundledRoot`（自动跳过 `_` 前缀及无 `theme.json` 子目录）
- **`loadLocalThemes(options: LoadLocalThemesOptions): Promise<ThemeEngine<ThemeManifest>>`**：加载宿主本地扩展主题
- **`resolveThemeFile(directory: string, relativePath: string): Promise<string>`**：结合 `normalizeThemePath` 校验真实路径归属
- **`readThemeCss(directory: string, path: string): Promise<string>`**：安全读取 UTF-8 CSS 文件内容
- **`readThemeAsset(...)` / `getThemeAssetContentType(filePath)`**：安全读取静态资源并推断 MIME 类型

---

## 5. 全部 15 套内置主题子路径（`0.8.1`）

见 [THEMES.md](THEMES.md)：通过 `@tidaltolabs/markdown-themes/themes/<id>` 按需引入，共享 Fandol 字体资源独立位于 `@tidaltolabs/markdown-theme-assets@0.8.1`。
