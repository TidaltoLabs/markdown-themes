/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `enterprise-red-simple` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const enterpriseRedSimpleTheme: BuiltinThemeModule = {
  id: "enterprise-red-simple",
  manifest: {
  "manifestVersion": 1,
  "id": "enterprise-red-simple",
  "name": "政企红头·企业简版",
  "version": "0.9.0",
  "description": "适合企业通知、制度和内部发文的简洁红头主题，保留识别度并降低机关公文的复杂度。",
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
    "official"
  ],
  "pageDefaults": {
    "margins": {
      "top": "25mm",
      "right": "25mm",
      "bottom": "25mm",
      "left": "28mm"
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
  themeCss: ":root {\n  --enterprise-red: #c71920;\n  --enterprise-ink: #242424;\n  --enterprise-muted: #666;\n  --enterprise-soft: #fff7f6;\n}\n\n#write {\n  color: var(--enterprise-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-masthead-official {\n  margin: 0 0 12mm;\n  padding-bottom: 3mm;\n  border-bottom: 0.8mm solid var(--enterprise-red);\n  break-inside: avoid;\n}\n\n#write .doc-classification {\n  display: flex;\n  justify-content: space-between;\n  color: var(--enterprise-muted);\n  font-size: 0.78em;\n}\n\n#write .doc-issuer {\n  margin: 6mm 0;\n  color: var(--enterprise-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 2em;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  line-height: 1.3;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  justify-content: space-between;\n  color: #444;\n  font-size: 0.78em;\n}\n\n#write .doc-title {\n  margin: 0 0 8mm;\n  color: #171717;\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4 {\n  margin: 1.4em 0 0.55em;\n  color: var(--enterprise-red);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  line-height: 1.45;\n}\n\n#write h1:not(.doc-title) {\n  font-size: 1.55em;\n}\n\n#write h2 {\n  padding-left: 0.65em;\n  border-left: 0.22em solid var(--enterprise-red);\n  font-size: 1.25em;\n}\n\n#write h3,\n#write h4 {\n  color: #333;\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write a {\n  color: #a4141a;\n  text-underline-offset: 0.14em;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--enterprise-red);\n  background: var(--enterprise-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid #c8c8c8;\n}\n\n#write th {\n  color: #7d1116;\n  background: #fbe9e8;\n  font-weight: 700;\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #f5f5f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  background: #f7f7f7;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 48%;\n  margin: 8mm 0 8mm auto;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 8mm;\n  padding: 2mm 0;\n  border-top: 1px solid var(--enterprise-red);\n  border-bottom: 1px solid var(--enterprise-red);\n  color: var(--enterprise-muted);\n  font-size: 0.78em;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}",
  printCss: "@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n}",
  css: ":root {\n  --enterprise-red: #c71920;\n  --enterprise-ink: #242424;\n  --enterprise-muted: #666;\n  --enterprise-soft: #fff7f6;\n}\n\n#write {\n  color: var(--enterprise-ink);\n  font-family:\n    \"FandolSong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\",\n    \"Microsoft YaHei\", \"SimSun\", serif;\n  font-size: 18px;\n  line-height: 1.8;\n  overflow-wrap: break-word;\n}\n\n#write .doc-masthead-official {\n  margin: 0 0 12mm;\n  padding-bottom: 3mm;\n  border-bottom: 0.8mm solid var(--enterprise-red);\n  break-inside: avoid;\n}\n\n#write .doc-classification {\n  display: flex;\n  justify-content: space-between;\n  color: var(--enterprise-muted);\n  font-size: 0.78em;\n}\n\n#write .doc-issuer {\n  margin: 6mm 0;\n  color: var(--enterprise-red);\n  font-family:\n    \"FandolSong\", \"STZhongsong\", \"Noto Serif CJK SC\", \"Source Han Serif SC\", serif;\n  font-size: 2em;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  line-height: 1.3;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  justify-content: space-between;\n  color: #444;\n  font-size: 0.78em;\n}\n\n#write .doc-title {\n  margin: 0 0 8mm;\n  color: #171717;\n  font-size: 1.65em;\n  font-weight: 700;\n  line-height: 1.4;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4 {\n  margin: 1.4em 0 0.55em;\n  color: var(--enterprise-red);\n  font-family:\n    \"FandolHei\", \"Noto Sans CJK SC\", \"Source Han Sans SC\", \"Microsoft YaHei\", sans-serif;\n  font-weight: 700;\n  line-height: 1.45;\n}\n\n#write h1:not(.doc-title) {\n  font-size: 1.55em;\n}\n\n#write h2 {\n  padding-left: 0.65em;\n  border-left: 0.22em solid var(--enterprise-red);\n  font-size: 1.25em;\n}\n\n#write h3,\n#write h4 {\n  color: #333;\n  font-size: 1.08em;\n}\n\n#write p {\n  margin: 0 0 0.8em;\n  text-align: justify;\n  text-indent: 2em;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write a {\n  color: #a4141a;\n  text-underline-offset: 0.14em;\n}\n\n#write blockquote {\n  margin: 1em 0;\n  padding: 0.75em 1em;\n  border-left: 0.25em solid var(--enterprise-red);\n  background: var(--enterprise-soft);\n}\n\n#write table {\n  width: 100%;\n  margin: 1em 0;\n  border-collapse: collapse;\n  font-size: 0.88em;\n}\n\n#write th,\n#write td {\n  padding: 0.5em 0.7em;\n  border: 1px solid #c8c8c8;\n}\n\n#write th {\n  color: #7d1116;\n  background: #fbe9e8;\n  font-weight: 700;\n}\n\n#write code {\n  padding: 0.1em 0.3em;\n  border-radius: 3px;\n  background: #f5f5f5;\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.82em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 1em 0;\n  padding: 0.9em 1em;\n  overflow: auto;\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  background: #f7f7f7;\n  line-height: 1.6;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 48%;\n  margin: 8mm 0 8mm auto;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 8mm;\n  padding: 2mm 0;\n  border-top: 1px solid var(--enterprise-red);\n  border-bottom: 1px solid var(--enterprise-red);\n  color: var(--enterprise-muted);\n  font-size: 0.78em;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n}"
};

export const theme = enterpriseRedSimpleTheme;
export default enterpriseRedSimpleTheme;
