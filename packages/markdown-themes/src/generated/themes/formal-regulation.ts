/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `formal-regulation` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const formalRegulationTheme: BuiltinThemeModule = {
  id: "formal-regulation",
  manifest: {
  "manifestVersion": 1,
  "id": "formal-regulation",
  "name": "政企正式·规章制度",
  "version": "0.9.2",
  "description": "适用于管理办法、制度规范和政策文本的严谨黑白排版主题。",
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
  "docxStyle": {
    "preset": "formal"
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolSong",
        "aliases": [
          "STZhongsong",
          "FangSong",
          "STFangsong",
          "KaiTi",
          "STKaiti",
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
          "STZhongsong",
          "FangSong",
          "STFangsong",
          "KaiTi",
          "STKaiti",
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
  themeCss: ":root {\n  --regulation-ink: #111;\n  --regulation-muted: #555;\n  --regulation-border: #555;\n  --regulation-soft: #f3f3f3;\n}\n\n#write {\n  color: var(--regulation-ink);\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write > h1:first-child {\n  margin: 8mm 0 12mm;\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 1.8em;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1.2em 0 0.35em;\n  color: #111;\n  font-size: 1em;\n  font-weight: 700;\n  line-height: 1.8;\n}\n\n#write h1 {\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", serif;\n}\n\n#write h2 {\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\", \"Noto Serif CJK SC\", serif;\n}\n\n#write p {\n  margin: 0;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.3em 0 0.65em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.55em 0.85em;\n  border: 1px solid #999;\n  background: var(--regulation-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\", serif;\n  font-size: 0.84em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.38em 0.55em;\n  border: 0.3mm solid var(--regulation-border);\n}\n\n#write th {\n  background: #e9e9e9;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  text-align: center;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.78em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #999;\n  background: #f5f5f5;\n  line-height: 1.55;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  color: var(--regulation-muted);\n  font-size: 0.8em;\n}",
  printCss: "@media print {\n  #write table,\n  #write blockquote {\n    break-inside: avoid;\n  }\n}",
  css: ":root {\n  --regulation-ink: #111;\n  --regulation-muted: #555;\n  --regulation-border: #555;\n  --regulation-soft: #f3f3f3;\n}\n\n#write {\n  color: var(--regulation-ink);\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write > h1:first-child {\n  margin: 8mm 0 12mm;\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 1.8em;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1,\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1.2em 0 0.35em;\n  color: #111;\n  font-size: 1em;\n  font-weight: 700;\n  line-height: 1.8;\n}\n\n#write h1 {\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", serif;\n}\n\n#write h2 {\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\", \"Noto Serif CJK SC\", serif;\n}\n\n#write p {\n  margin: 0;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.3em 0 0.65em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.55em 0.85em;\n  border: 1px solid #999;\n  background: var(--regulation-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\", serif;\n  font-size: 0.84em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.38em 0.55em;\n  border: 0.3mm solid var(--regulation-border);\n}\n\n#write th {\n  background: #e9e9e9;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  text-align: center;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.78em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #999;\n  background: #f5f5f5;\n  line-height: 1.55;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  color: var(--regulation-muted);\n  font-size: 0.8em;\n}\n@media print {\n  #write table,\n  #write blockquote {\n    break-inside: avoid;\n  }\n}"
};

export const theme = formalRegulationTheme;
export default formalRegulationTheme;
