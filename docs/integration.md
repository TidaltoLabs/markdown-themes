# markdown-themes 跨仓对接与集成契约

`markdown-themes` 为文档组装、分页、PDF 与前端预览提供统一的视觉主题皮肤层，并与 `agent-kit` 的报告及 PDF 插件形成主题 ID 映射约定。

---

## 1. 上下游协作拓扑

```mermaid
flowchart LR
    MT["@tidaltolabs/markdown-themes + @tidaltolabs/markdown-theme-assets"] --> MD["@tidaltolabs/markdown-document (封装完整页面/容器)"]
    MT --> PE["@tidaltolabs/paging-engine (Web 分页样式适配)"]
    PE --> PDF["@tidaltolabs/paging-engine/pdf / morphdoc-server"]
    PDF -- "HTTP /api/v1/themes" --> AP["agent-plugins[report/pdf] (ReportPlanHitlSpec / PdfRenderClient)"]
```

---

## 2. 跨仓核心约定

1. **主题 ID 全链路对齐**：
   - `agent-plugins[report]` 的 `ReportPlanHitlSpec` 默认可选 `'formal-report'` / `'business-brief'` / `'tech-spec'` 或锁定为 `'formal-feasibility'` 等后端公文主题；`morphdoc-server` 将这些 `theme_id` 映射到 `@tidaltolabs/markdown-themes` 中的 15 套内置主题并经 `list_themes` 返回前端。
2. **与 `markdown-document` & `paging-engine` 对接**：
   - 浏览器与无头打印端通过 `markdownItTheme` 将正文统一包进 `<article id="write" data-theme="<id>">` 容器，确保 `#write` / `[data-theme]` 作用域选择器精确命中且零全局 CSS 污染。
3. **共享 Fandol 字体许可合规**：
   - 各内置公文/招投标主题依赖的中文衬线/黑体资源由 `@tidaltolabs/markdown-theme-assets` 统一托管随包声明开源许可与版权署名，不在源码里内嵌 base64 巨型字库。
