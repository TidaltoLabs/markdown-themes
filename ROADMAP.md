---
title: Markdown Themes 路线图
type: roadmap
status: active
updated: 2026-12-19
---

# Markdown Themes 路线图

本文件记录本仓里程碑演进历史。自 `markdown-kit v0.6.0` 起，本仓遵循全 14 仓严格锁步统一版本号纪律（当前发布基线 **`0.8.1`**），版本规则见 [[AGENTS]] §三。

## 一、版本与能力演进

| 里程碑 / 版本 | 版本 | 目标 | 状态 | 依赖 |
| --- | --- | --- | --- | --- |
| [[M01-theme-engine-and-default]] | `0.1.z` | 独立选择主题并输出可复用的 CSS | ✅ 已完成 | MorphDoc A1 C8 及主题注册表盘点 |
| [[M02-built-in-theme-packages]] | `0.2.z` | 内置主题拆分并恢复宿主视觉 | ✅ 已完成 | M01 的主题清单与样式契约 |
| 单包收敛与零污染作用域 | `0.7.0`–`0.7.4` | 收敛为 `@tidaltolabs/markdown-themes` 单包 + `markdown-theme-assets`，统一 `#write`/`[data-theme]` 作用域与零 `zod` `./styles` | ✅ 已发布 | `markdown-kit` 全仓锁步 |
| 自定义 `bundledRoot` 与全覆盖收口 | `0.8.0`–`0.8.1` | `loadBuiltinThemes` 支持自定义 `bundledRoot`（跳过 `_` 前缀及无 `theme.json` 子目录），全仓 100% 覆盖率 | ✅ 已发布 | `markdown-kit v0.8.1` |

## 二、调研与决策索引

- [[01-morphdoc-theme-baseline]] 保存宿主现有接口、资源与兼容证据。
- [[D1-separate-theme-assets]] 记录资产包边界。
- [[A1-theme-contract]] 固定主题引擎、主题资产和宿主资源入口。

## 三、接入与发布顺序

各仓先构建、测试和打包，再由 `markdown-kit` 总仓按 `L0 -> L1 -> L2` 拓扑锁步发布，统一核对版本、`CHANGELOG.md`、GitHub 标签、npm 完整性与下游锁文件。
