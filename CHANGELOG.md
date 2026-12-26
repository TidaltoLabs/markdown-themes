---
title: Markdown Themes 变更记录
type: changelog
status: active
updated: 2026-12-11
---

# Markdown Themes 变更记录

## [0.9.2] - 2026-12-26

### 变更
- 随 `markdown-kit v0.9.2` 全 15 仓严格锁步对齐发布（无功能行为变更）。

## [0.9.1] - 2026-12-26

### 变更
- 随 `markdown-kit v0.9.1` 全 15 仓严格锁步对齐发布（15 套内置 `theme.json` 版本同步升至 `0.9.1`，无功能行为变更）。

## [0.9.0] - 2026-12-23

### 变更
- 15 套内置主题清单与生成模块同步升至 `0.9.0`，随 `markdown-kit v0.9.0` 全 15 仓严格锁步对齐发布。

## [0.8.2] - 2026-12-19

### 变更
- 随 `markdown-kit v0.8.2` 全 14 仓严格锁步对齐发布。

## [0.8.1] - 2026-12-19

- `loadBuiltinThemes` 新增可选 `bundledRoot?: string`（空串自动回退包内置目录），扫描内置主题目录时跳过 `_` 前缀共享目录，并在自定义 `bundledRoot` 下跳过缺少 `theme.json` 的普通子目录。
- 全 14 仓锁步对齐 `v0.8.1`。

## [0.8.0] - 2026-12-19

### 新增
- `ThemeEngine.register(def, { override? })` 支持运行时注册与受控覆盖。
- `./node` 新增 `getThemeAssetContentType`、`readThemeAsset` 与 `loadLocalThemes`（严格 `realpath` 防越界与根目录自环拦截）。
- 新增零 `zod` 子路径 `./styles`，并在 `./browser` 重导出零 `zod` 样式辅助函数。

### 优化与修复
- `mountThemeStyle` 引入 128 条 LRU 作用域缓存（双 32 位 FNV-1a 哈希键）并导出 `clearMountedThemeStyleCache()`。

## [Unreleased]

## [0.7.4] - 2026-12-18

- 为 `@tidaltolabs/markdown-themes`（`["./themes/**/*.css"]`）与 `@tidaltolabs/markdown-theme-assets`（`false`）补齐精确 `sideEffects` 声明以优化 ESM 按需引入 Tree-shaking 体积；
- 随 `markdown-kit` 全生态锁步统一升版至 `0.7.4`。

## [0.7.3] - 2026-12-18

- 完成 `typora-github`、`typora-pixyll`、`typora-whitey` 嵌入式定宽与 `margin: auto` 解耦，全部 15 套官方主题均支持嵌入式容器零定宽/居中泄漏并补齐 `#write.md-standalone` 打印重置；
- `@tidaltolabs/markdown-themes/browser` 新增幂等单例 `mountStaticStyle()`，`mountTheme` / `mountThemeStyle` 支持 `extraCss` 与 `scopeExtraCss` 选项；
- 随 `markdown-kit` 全生态锁步统一升版至 `0.7.3`。

## [0.7.2] - 2026-12-17

- 移除 `slate/theme.css` 与 `typora-like/theme.css` 根 `#write` 的 `width: min(100%, 860px); margin: 0 auto;`，避免嵌入式聊天与工作台容器被强制定宽压窄；独立文档居中定宽迁至 `#write.md-standalone`，并同步补齐 `slate/print.css` 与 `typora-like/print.css` 的 `@media print` 复位选择器与生成 ESM 主题模块。

## [0.7.1] - 2026-12-17

- 修复 `themes/slate` 泄漏 `.md-theme-write` 与 `slate`/`typora-like` 打印样式保留 `html, body` 的问题，将 `scopeCssToDataTheme()` 升级为 CSS 状态机作用域重写器，全面覆盖全 15 套主题（含 `typora-github`/`typora-pixyll`/`typora-whitey` 裸标签、`*` 与 `body.typora-export`）；
- `browser.ts` 将 Tailwind Preflight 拆分为单例 `<style data-markdown-theme-preflight="true">` 并在内容未变化时跳过重复写入，新增 `mountTheme(theme, options)`（支持 `assetBaseUrl` 或自动剥离不可解析 `theme-shared:`/`./` `@font-face` 的 `resolveBrowserFontUrls()`）；
- 新增 `./themes` 与 15 套 `./themes/<id>` 纯 ESM 主题模块（零构建器 `?raw` 依赖），并在 `formal-feasibility/theme.css` 内收连续阅读排版视觉增强。

## [0.7.0] - 2026-12-17

- 将原 15 个独立主题包与引擎包整合收口为统一单包 `@tidaltolabs/markdown-themes`（搭配 `@tidaltolabs/markdown-theme-assets` 公共字体包），支持子路径 `./browser`、`./node`、`./markdown-it`、`./assets` 及 Zod Schema 校验与 Tailwind Preflight 安全 CSS。
- 随 `markdown-kit` 全生态锁步统一升版至 `0.7.0`。

## [0.6.0] - 2026-12-15

- 随 `markdown-kit` 全生态锁步统一升级全套 17 个主题与引擎包版本号至 `0.6.0`（无接口破坏性变更）。

## [0.2.1] - 2026-12-11

- 新增通用现代石板蓝灰主题 `@tidaltolabs/markdown-theme-slate`（`slate`），支持 `#write` 与 `.md-theme-write` 双根选择器、Tailwind Preflight 兼容排版及打印跨页约束。
- 17 个主题与引擎包统一接入 GitHub Actions npm OIDC Trusted Publishing 拓扑发布流水线。

## [0.2.0] - 2026-12-05

- 增加主题注册、实例默认主题、按次切换和 markdown-it 文档容器接口。
- 将十四套既有主题与共享字体独立打包，保持主题 ID、样式层级和字体映射。
- 逐文件四项覆盖率达到 100%，真实打包安装及 MorphDoc 主题 CSS 对照通过。
