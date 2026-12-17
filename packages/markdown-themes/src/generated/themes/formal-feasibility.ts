/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `formal-feasibility` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const formalFeasibilityTheme: BuiltinThemeModule = {
  id: "formal-feasibility",
  manifest: {
  "manifestVersion": 1,
  "id": "formal-feasibility",
  "name": "政企正式·可研报告",
  "version": "0.7.1",
  "description": "面向项目建议书和可行性研究报告的正式封面与章节排版主题。",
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
  "category": "formal",
  "compatibleProfiles": [
    "project-report"
  ],
  "pageDefaults": {
    "margins": {
      "top": "25mm",
      "right": "20mm",
      "bottom": "25mm",
      "left": "30mm"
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
          "SimHei",
          "Microsoft YaHei"
        ],
        "source": "theme-shared:official-fonts/FandolHei-Regular.woff2",
        "weight": 400,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      }
    ]
  },
  "docxStyle": {
    "preset": "formal"
  },
  "bundled": true
} as BuiltinThemeModule["manifest"],
  baseCss: "",
  themeCss: ":root {\n  --feasibility-navy: #17324d;\n  --feasibility-gold: #b09055;\n  --feasibility-ink: #20252a;\n  --feasibility-muted: #69737c;\n  --feasibility-border: #bbc5cd;\n  --feasibility-soft: #f2f5f7;\n}\n\n#write {\n  color: var(--feasibility-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 17px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-project-report {\n  display: flex;\n  min-height: 220mm;\n  padding: 18mm 12mm;\n  border-top: 2mm solid var(--feasibility-navy);\n  border-bottom: 0.7mm solid var(--feasibility-gold);\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 22mm;\n  color: var(--feasibility-navy);\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-title {\n  margin: 0 0 12mm;\n  color: #152c42;\n  font-size: 2.35em;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.35;\n}\n\n#write .doc-cover-version {\n  margin: 0 0 28mm;\n  color: var(--feasibility-gold);\n  font-size: 1.05em;\n  font-weight: 700;\n}\n\n#write .doc-cover-owner,\n#write .doc-cover-prepared-by,\n#write .doc-cover-date {\n  display: block;\n  min-width: 70%;\n  margin: 2mm 0;\n  color: #35434e;\n  font-size: 1em;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 1em;\n  padding: 0 0 0.45em;\n  border-bottom: 0.8mm solid var(--feasibility-navy);\n  color: var(--feasibility-navy);\n  font-size: 1.75em;\n}\n\n#write h2 {\n  margin: 1.6em 0 0.65em;\n  padding-bottom: 0;\n  border-bottom: none;\n  color: #234b6d;\n  font-size: 1.28em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  padding-left: 0.6em;\n  border-left: 0.22em solid var(--feasibility-gold);\n  color: var(--feasibility-navy);\n  font-size: 1.08em;\n}\n\n#write h4 {\n  font-size: 1em;\n}\n\n#write strong {\n  color: var(--feasibility-ink);\n  font-weight: 700;\n}\n\n#write h1 strong {\n  color: var(--feasibility-navy);\n}\n\n#write h2 strong {\n  color: #234b6d;\n}\n\n#write h3 strong,\n#write h4 strong {\n  color: inherit;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.55em 0 0.85em;\n  padding-left: 1.65em;\n}\n\n#write ul {\n  list-style-type: disc;\n}\n\n#write ol {\n  list-style-type: decimal;\n}\n\n#write li {\n  margin: 0.28em 0;\n  text-align: left;\n}\n\n#write li::marker {\n  color: var(--feasibility-navy);\n  font-weight: 600;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--feasibility-gold);\n  border-radius: 0;\n  box-shadow: none;\n  color: var(--feasibility-ink);\n  background: #faf8f3;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.48em 0.65em;\n  border: 1px solid var(--feasibility-border);\n}\n\n#write thead,\n#write th {\n  color: #fff;\n  background: var(--feasibility-navy);\n}\n\n#write th strong {\n  color: #fff;\n}\n\n#write tbody tr:nth-child(even) {\n  background: var(--feasibility-soft);\n}\n\n#write tbody tr:hover {\n  background: rgba(23, 50, 77, 0.04);\n}\n\n#write code {\n  padding: 0.1em 0.35em;\n  border-radius: 3px;\n  color: var(--feasibility-ink);\n  background: #eef1f3;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #d0d7dc;\n  border-radius: 4px;\n  color: var(--feasibility-ink);\n  background: #f6f8f9;\n  font-size: 0.86em;\n  line-height: 1.6;\n}\n\n#write pre code,\n#write .md-fences code {\n  padding: 0;\n  border-radius: 0;\n  color: inherit;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}",
  printCss: "@media print {\n  #write .doc-cover-project-report {\n    break-after: page;\n  }\n}",
  css: ":root {\n  --feasibility-navy: #17324d;\n  --feasibility-gold: #b09055;\n  --feasibility-ink: #20252a;\n  --feasibility-muted: #69737c;\n  --feasibility-border: #bbc5cd;\n  --feasibility-soft: #f2f5f7;\n}\n\n#write {\n  color: var(--feasibility-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 17px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-cover-project-report {\n  display: flex;\n  min-height: 220mm;\n  padding: 18mm 12mm;\n  border-top: 2mm solid var(--feasibility-navy);\n  border-bottom: 0.7mm solid var(--feasibility-gold);\n  break-after: page;\n  break-inside: avoid;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n#write .doc-cover-project-name {\n  margin: 0 0 22mm;\n  color: var(--feasibility-navy);\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write .doc-cover-title {\n  margin: 0 0 12mm;\n  color: #152c42;\n  font-size: 2.35em;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.35;\n}\n\n#write .doc-cover-version {\n  margin: 0 0 28mm;\n  color: var(--feasibility-gold);\n  font-size: 1.05em;\n  font-weight: 700;\n}\n\n#write .doc-cover-owner,\n#write .doc-cover-prepared-by,\n#write .doc-cover-date {\n  display: block;\n  min-width: 70%;\n  margin: 2mm 0;\n  color: #35434e;\n  font-size: 1em;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 0 0 1em;\n  padding: 0 0 0.45em;\n  border-bottom: 0.8mm solid var(--feasibility-navy);\n  color: var(--feasibility-navy);\n  font-size: 1.75em;\n}\n\n#write h2 {\n  margin: 1.6em 0 0.65em;\n  padding-bottom: 0;\n  border-bottom: none;\n  color: #234b6d;\n  font-size: 1.28em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  padding-left: 0.6em;\n  border-left: 0.22em solid var(--feasibility-gold);\n  color: var(--feasibility-navy);\n  font-size: 1.08em;\n}\n\n#write h4 {\n  font-size: 1em;\n}\n\n#write strong {\n  color: var(--feasibility-ink);\n  font-weight: 700;\n}\n\n#write h1 strong {\n  color: var(--feasibility-navy);\n}\n\n#write h2 strong {\n  color: #234b6d;\n}\n\n#write h3 strong,\n#write h4 strong {\n  color: inherit;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write .doc-cover p,\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.55em 0 0.85em;\n  padding-left: 1.65em;\n}\n\n#write ul {\n  list-style-type: disc;\n}\n\n#write ol {\n  list-style-type: decimal;\n}\n\n#write li {\n  margin: 0.28em 0;\n  text-align: left;\n}\n\n#write li::marker {\n  color: var(--feasibility-navy);\n  font-weight: 600;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--feasibility-gold);\n  border-radius: 0;\n  box-shadow: none;\n  color: var(--feasibility-ink);\n  background: #faf8f3;\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.86em;\n}\n\n#write th,\n#write td {\n  padding: 0.48em 0.65em;\n  border: 1px solid var(--feasibility-border);\n}\n\n#write thead,\n#write th {\n  color: #fff;\n  background: var(--feasibility-navy);\n}\n\n#write th strong {\n  color: #fff;\n}\n\n#write tbody tr:nth-child(even) {\n  background: var(--feasibility-soft);\n}\n\n#write tbody tr:hover {\n  background: rgba(23, 50, 77, 0.04);\n}\n\n#write code {\n  padding: 0.1em 0.35em;\n  border-radius: 3px;\n  color: var(--feasibility-ink);\n  background: #eef1f3;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #d0d7dc;\n  border-radius: 4px;\n  color: var(--feasibility-ink);\n  background: #f6f8f9;\n  font-size: 0.86em;\n  line-height: 1.6;\n}\n\n#write pre code,\n#write .md-fences code {\n  padding: 0;\n  border-radius: 0;\n  color: inherit;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n@media print {\n  #write .doc-cover-project-report {\n    break-after: page;\n  }\n}"
};

export const theme = formalFeasibilityTheme;
export default formalFeasibilityTheme;
