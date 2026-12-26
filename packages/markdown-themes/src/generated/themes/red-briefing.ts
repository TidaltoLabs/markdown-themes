/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `red-briefing` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const redBriefingTheme: BuiltinThemeModule = {
  id: "red-briefing",
  manifest: {
  "manifestVersion": 1,
  "id": "red-briefing",
  "name": "政企红头·纪要简报",
  "version": "0.9.2",
  "description": "面向工作简报、会议纪要和内部信息专报的红色报头主题，强调期号、编发单位和签发信息。",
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
  "category": "red-letter",
  "compatibleProfiles": [
    "briefing"
  ],
  "pageDefaults": {
    "margins": {
      "top": "25mm",
      "right": "25mm",
      "bottom": "25mm",
      "left": "25mm"
    }
  },
  "docxStyle": {
    "preset": "official"
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolSong",
        "aliases": [
          "MorphDoc Fandol Song",
          "STZhongsong",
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
          "MorphDoc Fandol Song",
          "STZhongsong",
          "Noto Serif CJK SC",
          "Source Han Serif SC",
          "SimSun"
        ],
        "source": "theme-shared:official-fonts/FandolSong-Bold.woff2",
        "weight": 700,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "MorphDoc Sans SC",
        "aliases": [
          "FandolHei",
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
  themeCss: ":root {\n  --briefing-red: #c40009;\n  --briefing-ink: #1f1f1f;\n  --briefing-muted: #666;\n  --briefing-soft: #fff6f4;\n}\n\n#write {\n  color: var(--briefing-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-masthead-briefing {\n  margin: 0 0 11mm;\n  break-inside: avoid;\n}\n\n#write .doc-briefing-masthead {\n  margin: 0;\n  padding: 3mm 0 4mm;\n  border-top: 1mm solid var(--briefing-red);\n  border-bottom: 1mm solid var(--briefing-red);\n  color: var(--briefing-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 2.35em;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  line-height: 1.35;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-briefing-meta {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.5mm 8mm;\n  padding: 3mm 1mm 2mm;\n  border-bottom: 0.35mm solid var(--briefing-red);\n  color: #444;\n  font-size: 0.78em;\n  line-height: 1.5;\n}\n\n#write .doc-briefing-publisher,\n#write .doc-briefing-date {\n  text-align: right;\n}\n\n#write .doc-title {\n  margin: 0 0 8mm;\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4 {\n  margin: 1.35em 0 0.5em;\n  font-family:\n    \"MorphDoc Sans SC\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write h1:not(.doc-title) {\n  color: var(--briefing-red);\n  font-size: 1.5em;\n}\n\n#write h2 {\n  padding-bottom: 0.25em;\n  border-bottom: 0.35mm solid #d8a2a2;\n  color: #8f1015;\n  font-size: 1.22em;\n}\n\n#write h3,\n#write h4 {\n  font-size: 1.05em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write .doc-briefing-contact {\n  margin-top: 10mm;\n  padding: 2mm 0;\n  border-top: 0.6mm solid var(--briefing-red);\n  border-bottom: 0.25mm solid var(--briefing-red);\n  color: var(--briefing-muted);\n  font-size: 0.78em;\n  line-height: 1.6;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--briefing-red);\n  background: var(--briefing-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid #c7c7c7;\n}\n\n#write th {\n  color: #7d1116;\n  background: #fbe9e8;\n}\n\n#write a {\n  color: #9e1117;\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #f5f5f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #ddd;\n  background: #f7f7f7;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}",
  printCss: "@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-briefing-contact {\n    break-inside: avoid;\n  }\n}",
  css: ":root {\n  --briefing-red: #c40009;\n  --briefing-ink: #1f1f1f;\n  --briefing-muted: #666;\n  --briefing-soft: #fff6f4;\n}\n\n#write {\n  color: var(--briefing-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-masthead-briefing {\n  margin: 0 0 11mm;\n  break-inside: avoid;\n}\n\n#write .doc-briefing-masthead {\n  margin: 0;\n  padding: 3mm 0 4mm;\n  border-top: 1mm solid var(--briefing-red);\n  border-bottom: 1mm solid var(--briefing-red);\n  color: var(--briefing-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 2.35em;\n  font-weight: 700;\n  letter-spacing: 0.18em;\n  line-height: 1.35;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-briefing-meta {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.5mm 8mm;\n  padding: 3mm 1mm 2mm;\n  border-bottom: 0.35mm solid var(--briefing-red);\n  color: #444;\n  font-size: 0.78em;\n  line-height: 1.5;\n}\n\n#write .doc-briefing-publisher,\n#write .doc-briefing-date {\n  text-align: right;\n}\n\n#write .doc-title {\n  margin: 0 0 8mm;\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4 {\n  margin: 1.35em 0 0.5em;\n  font-family:\n    \"MorphDoc Sans SC\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  line-height: 1.5;\n}\n\n#write h1:not(.doc-title) {\n  color: var(--briefing-red);\n  font-size: 1.5em;\n}\n\n#write h2 {\n  padding-bottom: 0.25em;\n  border-bottom: 0.35mm solid #d8a2a2;\n  color: #8f1015;\n  font-size: 1.22em;\n}\n\n#write h3,\n#write h4 {\n  font-size: 1.05em;\n}\n\n#write p {\n  margin: 0 0 0.75em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p {\n  text-indent: 0;\n}\n\n#write .doc-briefing-contact {\n  margin-top: 10mm;\n  padding: 2mm 0;\n  border-top: 0.6mm solid var(--briefing-red);\n  border-bottom: 0.25mm solid var(--briefing-red);\n  color: var(--briefing-muted);\n  font-size: 0.78em;\n  line-height: 1.6;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--briefing-red);\n  background: var(--briefing-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid #c7c7c7;\n}\n\n#write th {\n  color: #7d1116;\n  background: #fbe9e8;\n}\n\n#write a {\n  color: #9e1117;\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #f5f5f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #ddd;\n  background: #f7f7f7;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-briefing-contact {\n    break-inside: avoid;\n  }\n}"
};

export const theme = redBriefingTheme;
export default redBriefingTheme;
