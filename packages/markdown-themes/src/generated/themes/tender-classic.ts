/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `tender-classic` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const tenderClassicTheme: BuiltinThemeModule = {
  id: "tender-classic",
  manifest: {
  "manifestVersion": 1,
  "id": "tender-classic",
  "name": "标书正式·经典黑白",
  "version": "0.7.4",
  "description": "适用于投标文件、响应文件和技术方案的经典黑白正式主题。",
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
      "color": "#000000"
    }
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
  themeCss: ":root {\n  --tender-ink: #111;\n  --tender-muted: #555;\n  --tender-border: #666;\n  --tender-soft: #f1f1f1;\n}\n\n#write {\n  color: var(--tender-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 17px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  display: flex;\n  min-height: 220mm;\n  padding: 14mm;\n  border: 0.8mm solid #222;\n  outline: 0.25mm solid #777;\n  outline-offset: -4mm;\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-copy-mark {\n  align-self: flex-end;\n  margin: 0 0 18mm;\n  padding: 1mm 4mm;\n  border: 0.4mm solid #222;\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 7mm;\n  font-size: 1.45em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 18mm;\n  color: var(--tender-muted);\n}\n\n#write .doc-cover-title {\n  margin: 0 0 8mm;\n  font-size: 2.5em;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  line-height: 1.35;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 28mm;\n  font-size: 1.4em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative,\n#write .doc-cover-date {\n  display: block;\n  min-width: 82%;\n  margin: 2mm 0;\n  text-align: left;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.9em;\n  padding-bottom: 0.4em;\n  border-bottom: 0.6mm solid #222;\n  font-size: 1.7em;\n}\n\n#write h2 {\n  margin: 1.5em 0 0.6em;\n  padding: 0.28em 0.55em;\n  border-left: 0.25em solid #222;\n  background: var(--tender-soft);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.45em 0.65em;\n  border: 0.3mm solid var(--tender-border);\n}\n\n#write th {\n  background: #e5e5e5;\n  text-align: center;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.7em 0.9em;\n  border: 0.3mm solid #999;\n  background: #f7f7f7;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.85em 1em;\n  overflow: auto;\n  border: 0.25mm solid #999;\n  background: #f5f5f5;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}",
  printCss: "@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n}",
  css: ":root {\n  --tender-ink: #111;\n  --tender-muted: #555;\n  --tender-border: #666;\n  --tender-soft: #f1f1f1;\n}\n\n#write {\n  color: var(--tender-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 17px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-tender {\n  display: flex;\n  min-height: 220mm;\n  padding: 14mm;\n  border: 0.8mm solid #222;\n  outline: 0.25mm solid #777;\n  outline-offset: -4mm;\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-copy-mark {\n  align-self: flex-end;\n  margin: 0 0 18mm;\n  padding: 1mm 4mm;\n  border: 0.4mm solid #222;\n  font-weight: 700;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 7mm;\n  font-size: 1.45em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-project-number {\n  margin: 0 0 18mm;\n  color: var(--tender-muted);\n}\n\n#write .doc-cover-title {\n  margin: 0 0 8mm;\n  font-size: 2.5em;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  line-height: 1.35;\n}\n\n#write .doc-cover-volume {\n  margin: 0 0 28mm;\n  font-size: 1.4em;\n  font-weight: 700;\n}\n\n#write .doc-cover-bidder,\n#write .doc-cover-representative,\n#write .doc-cover-date {\n  display: block;\n  min-width: 82%;\n  margin: 2mm 0;\n  text-align: left;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 0.9em;\n  padding-bottom: 0.4em;\n  border-bottom: 0.6mm solid #222;\n  font-size: 1.7em;\n}\n\n#write h2 {\n  margin: 1.5em 0 0.6em;\n  padding: 0.28em 0.55em;\n  border-left: 0.25em solid #222;\n  background: var(--tender-soft);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.45em 0.65em;\n  border: 0.3mm solid var(--tender-border);\n}\n\n#write th {\n  background: #e5e5e5;\n  text-align: center;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.7em 0.9em;\n  border: 0.3mm solid #999;\n  background: #f7f7f7;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.8em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.85em 1em;\n  overflow: auto;\n  border: 0.25mm solid #999;\n  background: #f5f5f5;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n@media print {\n  #write .doc-cover-tender {\n    break-after: page;\n  }\n}"
};

export const theme = tenderClassicTheme;
export default tenderClassicTheme;
