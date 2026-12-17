/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 `gov-red-letter` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const govRedLetterTheme: BuiltinThemeModule = {
  id: "gov-red-letter",
  manifest: {
  "manifestVersion": 1,
  "id": "gov-red-letter",
  "name": "政企红头·标准信函",
  "version": "0.7.3",
  "description": "参照公文信函格式设计，提供版头下方与末页底部的标准化红色双线。",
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
      "fontFamily": "\"MorphDoc Fandol Song\", SimSun, serif",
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
      "fontFamily": "\"MorphDoc Fandol Song\", SimSun, serif",
      "color": "#000000",
      "alignment": "outer",
      "format": "official-page",
      "startFrom": 1,
      "showOnFirstPage": false
    }
  },
  "docxStyle": {
    "preset": "official"
  },
  "docxFonts": {
    "faces": [
      {
        "family": "MorphDoc Fandol Song",
        "aliases": [
          "FandolSong",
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
        "family": "MorphDoc Fandol Song",
        "aliases": [
          "FandolSong",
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
          "MorphDoc Fandol Hei",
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
  themeCss: "@font-face {\n  font-family: \"MorphDoc Fandol Song\";\n  font-style: normal;\n  font-weight: 400;\n  font-display: block;\n  src: url(\"theme-shared:official-fonts/FandolSong-Regular.woff2\") format(\"woff2\");\n}\n\n@font-face {\n  font-family: \"MorphDoc Fandol Song\";\n  font-style: normal;\n  font-weight: 700;\n  font-display: block;\n  src: url(\"theme-shared:official-fonts/FandolSong-Bold.woff2\") format(\"woff2\");\n}\n\n:root {\n  --letter-red: #d40000;\n  --letter-ink: #111;\n}\n\n#write {\n  color: var(--letter-ink);\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 21.333px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n  text-align: justify;\n  text-justify: inter-ideograph;\n}\n\n#write .doc-masthead-official {\n  position: relative;\n  margin: 0 0 16mm;\n  padding: 0 0 5mm;\n  break-inside: avoid;\n}\n\n#write .doc-masthead-official::after {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  height: 1.2mm;\n  background:\n    linear-gradient(\n      to bottom,\n      var(--letter-red) 0 0.65mm,\n      transparent 0.65mm 0.95mm,\n      var(--letter-red) 0.95mm 1.2mm\n    );\n  content: \"\";\n}\n\n#write .doc-classification {\n  display: flex;\n  min-height: 1.75em;\n  justify-content: space-between;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 0.75em;\n  font-weight: 400;\n}\n\n#write .doc-issuer {\n  margin: 4mm 0 7mm;\n  color: var(--letter-red);\n  font-family:\n    \"MorphDoc Fandol Song\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.65em;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  line-height: 1.3;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write .doc-title {\n  margin: 0 0 10mm;\n  font-family:\n    \"MorphDoc Fandol Song\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.375em;\n  font-weight: 700;\n  line-height: 1.45;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1em 0 0.35em;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 1em;\n  font-weight: 400;\n  line-height: 1.75;\n  text-align: left;\n  text-align-last: left;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"MorphDoc Fandol Song\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n  font-weight: 400;\n}\n\n#write .doc-signatory {\n  font-family:\n    \"MorphDoc Fandol Song\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-signatory > span {\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write p {\n  margin: 0;\n  text-indent: 2em;\n  text-align-last: left;\n}\n\n#write .doc-issuer,\n#write .doc-title,\n#write .doc-signature p {\n  text-align-last: auto;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.35em 0 0.7em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.45em 0.8em;\n  border-left: 0.8mm solid var(--letter-red);\n  background: #fff8f6;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"MorphDoc Fandol Song\", \"SimSun\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.35em 0.55em;\n  border: 0.25mm solid #222;\n}\n\n#write th {\n  background: #f5f5f5;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 400;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.72em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #aaa;\n  background: #f7f7f7;\n  line-height: 1.55;\n  text-align: left;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 52%;\n  margin: 8mm 0 10mm auto;\n  break-inside: avoid;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  margin: 0;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 8mm;\n  break-inside: avoid;\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n  font-size: 0.875em;\n  line-height: 1.7;\n}\n\n#write .doc-copy-to {\n  padding: 1mm 0;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  padding: 1mm 0;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  font-size: 0.75em;\n}",
  printCss: "@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n\n  .pagedjs_pages > .pagedjs_page:last-child .pagedjs_pagebox {\n    position: relative;\n  }\n\n  .pagedjs_pages > .pagedjs_page:last-child .pagedjs_pagebox::after {\n    position: absolute;\n    right: max(20mm, calc((100% - 170mm) / 2));\n    bottom: 20mm;\n    left: max(20mm, calc((100% - 170mm) / 2));\n    z-index: 3;\n    height: 1.2mm;\n    background:\n      linear-gradient(\n        to bottom,\n        var(--letter-red) 0 0.25mm,\n        transparent 0.25mm 0.55mm,\n        var(--letter-red) 0.55mm 1.2mm\n      );\n    content: \"\";\n    pointer-events: none;\n  }\n\n  #write[data-document-profile=\"official\"]::after {\n    display: block;\n    width: min(170mm, 100%);\n    height: 1.2mm;\n    margin: 12mm auto 0;\n    background:\n      linear-gradient(\n        to bottom,\n        var(--letter-red) 0 0.25mm,\n        transparent 0.25mm 0.55mm,\n        var(--letter-red) 0.55mm 1.2mm\n      );\n    content: \"\";\n  }\n\n  .pagedjs_page #write[data-document-profile=\"official\"]::after {\n    content: none;\n  }\n}",
  css: "@font-face {\n  font-family: \"MorphDoc Fandol Song\";\n  font-style: normal;\n  font-weight: 400;\n  font-display: block;\n  src: url(\"theme-shared:official-fonts/FandolSong-Regular.woff2\") format(\"woff2\");\n}\n\n@font-face {\n  font-family: \"MorphDoc Fandol Song\";\n  font-style: normal;\n  font-weight: 700;\n  font-display: block;\n  src: url(\"theme-shared:official-fonts/FandolSong-Bold.woff2\") format(\"woff2\");\n}\n\n:root {\n  --letter-red: #d40000;\n  --letter-ink: #111;\n}\n\n#write {\n  color: var(--letter-ink);\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", \"SimSun\", serif;\n  font-size: 21.333px;\n  line-height: 1.75;\n  overflow-wrap: break-word;\n  text-align: justify;\n  text-justify: inter-ideograph;\n}\n\n#write .doc-masthead-official {\n  position: relative;\n  margin: 0 0 16mm;\n  padding: 0 0 5mm;\n  break-inside: avoid;\n}\n\n#write .doc-masthead-official::after {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  height: 1.2mm;\n  background:\n    linear-gradient(\n      to bottom,\n      var(--letter-red) 0 0.65mm,\n      transparent 0.65mm 0.95mm,\n      var(--letter-red) 0.95mm 1.2mm\n    );\n  content: \"\";\n}\n\n#write .doc-classification {\n  display: flex;\n  min-height: 1.75em;\n  justify-content: space-between;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 0.75em;\n  font-weight: 400;\n}\n\n#write .doc-issuer {\n  margin: 4mm 0 7mm;\n  color: var(--letter-red);\n  font-family:\n    \"MorphDoc Fandol Song\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.65em;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  line-height: 1.3;\n  text-align: center;\n  text-indent: 0;\n}\n\n#write .doc-issue-row {\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write .doc-title {\n  margin: 0 0 10mm;\n  font-family:\n    \"MorphDoc Fandol Song\", \"STZhongsong\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 1.375em;\n  font-weight: 700;\n  line-height: 1.45;\n  text-align: center;\n}\n\n#write h1:not(.doc-title),\n#write h2,\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  margin: 1em 0 0.35em;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-size: 1em;\n  font-weight: 400;\n  line-height: 1.75;\n  text-align: left;\n  text-align-last: left;\n}\n\n#write h3,\n#write h4,\n#write h5,\n#write h6 {\n  font-family:\n    \"MorphDoc Fandol Song\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n  font-weight: 400;\n}\n\n#write .doc-signatory {\n  font-family:\n    \"MorphDoc Fandol Song\", \"KaiTi\", \"STKaiti\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write .doc-signatory > span {\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n}\n\n#write p {\n  margin: 0;\n  text-indent: 2em;\n  text-align-last: left;\n}\n\n#write .doc-issuer,\n#write .doc-title,\n#write .doc-signature p {\n  text-align-last: auto;\n}\n\n#write li > p,\n#write blockquote p,\n#write td p,\n#write th p,\n#write .doc-signature p,\n#write .doc-edition p {\n  text-indent: 0;\n}\n\n#write ul,\n#write ol {\n  margin: 0.35em 0 0.7em;\n  padding-left: 2em;\n}\n\n#write blockquote {\n  margin: 0.8em 0;\n  padding: 0.45em 0.8em;\n  border-left: 0.8mm solid var(--letter-red);\n  background: #fff8f6;\n}\n\n#write a {\n  color: inherit;\n  text-decoration: underline;\n}\n\n#write table {\n  width: 100%;\n  margin: 0.8em 0;\n  border-collapse: collapse;\n  font-family:\n    \"MorphDoc Fandol Song\", \"SimSun\", \"Noto Serif CJK SC\",\n    \"Source Han Serif SC\", serif;\n  font-size: 0.75em;\n  line-height: 1.5;\n}\n\n#write th,\n#write td {\n  padding: 0.35em 0.55em;\n  border: 0.25mm solid #222;\n}\n\n#write th {\n  background: #f5f5f5;\n  font-family:\n    \"FandolHei\", \"SimHei\", \"Noto Sans CJK SC\",\n    \"Microsoft YaHei\", sans-serif;\n  font-weight: 400;\n}\n\n#write code {\n  font-family: \"Cascadia Mono\", Consolas, monospace;\n  font-size: 0.72em;\n}\n\n#write pre,\n#write .md-fences {\n  margin: 0.8em 0;\n  padding: 0.75em 0.9em;\n  overflow: auto;\n  border: 0.25mm solid #aaa;\n  background: #f7f7f7;\n  line-height: 1.55;\n  text-align: left;\n}\n\n#write pre code {\n  padding: 0;\n  background: transparent;\n}\n\n#write .doc-signature {\n  width: 52%;\n  margin: 8mm 0 10mm auto;\n  break-inside: avoid;\n  text-align: center;\n}\n\n#write .doc-signature-issuer,\n#write .doc-signature-date {\n  display: block;\n  margin: 0;\n  text-indent: 0;\n}\n\n#write .doc-edition {\n  margin-top: 8mm;\n  break-inside: avoid;\n  font-family:\n    \"MorphDoc Fandol Song\", \"FangSong\", \"STFangsong\",\n    \"Noto Serif CJK SC\", serif;\n  font-size: 0.875em;\n  line-height: 1.7;\n}\n\n#write .doc-copy-to {\n  padding: 1mm 0;\n}\n\n#write .doc-printing-row {\n  display: flex;\n  padding: 1mm 0;\n  justify-content: space-between;\n}\n\n#write img,\n#write svg {\n  max-width: 100%;\n  height: auto;\n}\n\n#write .footnotes {\n  margin-top: 1.5em;\n  padding-top: 0.6em;\n  border-top: 0.25mm solid #777;\n  font-size: 0.75em;\n}\n@media print {\n  #write .doc-masthead,\n  #write .doc-title,\n  #write .doc-signature,\n  #write .doc-edition {\n    break-inside: avoid;\n  }\n\n  .pagedjs_pages > .pagedjs_page:last-child .pagedjs_pagebox {\n    position: relative;\n  }\n\n  .pagedjs_pages > .pagedjs_page:last-child .pagedjs_pagebox::after {\n    position: absolute;\n    right: max(20mm, calc((100% - 170mm) / 2));\n    bottom: 20mm;\n    left: max(20mm, calc((100% - 170mm) / 2));\n    z-index: 3;\n    height: 1.2mm;\n    background:\n      linear-gradient(\n        to bottom,\n        var(--letter-red) 0 0.25mm,\n        transparent 0.25mm 0.55mm,\n        var(--letter-red) 0.55mm 1.2mm\n      );\n    content: \"\";\n    pointer-events: none;\n  }\n\n  #write[data-document-profile=\"official\"]::after {\n    display: block;\n    width: min(170mm, 100%);\n    height: 1.2mm;\n    margin: 12mm auto 0;\n    background:\n      linear-gradient(\n        to bottom,\n        var(--letter-red) 0 0.25mm,\n        transparent 0.25mm 0.55mm,\n        var(--letter-red) 0.55mm 1.2mm\n      );\n    content: \"\";\n  }\n\n  .pagedjs_page #write[data-document-profile=\"official\"]::after {\n    content: none;\n  }\n}"
};

export const theme = govRedLetterTheme;
export default govRedLetterTheme;
