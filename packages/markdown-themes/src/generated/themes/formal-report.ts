/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `formal-report` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const formalReportTheme: BuiltinThemeModule = {
  id: "formal-report",
  manifest: {
  "manifestVersion": 1,
  "id": "formal-report",
  "name": "政企正式·工作报告",
  "version": "0.7.3",
  "description": "适用于工作总结、年度报告和专题汇报的稳重政务蓝灰主题。",
  "author": "morphdoc contributors",
  "license": "项目自有",
  "entry": "theme.css",
  "print": "print.css",
  "domPreset": "generic",
  "defaultFontSize": "18px",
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
  "compatibleProfiles": [],
  "pageDefaults": {
    "margins": {
      "top": "37mm",
      "right": "26mm",
      "bottom": "35mm",
      "left": "28mm"
    }
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolSong",
        "aliases": [
          "FangSong",
          "STFangsong",
          "Noto Serif CJK SC",
          "Source Han Serif SC",
          "SimSun"
        ],
        "source": "theme-shared:official-fonts/FandolSong-Regular.woff2",
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "FandolHei",
        "aliases": [
          "SimHei",
          "Noto Sans CJK SC",
          "Source Han Sans SC",
          "Microsoft YaHei"
        ],
        "source": "theme-shared:official-fonts/FandolHei-Regular.woff2",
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
  themeCss: ":root {\n  --report-navy: #183b5b;\n  --report-blue: #2f628c;\n  --report-ink: #20262d;\n  --report-muted: #66717b;\n  --report-border: #b9c6d0;\n  --report-soft: #eef4f8;\n}\n\n#write {\n  color: var(--report-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write > h1:first-child {\n  margin: 10mm 0 12mm;\n  padding: 0 0 5mm;\n  border-bottom: 1mm solid var(--report-navy);\n  color: var(--report-navy);\n  font-size: 2em;\n  line-height: 1.35;\n  text-align: center;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 1.8em 0 0.8em;\n  color: var(--report-navy);\n  font-size: 1.6em;\n}\n\n#write h2 {\n  margin: 1.55em 0 0.65em;\n  padding: 0.25em 0.65em;\n  border-left: 0.28em solid var(--report-blue);\n  color: var(--report-navy);\n  background: linear-gradient(90deg, var(--report-soft), transparent);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  color: #2d4f6b;\n  font-size: 1.08em;\n}\n\n#write h4 {\n  margin: 1.1em 0 0.45em;\n  font-size: 1em;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.55em 0 0.9em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.8em 1em;\n  border-left: 0.25em solid var(--report-blue);\n  color: #405566;\n  background: var(--report-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n  line-height: 1.55;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid var(--report-border);\n}\n\n#write th {\n  color: #fff;\n  background: var(--report-navy);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  text-align: center;\n}\n\n#write tbody tr:nth-child(even) {\n  background: #f7fafc;\n}\n\n#write a {\n  color: var(--report-blue);\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #eef1f4;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #d3dbe1;\n  border-radius: 4px;\n  background: #f6f8fa;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 2em;\n  padding-top: 0.8em;\n  border-top: 1px solid var(--report-border);\n  color: var(--report-muted);\n  font-size: 0.82em;\n}",
  printCss: "@media print {\n  #write > h1:first-child {\n    break-after: avoid;\n  }\n}",
  css: ":root {\n  --report-navy: #183b5b;\n  --report-blue: #2f628c;\n  --report-ink: #20262d;\n  --report-muted: #66717b;\n  --report-border: #b9c6d0;\n  --report-soft: #eef4f8;\n}\n\n#write {\n  color: var(--report-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write > h1:first-child {\n  margin: 10mm 0 12mm;\n  padding: 0 0 5mm;\n  border-bottom: 1mm solid var(--report-navy);\n  color: var(--report-navy);\n  font-size: 2em;\n  line-height: 1.35;\n  text-align: center;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4 {\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n}\n\n#write h1 {\n  margin: 1.8em 0 0.8em;\n  color: var(--report-navy);\n  font-size: 1.6em;\n}\n\n#write h2 {\n  margin: 1.55em 0 0.65em;\n  padding: 0.25em 0.65em;\n  border-left: 0.28em solid var(--report-blue);\n  color: var(--report-navy);\n  background: linear-gradient(90deg, var(--report-soft), transparent);\n  font-size: 1.25em;\n}\n\n#write h3 {\n  margin: 1.3em 0 0.5em;\n  color: #2d4f6b;\n  font-size: 1.08em;\n}\n\n#write h4 {\n  margin: 1.1em 0 0.45em;\n  font-size: 1em;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.55em 0 0.9em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.8em 1em;\n  border-left: 0.25em solid var(--report-blue);\n  color: #405566;\n  background: var(--report-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n  line-height: 1.55;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid var(--report-border);\n}\n\n#write th {\n  color: #fff;\n  background: var(--report-navy);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  text-align: center;\n}\n\n#write tbody tr:nth-child(even) {\n  background: #f7fafc;\n}\n\n#write a {\n  color: var(--report-blue);\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #eef1f4;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #d3dbe1;\n  border-radius: 4px;\n  background: #f6f8fa;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 2em;\n  padding-top: 0.8em;\n  border-top: 1px solid var(--report-border);\n  color: var(--report-muted);\n  font-size: 0.82em;\n}\n@media print {\n  #write > h1:first-child {\n    break-after: avoid;\n  }\n}"
};

export const theme = formalReportTheme;
export default formalReportTheme;
