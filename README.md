# Markdown Themes

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

`TidaltoLabs/markdown-kit` 的 **L0 主题引擎与 15 套可独立安装排版主题包体系**（当前包系基准版本 `0.2.1`）。提供版本化主题清单（`theme.json`）、安全 CSS 层叠与 `@import` 深度控制、共享 Fandol 字体资产及 `markdown-it` 容器适配器，用于 Markdown 预览、分页排版与高保真 PDF/DOCX 导出。

## 内部组件与包清单

```mermaid
flowchart LR
    Assets["@tidaltolabs/markdown-theme-assets (共享 Fandol 字体资产)"]
    Engine["@tidaltolabs/markdown-themes-engine (引擎 + /markdown-it + /node)"]
    Themes["15 个独立主题包 (如 formal-report / formal-feasibility / slate / typora-github)"]
    Doc["@tidaltolabs/markdown-document & morphdoc-server"]

    Assets -- "theme-shared: 引用" --> Engine
    Themes --> Engine
    Engine --> Doc
```

- **引擎核心**：`@tidaltolabs/markdown-themes-engine@0.2.1`（主入口、`./markdown-it` 与 `./node`）
- **共享字体资产**：`@tidaltolabs/markdown-theme-assets@0.2.1`
- **15 个内置主题包**：完整主题 ID 与对应 npm 包名见 [docs/THEMES.md](docs/THEMES.md)。

## 快速上手

```ts
import MarkdownIt from "markdown-it";
import { createThemeEngine } from "@tidaltolabs/markdown-themes-engine";
import { markdownItTheme } from "@tidaltolabs/markdown-themes-engine/markdown-it";
import { readThemeCss } from "@tidaltolabs/markdown-themes-engine/node";

const engine = createThemeEngine();
engine.register({
  manifest: {
    manifestVersion: 1,
    id: "formal-report",
    entry: "theme.css",
    base: "base.css",
    print: "print.css",
  },
  sharedAssets: true,
  readCss: (relPath) => readThemeCss("/path/to/theme-pkg", relPath),
  assetUrl: (themeId, relPath) => `/theme-assets/${themeId}/${relPath}`,
});

const md = new MarkdownIt().use(markdownItTheme, {
  resolve: (id) => engine.resolve(id),
  containerId: "write",
});

const html = md.render("# 季度分析", { themeId: "formal-report" });
const css = await engine.getCss("formal-report");
```

## 文档导航

| 文档 | 内容摘要 | 适用读者 |
|---|---|---|
| [内置主题清单](docs/THEMES.md) | 全部 15 套内置主题 ID、npm 包名与共享资产对应表 | 所有选型与集成者 |
| [使用指南](docs/guide.md) | CSS 分层顺序（base/entry/print）、`@import` 与 `theme-shared:` 安全机制 | 主题定制与服务端开发者 |
| [完整 API 与参数参考](docs/api-reference.md) | `createThemeEngine`、`markdownItTheme`、`resolveThemeLayers` 与 `./node` 路径护栏 API | 引擎扩展开发者 |
| [跨仓对接契约](docs/integration.md) | 与 `markdown-document`、`paging-engine`、`paging-pdf` 及 `agent-plugins[report/pdf]` 对接说明 | 全栈研发 |
| [工程设计文档总目录](docs/README.md) | 既有调研（01）、决策（D1）、架构契约（A1）、里程碑（M01-M02）与审计记录 | 仓库维护者 |

## 许可协议

引擎源码采用 [Apache-2.0](LICENSE) 许可，各主题与 Fandol 字体包随包保留对应字体与样式许可声明。
