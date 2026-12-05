---
title: Markdown Themes 路线图
type: roadmap
status: active
updated: 2026-12-05
---

# Markdown Themes 路线图

本文件是本仓的**里程碑与版本号唯一权威**。版本规则见 [[AGENTS]] §三。

仓库现有 README 和 Apache-2.0 许可。主题资源继承各自的许可证，目录与清单以现有 MorphDoc 为基线。

## 一、版本与能力

| 里程碑 | 版本 | 目标 | 状态 | 依赖 |
| --- | --- | --- | --- | --- |
| [[M01-theme-engine-and-default]] | `0.1.z` | 独立选择主题并输出可复用的 CSS | 候选验收通过 | MorphDoc A1 C8 及主题注册表盘点 |
| [[M02-built-in-theme-packages]] | `0.2.z` | 十四套主题独立打包并恢复宿主视觉 | 宿主对照通过，待核实再分发授权 | M01 的主题清单与样式契约 |

## 二、调研与决策索引

- [[01-morphdoc-theme-baseline]] 保存宿主现有接口、资源与兼容证据。
- [[D1-separate-theme-assets]] 记录包边界。
- [[A1-theme-contract]] 固定主题引擎、主题资产和宿主资源入口。

## 三、接入与发布顺序

各仓先构建、测试和打包，MorphDoc 使用固定提交的产物做全链路对照。统一收口核对各仓版本、CHANGELOG、GitHub 标签、npm 完整性和 MorphDoc 的锁文件。三个源码子模块用于联调。
