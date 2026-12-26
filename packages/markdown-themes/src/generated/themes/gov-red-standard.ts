/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `gov-red-standard` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const govRedStandardTheme: BuiltinThemeModule = {
  id: "gov-red-standard",
  manifest: {
  "manifestVersion": 1,
  "id": "gov-red-standard",
  "name": "政企红头·标准文件",
  "version": "0.9.2",
  "description": "参照党政机关公文版式设计的标准红头文件主题，包含发文机关标志、发文字号、落款和黑色版记。",
  "author": "morphdoc contributors",
  "license": "项目自有",
  "entry": "theme.css",
  "print": "print.css",
  "domPreset": "generic",
  "defaultFontSize": "21.333px",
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
    "official"
  ],
  "pageDefaults": {
    "margins": {
      "top": "37mm",
      "right": "26mm",
      "bottom": "35mm",
      "left": "28mm"
    },
    "header": {
      "enabled": false,
      "height": "8mm",
      "showDivider": false,
      "fontSize": "4.94mm",
      "fontFamily": "\"FandolSong\", SimSun, serif",
      "color": "#000000",
      "left": {
        "enabled": false,
        "content": ""
      },
      "center": {
        "enabled": false,
        "content": ""
      },
      "right": {
        "enabled": false,
        "content": ""
      }
    },
    "footer": {
      "enabled": true,
      "height": "7mm",
      "showDivider": false,
      "fontSize": "4.94mm",
      "fontFamily": "\"FandolSong\", SimSun, serif",
      "color": "#000000",
      "alignment": "outer",
      "format": "official-page",
      "startFrom": 1,
      "showOnFirstPage": true
    }
  },
  "docxFonts": {
    "faces": [
      {
        "family": "FandolSong",
        "aliases": [
          "MorphDoc Fandol Song",
          "STZhongsong",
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
          "SimSun"
        ],
        "source": "theme-shared:official-fonts/FandolSong-Bold.woff2",
        "weight": 700,
        "license": "GPL-3.0-or-later WITH Font-exception-2.0"
      },
      {
        "family": "FandolHei",
        "aliases": [
          "MorphDoc Fandol Hei",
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
    "preset": "official"
  },
  "bundled": true
} as BuiltinThemeModule["manifest"],
  baseCss: "",
  themeCss: ":root {\n  --official-red: #d40000;\n  --official-ink: #111;\n  --official-muted: #555;\n  --official-rule: #222;\n}\n\n#write {\n  color: var(--official-ink);\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 21.333px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n  text-align: justify;\n  text-justify: inter-ideograph;\n}\n\n#write .doc-masthead-official {\n  position: relative;\n  margin: 0 0 18mm;\n  padding: 0 0 4mm;\n  border-bottom: 1mm solid var(--official-red);\n  break-inside: avoid;\n  color: var(--official-red);\n}\n\n#write .doc-classification {\n  display: flex;\n  min-height: 1.75em;\n  justify-content: space-between;\n  color: var(--official-ink);\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 0.75em;\n  font-weight: 400;\n}\n\n#write .doc-issuer {\n  margin: 9mm 0 8mm;\n  color: var(--official-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 2em;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.25;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  min-height: 1.75em;\n  align-items: end;\n  justify-content: space-between;\n  color: var(--official-ink);\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write .doc-signatory > span {\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-signatory {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-title {\n  margin: 0 0 12mm;\n  color: var(--official-ink);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.375em;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1.45;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1em 0 0.35em;\n  color: var(--official-ink);\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 1em;\n  font-weight: 400;\n  line-height: 1.75;\n  text-align: left;\n  text-align-last: left;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n  font-weight: 400;\n}\n\n#write p {\n  margin: 0;\n  text-indent: 2em;\n  text-align-last: left;\n}\n\n#write .doc-issuer,\n#write .doc-title,\n#write .doc-signature p {\n  text-align-last: auto;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.35em 0 0.7em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.45em 0.8em;\n  border-left: 0.8mm solid var(--official-red);\n  background: #fff8f6;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n  text-underline-offset: 0.14em;\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.35em 0.55em;\n  border: 0.25mm solid #222;\n}\n\n#write th {\n  background: #f5f5f5;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 400;\n  text-align: center;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.72em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #aaa;\n  background: #f7f7f7;\n  line-height: 1.55;\n  text-align: left;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 52%;\n  margin: 8mm 0 10mm auto;\n  break-inside: avoid;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  margin: 0;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 10mm;\n  border-top: 0.7mm solid var(--official-rule);\n  border-bottom: 0.35mm solid var(--official-rule);\n  break-inside: avoid;\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n  font-size: 0.875em;\n  line-height: 1.7;\n}\n\n#write .doc-copy-to {\n  padding: 1mm 2em;\n  border-bottom: 0.25mm solid #777;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  padding: 1mm 2em;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  font-size: 0.75em;\n}",
  printCss: "@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n\n  #write .doc-edition {\n    break-before: auto;\n  }\n}",
  css: ":root {\n  --official-red: #d40000;\n  --official-ink: #111;\n  --official-muted: #555;\n  --official-rule: #222;\n}\n\n#write {\n  color: var(--official-ink);\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 21.333px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n  text-align: justify;\n  text-justify: inter-ideograph;\n}\n\n#write .doc-masthead-official {\n  position: relative;\n  margin: 0 0 18mm;\n  padding: 0 0 4mm;\n  border-bottom: 1mm solid var(--official-red);\n  break-inside: avoid;\n  color: var(--official-red);\n}\n\n#write .doc-classification {\n  display: flex;\n  min-height: 1.75em;\n  justify-content: space-between;\n  color: var(--official-ink);\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 0.75em;\n  font-weight: 400;\n}\n\n#write .doc-issuer {\n  margin: 9mm 0 8mm;\n  color: var(--official-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 2em;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  line-height: 1.25;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  min-height: 1.75em;\n  align-items: end;\n  justify-content: space-between;\n  color: var(--official-ink);\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write .doc-signatory > span {\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-signatory {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-title {\n  margin: 0 0 12mm;\n  color: var(--official-ink);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.375em;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  line-height: 1.45;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1em 0 0.35em;\n  color: var(--official-ink);\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 1em;\n  font-weight: 400;\n  line-height: 1.75;\n  text-align: left;\n  text-align-last: left;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"FandolSong\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n  font-weight: 400;\n}\n\n#write p {\n  margin: 0;\n  text-indent: 2em;\n  text-align-last: left;\n}\n\n#write .doc-issuer,\n#write .doc-title,\n#write .doc-signature p {\n  text-align-last: auto;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.35em 0 0.7em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.45em 0.8em;\n  border-left: 0.8mm solid var(--official-red);\n  background: #fff8f6;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n  text-underline-offset: 0.14em;\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"FandolSong\", \"SimSun\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.35em 0.55em;\n  border: 0.25mm solid #222;\n}\n\n#write th {\n  background: #f5f5f5;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 400;\n  text-align: center;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.72em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #aaa;\n  background: #f7f7f7;\n  line-height: 1.55;\n  text-align: left;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 52%;\n  margin: 8mm 0 10mm auto;\n  break-inside: avoid;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  margin: 0;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 10mm;\n  border-top: 0.7mm solid var(--official-rule);\n  border-bottom: 0.35mm solid var(--official-rule);\n  break-inside: avoid;\n  font-family:\n    \"FandolSong\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n  font-size: 0.875em;\n  line-height: 1.7;\n}\n\n#write .doc-copy-to {\n  padding: 1mm 2em;\n  border-bottom: 0.25mm solid #777;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  padding: 1mm 2em;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  font-size: 0.75em;\n}\n@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n\n  #write .doc-edition {\n    break-before: auto;\n  }\n}"
};

export const theme = govRedStandardTheme;
export default govRedStandardTheme;
