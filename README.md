# Markdown Themes

Markdown 主题引擎及可独立安装的主题包。主题库提供版本化清单、CSS、字体和其他主题资源，适用于基于 Markdown 的文档预览和导出。当前仓库为 A1 主题包系的初始源码和协作入口。

从 [工程文档](docs/README.md) 查看开发规约、路线图、主题契约和迁移验收。

## 包系设计

- `@tidaltolabs/markdown-themes-engine` 提供主题注册、实例默认主题，以及按次渲染选择和解析主题。
- `@tidaltolabs/markdown-themes-engine/markdown-it` 将已注册主题接入 markdown-it 的文档容器。
- `@tidaltolabs/markdown-theme-*` 分别发布主题。宿主安装所需的主题，并将其清单和资源注册给引擎。首个样板主题可采用 `@tidaltolabs/markdown-theme-github` 命名。

主题定义文档视觉样式和可选版式建议。纸张、边距、页眉页脚和页码由宿主解析为分页配置。主题清单记录作者、版本、许可证、DOM 预设和能力，主题资源随各包保留署名与许可。

## 与 MorphDoc 联调

源码联调路径为 `submodules/markdown-themes`。正式构建通过 MorphDoc 的 npm 包清单和锁文件选择发布版本。主题注册和分页运行时由宿主组合。

具体的公共接口和发布范围随首个实现版本确定。项目采用 [Apache-2.0 许可](LICENSE)。
