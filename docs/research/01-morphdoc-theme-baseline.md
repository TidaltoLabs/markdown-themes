---
title: 01 · Markdown Themes 宿主基线
type: research-report
status: active
updated: 2026-12-05
---

# 01 · Markdown Themes 宿主基线

## 目标

识别可迁移的通用能力和保持 MorphDoc 外部行为所需的对照项。

## 证据

- [官方] MorphDoc v0.6.8 对应提交 `af7e5f7`，本次盘点范围包括 `packages/application/src/theme-registry.ts`（`createThemeRegistry`、`getCss`、`getAsset`）、`packages/core/src/theme.ts`、`themes/*/theme.json` 和 `themes/_shared/official-fonts`。 [基线代码](https://github.com/TidaltoLabs/MorphDoc/tree/af7e5f7)
- [官方] 现有验收入口包括 `pnpm run test:e2e`、DOCX 用例及 Docker PDF 冒烟。 [基线测试清单](https://github.com/TidaltoLabs/MorphDoc/tree/af7e5f7/package.json)
- [推断] 独立引擎与每个主题分包，宿主组合已安装主题可以以固定的打包产物对同样的宿主输入运行。输入范围及约束见 [[A1-theme-contract]]。
- [待确认] 独立产物与当前生产版是否拥有同样的输出。用同一 Chromium 与字体生成预览、PDF、DOCX，并逐项比对页面、正文及资源。

## 第三方主题来源和授权

- [官方] Typora 的默认主题仓提供主题 CSS 和 README，仓库根目录未列出适用全部主题的许可证。 [Typora 默认主题源码](https://github.com/typora/typora-default-themes)
- [官方] Typora 的署名页列出 Pixyll 原作的 MIT 许可。现有 `pixyll.css` 包含该署名。 [Typora 署名](https://support.typora.io/Acknowledgement/#pixyll)
- [待确认] GitHub、Whitey 的 CSS 和三套主题共同使用的 `typora-base.css` 缺少明确的独立再分发授权。现有资产保留原署名，三个包目前用于本地制品和宿主等效验证。

## 实施取证

测试使用可追溯的来源提交、锁文件、环境和输入。实现阶段对照真实浏览器再更新里程碑验收记录。`v0.6.8` 的历史产物以 MorphDoc 的进度文档为入口。
