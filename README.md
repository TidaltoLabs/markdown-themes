# Markdown Themes

Markdown 主题引擎及可独立安装的主题包。主题库提供版本化清单、CSS、字体和其他主题资源，适用于基于 Markdown 的文档预览和导出。

从 [工程文档](docs/README.md) 查看开发规约、路线图、主题契约和迁移验收。

## 包系设计

- `@tidaltolabs/markdown-themes-engine` 提供主题注册、实例默认主题，以及按次渲染选择和解析主题。
- `@tidaltolabs/markdown-themes-engine/markdown-it` 将已注册主题接入 markdown-it 的文档容器。
- 各主题独立打包。宿主安装所需的主题并注册清单和资源。完整包名和主题 ID 见[内置主题清单](docs/THEMES.md)。

主题定义文档视觉样式和可选版式建议。纸张、边距、页眉页脚和页码由宿主解析为分页配置。主题清单记录作者、版本、许可证、DOM 预设和能力，主题资源随各包保留署名与许可。

## 与 MorphDoc 联调

源码联调路径为 `submodules/markdown-themes`。正式构建通过 MorphDoc 的 npm 包清单和锁文件选择发布版本。主题注册和分页运行时由宿主组合。

引擎源码采用 [Apache-2.0 许可](LICENSE)，主题和字体包随包提供各自的许可与署名。
