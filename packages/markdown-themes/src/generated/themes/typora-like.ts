/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `typora-like` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const typoraLikeTheme: BuiltinThemeModule = {
  id: "typora-like",
  manifest: {
  "manifestVersion": 1,
  "id": "typora-like",
  "name": "Clean",
  "version": "0.7.2",
  "description": "项目自有的简洁技术文档主题，不复制 Typora 官方主题代码。",
  "author": "morphdoc contributors",
  "license": "项目自有",
  "entry": "theme.css",
  "print": "print.css",
  "domPreset": "typora",
  "defaultFontSize": "16px",
  "supportedFeatures": [
    "code",
    "table",
    "task-list",
    "footnote",
    "katex",
    "mermaid"
  ],
  "docxStyle": {
    "preset": "technical"
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolHei",
        "aliases": [
          "Noto Sans CJK SC",
          "Source Han Sans SC",
          "Microsoft YaHei"
        ],
        "source": "theme-shared:official-fonts/FandolHei-Regular.woff2",
        "weight": 400,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "FandolHei",
        "aliases": [
          "Noto Sans CJK SC",
          "Source Han Sans SC",
          "Microsoft YaHei"
        ],
        "source": "theme-shared:official-fonts/FandolHei-Regular.woff2",
        "weight": 700,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      }
    ]
  },
  "bundled": true
} as BuiltinThemeModule["manifest"],
  baseCss: "",
  themeCss: ":root {\n  --md-text: #2f363d;\n  --md-muted: #68737d;\n  --md-border: #d8dee4;\n  --md-code-background: #f6f8fa;\n  --md-accent: #2563a6;\n}\n\n/* 根容器基础排版（嵌入式默认 100% 铺满父容器；独立文档阅读模式使用 .md-standalone 居中定宽） */\n#write {\n  color: var(--md-text);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-size: 16px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n/* 独立文档阅读模式显式居中定宽（经 scopeCssToDataTheme 作用域化后为 [data-theme=\"typora-like\"].md-standalone） */\n#write.md-standalone {\n  width: min(100%, 860px);\n  margin: 0 auto;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  color: #20262c;\n  font-weight: 650;\n  line-height: 1.35;\n}\n\n#write h1 {\n  margin: 2.2em 0 1em;\n  padding-bottom: 0.35em;\n  border-bottom: 1px solid var(--md-border);\n  font-size: 2em;\n}\n\n#write h2 {\n  margin: 2em 0 0.8em;\n  font-size: 1.55em;\n}\n\n#write h3 {\n  margin: 1.7em 0 0.7em;\n  font-size: 1.25em;\n}\n\n#write p {\n  margin: 0 0 1em;\n}\n\n#write a {\n  color: var(--md-accent);\n  text-decoration: none;\n}\n\n#write blockquote {\n  margin: 1.25em 0;\n  padding: 0.75em 1em;\n  border-left: 4px solid #b7c3cd;\n  color: var(--md-muted);\n  background: #f8fafb;\n}\n\n#write code {\n  padding: 0.12em 0.35em;\n  border-radius: 4px;\n  background: var(--md-code-background);\n  font-family: \"Cascadia Code\", \"SFMono-Regular\", Consolas, monospace;\n  font-size: 0.9em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1.25em 0;\n  padding: 1em 1.15em;\n  overflow: auto;\n  border: 1px solid #e4e8ec;\n  border-radius: 7px;\n  background: var(--md-code-background);\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .hljs-keyword,\n#write .hljs-selector-tag,\n#write .hljs-literal {\n  color: #9a3412;\n}\n\n#write .hljs-string,\n#write .hljs-attr {\n  color: #166534;\n}\n\n#write .hljs-title,\n#write .hljs-function {\n  color: #1d4ed8;\n}\n\n#write .hljs-comment {\n  color: #7c838a;\n  font-style: italic;\n}\n\n#write table {\n  width: 100%;\n  margin: 1.3em 0;\n  border-collapse: collapse;\n}\n\n#write th,\n#write td {\n  padding: 0.55em 0.75em;\n  border: 1px solid var(--md-border);\n  text-align: left;\n}\n\n#write th {\n  background: #f4f6f8;\n  font-weight: 650;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .contains-task-list {\n  padding-left: 0.25em;\n  list-style: none;\n}\n\n#write .md-task-list-item {\n  list-style: none;\n}\n\n#write .task-list-item-checkbox {\n  margin: 0 0.55em 0.2em 0;\n  vertical-align: middle;\n}\n\n#write .footnotes {\n  margin-top: 2.5em;\n  padding-top: 1em;\n  border-top: 1px solid var(--md-border);\n  color: var(--md-muted);\n  font-size: 0.9em;\n}\n\n#write .katex-display {\n  margin: 1.4em 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  text-align: center;\n}\n\n#write .mermaid {\n  margin: 1.5em auto;\n  text-align: center;\n}",
  printCss: "@media print {\n  #write,\n  #write.md-standalone {\n    width: auto;\n    max-width: none;\n    margin: 0;\n    background: #fff;\n  }\n\n  #write h1,\n  #write h2,\n  #write h3,\n  #write h4 {\n    break-after: avoid-page;\n  }\n\n  #write pre,\n  #write blockquote,\n  #write table,\n  #write figure,\n  #write img,\n  #write svg {\n    break-inside: avoid-page;\n  }\n\n  #write a {\n    color: inherit;\n  }\n}",
  css: ":root {\n  --md-text: #2f363d;\n  --md-muted: #68737d;\n  --md-border: #d8dee4;\n  --md-code-background: #f6f8fa;\n  --md-accent: #2563a6;\n}\n\n/* 根容器基础排版（嵌入式默认 100% 铺满父容器；独立文档阅读模式使用 .md-standalone 居中定宽） */\n#write {\n  color: var(--md-text);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-size: 16px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n/* 独立文档阅读模式显式居中定宽（经 scopeCssToDataTheme 作用域化后为 [data-theme=\"typora-like\"].md-standalone） */\n#write.md-standalone {\n  width: min(100%, 860px);\n  margin: 0 auto;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  color: #20262c;\n  font-weight: 650;\n  line-height: 1.35;\n}\n\n#write h1 {\n  margin: 2.2em 0 1em;\n  padding-bottom: 0.35em;\n  border-bottom: 1px solid var(--md-border);\n  font-size: 2em;\n}\n\n#write h2 {\n  margin: 2em 0 0.8em;\n  font-size: 1.55em;\n}\n\n#write h3 {\n  margin: 1.7em 0 0.7em;\n  font-size: 1.25em;\n}\n\n#write p {\n  margin: 0 0 1em;\n}\n\n#write a {\n  color: var(--md-accent);\n  text-decoration: none;\n}\n\n#write blockquote {\n  margin: 1.25em 0;\n  padding: 0.75em 1em;\n  border-left: 4px solid #b7c3cd;\n  color: var(--md-muted);\n  background: #f8fafb;\n}\n\n#write code {\n  padding: 0.12em 0.35em;\n  border-radius: 4px;\n  background: var(--md-code-background);\n  font-family: \"Cascadia Code\", \"SFMono-Regular\", Consolas, monospace;\n  font-size: 0.9em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1.25em 0;\n  padding: 1em 1.15em;\n  overflow: auto;\n  border: 1px solid #e4e8ec;\n  border-radius: 7px;\n  background: var(--md-code-background);\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .hljs-keyword,\n#write .hljs-selector-tag,\n#write .hljs-literal {\n  color: #9a3412;\n}\n\n#write .hljs-string,\n#write .hljs-attr {\n  color: #166534;\n}\n\n#write .hljs-title,\n#write .hljs-function {\n  color: #1d4ed8;\n}\n\n#write .hljs-comment {\n  color: #7c838a;\n  font-style: italic;\n}\n\n#write table {\n  width: 100%;\n  margin: 1.3em 0;\n  border-collapse: collapse;\n}\n\n#write th,\n#write td {\n  padding: 0.55em 0.75em;\n  border: 1px solid var(--md-border);\n  text-align: left;\n}\n\n#write th {\n  background: #f4f6f8;\n  font-weight: 650;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .contains-task-list {\n  padding-left: 0.25em;\n  list-style: none;\n}\n\n#write .md-task-list-item {\n  list-style: none;\n}\n\n#write .task-list-item-checkbox {\n  margin: 0 0.55em 0.2em 0;\n  vertical-align: middle;\n}\n\n#write .footnotes {\n  margin-top: 2.5em;\n  padding-top: 1em;\n  border-top: 1px solid var(--md-border);\n  color: var(--md-muted);\n  font-size: 0.9em;\n}\n\n#write .katex-display {\n  margin: 1.4em 0;\n  overflow-x: auto;\n  overflow-y: hidden;\n  text-align: center;\n}\n\n#write .mermaid {\n  margin: 1.5em auto;\n  text-align: center;\n}\n@media print {\n  #write,\n  #write.md-standalone {\n    width: auto;\n    max-width: none;\n    margin: 0;\n    background: #fff;\n  }\n\n  #write h1,\n  #write h2,\n  #write h3,\n  #write h4 {\n    break-after: avoid-page;\n  }\n\n  #write pre,\n  #write blockquote,\n  #write table,\n  #write figure,\n  #write img,\n  #write svg {\n    break-inside: avoid-page;\n  }\n\n  #write a {\n    color: inherit;\n  }\n}"
};

export const theme = typoraLikeTheme;
export default typoraLikeTheme;
