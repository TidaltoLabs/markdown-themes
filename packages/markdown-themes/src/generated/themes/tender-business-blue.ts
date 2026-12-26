/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `tender-business-blue` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const tenderBusinessBlueTheme: BuiltinThemeModule = {
  id: "tender-business-blue",
  manifest: {
  "manifestVersion": 1,
  "id": "tender-business-blue",
  "name": "标书正式·商务蓝",
  "version": "0.9.2",
  "description": "适合商务标、解决方案和企业投标文件的专业蓝色主题。",
  "author": "morphdoc contributors",
  "license": "项目自有",
  "entry": "theme.css",
  "print": "print.css",
  "domPreset": "generic",
  "defaultFontSize": "17px",
  "supportedFeatures": [
    "code",
    "table",
    "task-list",
    "footnote",
    "katex",
    "mermaid",
    "echarts"
  ],
  "category": "tender",
  "compatibleProfiles": [
    "tender"
  ],
  "pageDefaults": {
    "margins": {
      "top": "25mm",
      "right": "25mm",
      "bottom": "25mm",
      "left": "30mm"
    }
  },
  "docxStyle": {
    "preset": "tender",
    "headings": {
      "color": "#1f4e79"
    },
    "hyperlink": {
      "color": "#2563eb"
    }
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
  themeCss: ":root {\n  --business-blue: #12558a;\n  --business-deep: #0b3557;\n  --business-cyan: #2b8cae;\n  --business-ink: #1d2730;\n  --business-muted: #64727d;\n  --business-border: #b5c8d6;\n  --business-soft: #edf5fa;\n}\n\n#write {\n  color: var(--business-ink);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 17px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  position: relative;\n  display: flex;\n  min-height: 220mm;\n  padding: 20mm 16mm;\n  border-top: 9mm solid var(--business-deep);\n  border-bottom: 3mm solid var(--business-cyan);\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n}\n\n#write .doc-cover-copy-mark {\n  align-self: flex-end;\n  margin: 0 0 18mm;\n  padding: 1mm 4mm;\n  color: #fff;\n  background: var(--business-blue);\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 5mm;\n  color: var(--business-deep);\n  font-size: 1.55em;\n  font-weight: 700;\n  line-height: 1.45;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 17mm;\n  color: var(--business-muted);\n}\n\n#write .doc-cover-title {\n  margin: 0 0 6mm;\n  color: var(--business-blue);\n  font-size: 2.65em;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  line-height: 1.25;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 28mm;\n  color: var(--business-cyan);\n  font-size: 1.4em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative,\n#write .doc-cover-date {\n  display: block;\n  width: 100%;\n  min-width: 100%;\n  margin: 2mm 0;\n  padding-bottom: 1mm;\n  border-bottom: 0.25mm solid var(--business-border);\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.9em;\n  padding: 0 0 0.4em;\n  border-bottom: 0.8mm solid var(--business-blue);\n  color: var(--business-deep);\n  font-size: 1.75em;\n}\n\n#write h2 {\n  margin: 1.5em 0 0.6em;\n  padding: 0.35em 0.65em;\n  border-left: 0.25em solid var(--business-cyan);\n  color: var(--business-deep);\n  background: linear-gradient(90deg, var(--business-soft), transparent);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.25em 0 0.45em;\n  color: var(--business-blue);\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid var(--business-border);\n}\n\n#write th {\n  color: #fff;\n  background: var(--business-blue);\n}\n\n#write tbody tr:nth-child(even) {\n  background: #f6fafc;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--business-cyan);\n  background: var(--business-soft);\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  background: #edf2f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #cbd8e0;\n  background: #f5f8fa;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}",
  printCss: "@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n}",
  css: ":root {\n  --business-blue: #12558a;\n  --business-deep: #0b3557;\n  --business-cyan: #2b8cae;\n  --business-ink: #1d2730;\n  --business-muted: #64727d;\n  --business-border: #b5c8d6;\n  --business-soft: #edf5fa;\n}\n\n#write {\n  color: var(--business-ink);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 17px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  position: relative;\n  display: flex;\n  min-height: 220mm;\n  padding: 20mm 16mm;\n  border-top: 9mm solid var(--business-deep);\n  border-bottom: 3mm solid var(--business-cyan);\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n}\n\n#write .doc-cover-copy-mark {\n  align-self: flex-end;\n  margin: 0 0 18mm;\n  padding: 1mm 4mm;\n  color: #fff;\n  background: var(--business-blue);\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 5mm;\n  color: var(--business-deep);\n  font-size: 1.55em;\n  font-weight: 700;\n  line-height: 1.45;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 17mm;\n  color: var(--business-muted);\n}\n\n#write .doc-cover-title {\n  margin: 0 0 6mm;\n  color: var(--business-blue);\n  font-size: 2.65em;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  line-height: 1.25;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 28mm;\n  color: var(--business-cyan);\n  font-size: 1.4em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative,\n#write .doc-cover-date {\n  display: block;\n  width: 100%;\n  min-width: 100%;\n  margin: 2mm 0;\n  padding-bottom: 1mm;\n  border-bottom: 0.25mm solid var(--business-border);\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.9em;\n  padding: 0 0 0.4em;\n  border-bottom: 0.8mm solid var(--business-blue);\n  color: var(--business-deep);\n  font-size: 1.75em;\n}\n\n#write h2 {\n  margin: 1.5em 0 0.6em;\n  padding: 0.35em 0.65em;\n  border-left: 0.25em solid var(--business-cyan);\n  color: var(--business-deep);\n  background: linear-gradient(90deg, var(--business-soft), transparent);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.25em 0 0.45em;\n  color: var(--business-blue);\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid var(--business-border);\n}\n\n#write th {\n  color: #fff;\n  background: var(--business-blue);\n}\n\n#write tbody tr:nth-child(even) {\n  background: #f6fafc;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--business-cyan);\n  background: var(--business-soft);\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  background: #edf2f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #cbd8e0;\n  background: #f5f8fa;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n}"
};

export const theme = tenderBusinessBlueTheme;
export default tenderBusinessBlueTheme;
