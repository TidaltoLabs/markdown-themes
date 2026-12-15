---
title: Markdown Themes 变更记录
type: changelog
status: active
updated: 2026-12-11
---

# Markdown Themes 变更记录

## [Unreleased]

## [0.6.0] - 2026-12-15

- 随 `markdown-kit` 全生态锁步统一升级全套 17 个主题与引擎包版本号至 `0.6.0`（无接口破坏性变更）。

## [0.2.1] - 2026-12-11

- 新增通用现代石板蓝灰主题 `@tidaltolabs/markdown-theme-slate`（`slate`），支持 `#write` 与 `.md-theme-write` 双根选择器、Tailwind Preflight 兼容排版及打印跨页约束。
- 17 个主题与引擎包统一接入 GitHub Actions npm OIDC Trusted Publishing 拓扑发布流水线。

## [0.2.0] - 2026-12-05

- 增加主题注册、实例默认主题、按次切换和 markdown-it 文档容器接口。
- 将十四套既有主题与共享字体独立打包，保持主题 ID、样式层级和字体映射。
- 逐文件四项覆盖率达到 100%，真实打包安装及 MorphDoc 主题 CSS 对照通过。
