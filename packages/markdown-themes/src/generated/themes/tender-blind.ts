/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `tender-blind` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const tenderBlindTheme: BuiltinThemeModule = {
  id: "tender-blind",
  manifest: {
  "manifestVersion": 1,
  "id": "tender-blind",
  "name": "标书正式·技术暗标",
  "version": "0.7.4",
  "description": "面向技术暗标的纯黑白匿名主题，自动隐藏封面中的投标人和代表字段。",
  "author": "morphdoc contributors",
  "license": "项目自有",
  "entry": "theme.css",
  "print": "print.css",
  "domPreset": "generic",
  "defaultFontSize": "16px",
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
      "top": "25.4mm",
      "right": "25.4mm",
      "bottom": "25.4mm",
      "left": "31.7mm"
    }
  },
  "docxStyle": {
    "preset": "tender"
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolSong",
        "aliases": [
          "Noto Serif CJK SC",
          "Source Han Serif SC",
          "SimSun"
        ],
        "source": "theme-shared:official-fonts/FandolSong-Regular.woff2",
        "weight": 400,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "FandolSong",
        "aliases": [
          "Noto Serif CJK SC",
          "Source Han Serif SC",
          "SimSun"
        ],
        "source": "theme-shared:official-fonts/FandolSong-Bold.woff2",
        "weight": 700,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "FandolHei",
        "aliases": [
          "Noto Sans CJK SC",
          "Source Han Sans SC",
          "SimHei",
          "Microsoft YaHei"
        ],
        "source": "theme-shared:official-fonts/FandolHei-Regular.woff2",
        "weight": 400,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      }
    ]
  },
  "bundled": true
} as BuiltinThemeModule["manifest"],
  baseCss: "",
  themeCss: ":root {\n  --blind-ink: #000;\n  --blind-border: #333;\n  --blind-soft: #f3f3f3;\n}\n\n#write {\n  color: var(--blind-ink);\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 16px;\n  line-height: 1.7;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  display: flex;\n  min-height: 220mm;\n  padding: 18mm 12mm;\n  border: 0.5mm solid #000;\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-copy-mark {\n  margin: 0 0 20mm;\n  font-size: 1.15em;\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 7mm;\n  font-size: 1.45em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 20mm;\n}\n\n#write .doc-cover-title {\n  margin: 0 0 8mm;\n  font-size: 2.2em;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 24mm;\n  font-size: 1.3em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative {\n  display: none !important;\n}\n\n#write .doc-cover-date {\n  display: block;\n  margin-top: 18mm;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  color: #000;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.8em;\n  padding-bottom: 0.35em;\n  border-bottom: 0.5mm solid #000;\n  font-size: 1.55em;\n}\n\n#write h2 {\n  margin: 1.35em 0 0.5em;\n  font-size: 1.2em;\n}\n\n#write h3 {\n  margin: 1.15em 0 0.4em;\n  font-size: 1.05em;\n}\n\n#write p {\n  margin: 0 0 0.65em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write a {\n  color: #000;\n  text-decoration: none;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.6em 0.8em;\n  border: 0.25mm solid #777;\n  background: var(--blind-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.4em 0.55em;\n  border: 0.3mm solid var(--blind-border);\n}\n\n#write th {\n  background: #e9e9e9;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #777;\n  background: #f5f5f5;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}",
  printCss: "@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n\n  #write .doc-cover-bidder,\n  #write .doc-cover-representative {\n    display: none !important;\n  }\n}",
  css: ":root {\n  --blind-ink: #000;\n  --blind-border: #333;\n  --blind-soft: #f3f3f3;\n}\n\n#write {\n  color: var(--blind-ink);\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 16px;\n  line-height: 1.7;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  display: flex;\n  min-height: 220mm;\n  padding: 18mm 12mm;\n  border: 0.5mm solid #000;\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-copy-mark {\n  margin: 0 0 20mm;\n  font-size: 1.15em;\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 7mm;\n  font-size: 1.45em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 20mm;\n}\n\n#write .doc-cover-title {\n  margin: 0 0 8mm;\n  font-size: 2.2em;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 24mm;\n  font-size: 1.3em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative {\n  display: none !important;\n}\n\n#write .doc-cover-date {\n  display: block;\n  margin-top: 18mm;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  color: #000;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.8em;\n  padding-bottom: 0.35em;\n  border-bottom: 0.5mm solid #000;\n  font-size: 1.55em;\n}\n\n#write h2 {\n  margin: 1.35em 0 0.5em;\n  font-size: 1.2em;\n}\n\n#write h3 {\n  margin: 1.15em 0 0.4em;\n  font-size: 1.05em;\n}\n\n#write p {\n  margin: 0 0 0.65em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write a {\n  color: #000;\n  text-decoration: none;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.6em 0.8em;\n  border: 0.25mm solid #777;\n  background: var(--blind-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.4em 0.55em;\n  border: 0.3mm solid var(--blind-border);\n}\n\n#write th {\n  background: #e9e9e9;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #777;\n  background: #f5f5f5;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n\n  #write .doc-cover-bidder,\n  #write .doc-cover-representative {\n    display: none !important;\n  }\n}"
};

export const theme = tenderBlindTheme;
export default tenderBlindTheme;
