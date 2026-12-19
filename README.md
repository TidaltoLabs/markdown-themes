# Markdown Themes

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

`TidaltoLabs/markdown-kit` 的 **L0 统一主题单包与共享字体资产体系**（当前锁步版本 `0.8.1`）。提供版本化主题清单（`theme.json`）、安全 CSS 层叠与 `@import` 深度控制、零 `zod` 运行时 `./styles`、`#write` / `[data-theme]` 作用域隔离、Node 主题加载 `./node`（含自定义 `bundledRoot`）、共享 Fandol 字体资产及 `markdown-it` 容器适配器。

## 内部包清单（2 包，自 `v0.7.0` 起收敛）

```mermaid
flowchart LR
    Assets["@tidaltolabs/markdown-theme-assets (共享 Fandol 字体资产)"]
    Unified["@tidaltolabs/markdown-themes (主入口 / ./browser / ./styles / ./node / ./markdown-it / ./themes/*)"]
    Doc["@tidaltolabs/markdown-document & morphdoc-server"]

    Assets -- "theme-shared: 引用" --> Unified
    Unified --> Doc
```

- **统一主题引擎与 15 套内置主题**：`@tidaltolabs/markdown-themes@0.8.1`（整合原 `markdown-themes-engine` 与 15 套独立主题包，提供 `.`、`./browser`、`./styles`、`./node`、`./markdown-it`、`./themes` 与 `./themes/<id>` 按需子路径）
- **共享字体资产**：`@tidaltolabs/markdown-theme-assets@0.8.1`
- **15 套内置主题 ID 清单**：见 [docs/THEMES.md](docs/THEMES.md)。

## 快速上手

```ts
import MarkdownIt from "markdown-it";
import { createThemeEngine } from "@tidaltolabs/markdown-themes";
import { markdownItTheme } from "@tidaltolabs/markdown-themes/markdown-it";
import { loadBuiltinThemes } from "@tidaltolabs/markdown-themes/node";

// 方式一：Node 服务端/桌面端批量加载内置主题（支持传入自定义 bundledRoot）
const engine = await loadBuiltinThemes({ bundledRoot: undefined });

// 方式二：浏览器按需静态引入单套主题（零顶层全量打包）
// import formalReport from "@tidaltolabs/markdown-themes/themes/formal-report";
// import { mountTheme } from "@tidaltolabs/markdown-themes/browser";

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
| [内置主题清单](docs/THEMES.md) | 全部 15 套内置主题 ID、`./themes/<id>` 子路径与共享资产对应表 | 所有选型与集成者 |
| [使用指南](docs/guide.md) | CSS 分层顺序（base/entry/print）、`@import` 与 `theme-shared:` 安全机制 | 主题定制与服务端开发者 |
| [完整 API 与参数参考](docs/api-reference.md) | `.`、`./browser`、`./styles`、`./node`、`./markdown-it` 与 `./themes/*` 接口说明 | 引擎扩展开发者 |
| [跨仓对接契约](docs/integration.md) | 与 `markdown-document`、`paging-engine`、`paging-pdf` 及 `agent-plugins[report/pdf]` 对接说明 | 全栈研发 |
| [工程设计文档总目录](docs/README.md) | 既有调研（01）、决策（D1）、架构契约（A1）、里程碑（M01-M02）与审计记录 | 仓库维护者 |

## 许可协议

引擎源码采用 [Apache-2.0](LICENSE) 许可，各主题与 Fandol 字体包随包保留对应字体与样式许可声明。
