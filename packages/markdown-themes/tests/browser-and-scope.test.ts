import { describe, expect, it } from "vitest";
import { BUILTIN_THEME_IDS, resolveBrowserFontUrls, scopeCssToDataTheme, TAILWIND_PREFLIGHT_SAFE_CSS } from "../src/index.js";
import {
  mountStaticStyle,
  mountTheme,
  mountThemeStyle,
  type ThemeStyleDocumentLike,
  type ThemeStyleElementLike
} from "../src/browser.js";
import { BUILTIN_THEMES, getBuiltinTheme } from "../src/generated/themes/index.js";
import slateTheme from "../src/generated/themes/slate.js";
import formalFeasibilityTheme from "../src/generated/themes/formal-feasibility.js";
import govRedLetterTheme from "../src/generated/themes/gov-red-letter.js";
import typoraGithubTheme from "../src/generated/themes/typora-github.js";
import typoraLikeTheme from "../src/generated/themes/typora-like.js";

function createFakeDocument(withInsertBefore = true): {
  doc: ThemeStyleDocumentLike;
  nodes: ThemeStyleElementLike[];
  writes: number;
} {
  const nodes: ThemeStyleElementLike[] = [];
  const state = { writes: 0 };
  function makeNode(): ThemeStyleElementLike {
    const attrs = new Map<string, string>();
    let content: string | null = null;
    return {
      get textContent() {
        return content;
      },
      set textContent(val: string | null) {
        state.writes += 1;
        content = val;
      },
      setAttribute(name: string, value: string) {
        attrs.set(name, value);
      },
      getAttribute(name: string) {
        return attrs.get(name) ?? null;
      },
      remove() {
        const idx = nodes.indexOf(this);
        if (idx >= 0) nodes.splice(idx, 1);
      }
    };
  }
  const head: ThemeStyleDocumentLike["head"] = {
    get firstChild() {
      return nodes[0] ?? null;
    },
    appendChild(node) {
      nodes.push(node);
      return node;
    },
    ...(withInsertBefore
      ? {
          insertBefore(node: ThemeStyleElementLike, child: ThemeStyleElementLike | null) {
            if (!child) {
              nodes.push(node);
            } else {
              const idx = nodes.indexOf(child);
              if (idx >= 0) nodes.splice(idx, 0, node);
              else nodes.push(node);
            }
            return node;
          }
        }
      : {})
  };
  const doc: ThemeStyleDocumentLike = {
    head,
    createElement() {
      return makeNode();
    },
    querySelectorAll(selector: string) {
      if (selector.includes("data-markdown-theme-preflight")) {
        return nodes.filter((n) => n.getAttribute("data-markdown-theme-preflight") === "true");
      }
      const attrMatch = /^style\[([^=\]]+)="([^"]*)"\]$/u.exec(selector.trim());
      if (attrMatch) {
        const [, attr, val] = attrMatch;
        return nodes.filter((n) => n.getAttribute(attr!) === val);
      }
      const m = /data-markdown-theme-group="([^"]+)"/.exec(selector);
      const grp = m ? m[1] : undefined;
      return nodes.filter((n) => n.getAttribute("data-markdown-theme-group") === grp);
    }
  };
  return {
    doc,
    nodes,
    get writes() {
      return state.writes;
    }
  };
}

describe("浏览器作用域注入 mountThemeStyle 与纯 ESM 主题导出", () => {
  it("应正确重写 :root/#write/.md-theme-write/body 为 [data-theme] 并支持 Tailwind Preflight 保护", () => {
    const raw = ":root { --bg: #fff; }\nhtml, body, #write, .md-theme-write { color: #111; }";
    const scopedNoSafe = scopeCssToDataTheme(raw, "slate");
    expect(scopedNoSafe).not.toContain(TAILWIND_PREFLIGHT_SAFE_CSS);
    expect(scopedNoSafe).toContain('[data-theme="slate"] { --bg: #fff; }');
    expect(scopedNoSafe).toContain(
      '[data-theme="slate"], [data-theme="slate"], [data-theme="slate"], [data-theme="slate"] { color: #111; }'
    );

    const scopedWithSafe = scopeCssToDataTheme(raw, "slate", { includePreflightSafe: true });
    expect(scopedWithSafe.startsWith(TAILWIND_PREFLIGHT_SAFE_CSS)).toBe(true);
  });

  it("应使用前置单例 Preflight、跳过重复写入并彻底隔离多主题同页共存", () => {
    expect(() => mountThemeStyle("slate", { css: "p{}" })).toThrow("DOM document");
    const tracker = createFakeDocument(true);
    const { doc, nodes } = tracker;

    // 1. 先挂载 slate：生成 preflight + slate 两个节点且 preflight 在最前
    const h1 = mountTheme(slateTheme, { document: doc, exclusive: false });
    expect(nodes).toHaveLength(2);
    expect(nodes[0]!.getAttribute("data-markdown-theme-preflight")).toBe("true");
    expect(nodes[1]!.getAttribute("data-markdown-theme")).toBe("slate");
    expect(h1.css).not.toContain(".md-theme-write");
    expect(h1.css).not.toContain(TAILWIND_PREFLIGHT_SAFE_CSS);
    const writesAfterFirst = tracker.writes;

    // 2. 相同内容二次挂载，应短路跳过 textContent 写入（writes 不变）
    const h1Same = mountTheme(slateTheme, { document: doc, exclusive: false });
    expect(h1Same.element).toBe(h1.element);
    expect(tracker.writes).toBe(writesAfterFirst);

    // 3. 修改 CSS 再同 ID 更新，应正常更新 textContent
    const h1Updated = mountThemeStyle("slate", { css: "#write { color: blue; }", document: doc });
    expect(nodes).toHaveLength(2);
    expect(h1Updated.element).toBe(h1.element);
    expect(h1Updated.css).toContain("blue");

    // 4. 默认 exclusive=true 切换主题时，保留单例 preflight，仅替换主题节点
    const h2 = mountTheme(formalFeasibilityTheme, { document: doc });
    expect(nodes).toHaveLength(2);
    expect(nodes[0]!.getAttribute("data-markdown-theme-preflight")).toBe("true");
    expect(nodes[1]!.getAttribute("data-markdown-theme")).toBe("formal-feasibility");
    expect(h2.css).toContain('[data-theme="formal-feasibility"] h3');
    expect(h2.css).toContain("var(--feasibility-gold)");
    expect(h2.css).toContain("var(--feasibility-navy)");

    // 5. 同页共存：exclusive=false 挂载 slate（仅主题节点），仅保留 1 份前置 preflight
    const h3 = mountTheme(slateTheme, {
      document: doc,
      exclusive: false,
      includePrintCss: false,
      scopeToDataTheme: true
    });
    expect(nodes).toHaveLength(3);
    expect(nodes.filter((n) => n.getAttribute("data-markdown-theme-preflight") === "true")).toHaveLength(1);
    expect(h3.css).not.toContain("@media print");

    // 5b. head 已有子节点时首次启用 Preflight，应通过 insertBefore 插入到首节点之前
    const preexistingTracker = createFakeDocument(true);
    const preexistingNode = preexistingTracker.doc.createElement("style");
    preexistingNode.setAttribute("data-existing", "1");
    preexistingTracker.doc.head.appendChild(preexistingNode);
    const hPre = mountTheme(slateTheme, { document: preexistingTracker.doc });
    expect(preexistingTracker.nodes).toHaveLength(3);
    expect(preexistingTracker.nodes[0]!.getAttribute("data-markdown-theme-preflight")).toBe("true");
    expect(preexistingTracker.nodes[1]!.getAttribute("data-existing")).toBe("1");
    hPre.unmount();

    // 6. 禁用 scope/preflight 并支持无 insertBefore 的最简 mock head
    const minTracker = createFakeDocument(false);
    const hMin1 = mountThemeStyle("custom", {
      css: "p { margin: 1px; }",
      document: minTracker.doc,
      scopeToDataTheme: false,
      includePreflightSafe: true
    });
    expect(minTracker.nodes).toHaveLength(2);
    const hMin2 = mountThemeStyle("custom2", {
      css: "p { margin: 2px; }",
      document: minTracker.doc,
      exclusive: false,
      scopeToDataTheme: false,
      includePreflightSafe: false
    });
    expect(minTracker.nodes).toHaveLength(3);
    expect(hMin2.css).toBe("p { margin: 2px; }");
    hMin1.unmount();
    hMin2.unmount();

    h3.unmount();
    h2.unmount();
    expect(nodes).toHaveLength(1); // preflight 单例保留
  });

  it("纯 ESM BUILTIN_THEMES 应完整覆盖全部 15 套官方主题", () => {
    expect(Object.keys(BUILTIN_THEMES).sort()).toEqual([...BUILTIN_THEME_IDS].sort());
    for (const id of BUILTIN_THEME_IDS) {
      const mod = getBuiltinTheme(id);
      expect(mod.id).toBe(id);
      expect(mod.themeCss.length).toBeGreaterThan(20);
      expect(mod.css).not.toContain(".md-theme-write");
    }
    expect(() => getBuiltinTheme("non-existent-theme")).toThrow("未知主题");
  });

  it("全部 15 套主题经 scopeCssToDataTheme 后不得遗留全局 body/html/裸标签或通配符选择器", () => {
    // 非选择器 @ 规则（@font-face/@keyframes/@page）允许原样存在，其余所有规则的顶层选择器必须以 [data-theme="<id>"] 开头
    function assertAllRulesScoped(
      css: string,
      scopePrefix: string,
      bareRootBodies?: string[]
    ): void {
      let i = 0;
      while (i < css.length) {
        if (/\s/u.test(css[i]!)) {
          i += 1;
          continue;
        }
        if (css[i] === "/" && css[i + 1] === "*") {
          const end = css.indexOf("*/", i + 2);
          i = end === -1 ? css.length : end + 2;
          continue;
        }
        const headerStart = i;
        let quote: string | null = null;
        let parens = 0;
        let term = "";
        while (i < css.length) {
          const ch = css[i]!;
          if (quote) {
            if (ch === "\\") {
              i += 2;
              continue;
            }
            if (ch === quote) quote = null;
            i += 1;
            continue;
          }
          if (ch === '"' || ch === "'") {
            quote = ch;
            i += 1;
            continue;
          }
          if (ch === "/" && css[i + 1] === "*") {
            const end = css.indexOf("*/", i + 2);
            i = end === -1 ? css.length : end + 2;
            continue;
          }
          if (ch === "(") parens += 1;
          else if (ch === ")" && parens > 0) parens -= 1;
          else if (parens === 0 && (ch === "{" || ch === ";")) {
            term = ch;
            break;
          }
          i += 1;
        }
        const header = css.slice(headerStart, i);
        if (!term) break;
        if (term === ";") {
          i += 1;
          continue;
        }
        // 查找配对 '}'
        let depth = 0;
        let blockEnd = i;
        while (blockEnd < css.length) {
          const c = css[blockEnd]!;
          if (c === "{") depth += 1;
          else if (c === "}") {
            depth -= 1;
            if (depth === 0) break;
          }
          blockEnd += 1;
        }
        const inner = css.slice(i + 1, blockEnd);
        const trimmed = header.trimStart();
        if (trimmed.startsWith("@")) {
          const atName = /^(@[a-z-]+)/iu.exec(trimmed)?.[1]?.toLowerCase() ?? "";
          if (["@media", "@supports", "@layer", "@container", "@document"].includes(atName)) {
            assertAllRulesScoped(inner, scopePrefix, bareRootBodies);
          }
        } else {
          // 剥离块内注释后校验逗号分隔的每一个选择器都以 scopePrefix 开头，同时收集裸根规则声明体
          const cleanHeader = header.replace(/\/\*[\s\S]*?\*\//gu, "");
          let touchesBareRoot = false;
          for (const sel of cleanHeader.split(",")) {
            const s = sel.trim();
            if (s) {
              expect(s.startsWith(scopePrefix), `发现未作用域化选择器: "${s}" (${scopePrefix})`).toBe(true);
              if (s === scopePrefix) {
                touchesBareRoot = true;
              }
            }
          }
          if (touchesBareRoot && bareRootBodies) {
            bareRootBodies.push(inner);
          }
        }
        i = blockEnd + 1;
      }
    }

    expect(slateTheme.printCss).not.toMatch(/\b(html|body)\b/iu);
    expect(typoraLikeTheme.printCss).not.toMatch(/\b(html|body)\b/iu);

    // 嵌入式兼容性回归验证：slate 与 typora-like 作用域化后的所有根选择器不得强加 860px 固定居中宽度，仅 .md-standalone 生效
    for (const [themeId, themeCss, printCss] of [
      ["slate", slateTheme.themeCss, slateTheme.printCss],
      ["typora-like", typoraLikeTheme.themeCss, typoraLikeTheme.printCss],
    ] as const) {
      const scopedTheme = scopeCssToDataTheme(themeCss, themeId);
      const rootBlocks = [
        ...scopedTheme.matchAll(
          new RegExp(`\\[data-theme="${themeId}"\\]\\s*\\{([^}]*)\\}`, "gu")
        ),
      ].map((m) => m[1]!);
      expect(rootBlocks.length).toBeGreaterThanOrEqual(2);
      for (const blockBody of rootBlocks) {
        expect(blockBody).not.toMatch(/860px/u);
        expect(blockBody).not.toMatch(/margin:\s*0\s+auto/u);
        expect(blockBody).not.toMatch(/(?:^|;)\s*(?:max-)?width\s*:/iu);
      }

      const standaloneMatch = scopedTheme.match(
        new RegExp(`\\[data-theme="${themeId}"\\]\\.md-standalone\\s*\\{([^}]*)\\}`, "u")
      );
      expect(standaloneMatch).not.toBeNull();
      expect(standaloneMatch![1]).toContain("width: min(100%, 860px)");
      expect(standaloneMatch![1]).toContain("margin: 0 auto");

      const scopedPrint = scopeCssToDataTheme(printCss, themeId);
      expect(scopedPrint).toContain(`[data-theme="${themeId}"].md-standalone`);
      expect(scopedPrint).toContain("width: auto;");
    }

    // 嵌入式兼容性全量门禁：遍历全部 15 套官方主题，任何裸 [data-theme="<id>"] 规则块不得出现像素定宽或 auto 外边距居中
    for (const id of BUILTIN_THEME_IDS) {
      const mod = getBuiltinTheme(id);
      const scoped = scopeCssToDataTheme(mod.css, id);
      const prefix = `[data-theme="${id}"]`;
      const bareRootBodies: string[] = [];
      assertAllRulesScoped(scoped, prefix, bareRootBodies);
      expect(scoped).not.toMatch(/(^|[}{,;]\s*)(?:body|html)\b/imu);

      for (const blockBody of bareRootBodies) {
        expect(blockBody, `${id} 裸根规则不应含像素 width/max-width: ${blockBody}`).not.toMatch(
          /(?:^|;)\s*(?:max-)?width\s*:\s*(?:min\([^)]*\d+px[^)]*\)|[^;]*\d+px)/iu
        );
        expect(blockBody, `${id} 裸根规则不应含 auto 水平居中外边距: ${blockBody}`).not.toMatch(
          /margin(?:-(?:left|right|inline(?:-start|-end)?))?\s*:[^;]*\bauto\b/iu
        );
      }
    }

    // 校验拆离后的 5 套桌面宽幅主题保留 [data-theme="<id>"].md-standalone 独立文档定宽及 @media print 重置规则
    for (const standaloneId of ["slate", "typora-like", "typora-github", "typora-pixyll", "typora-whitey"] as const) {
      const mod = getBuiltinTheme(standaloneId);
      const scopedTheme = scopeCssToDataTheme(mod.themeCss, standaloneId);
      const escapedId = standaloneId.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
      const standaloneBlocks = [
        ...scopedTheme.matchAll(
          new RegExp(`\\[data-theme="${escapedId}"\\]\\.md-standalone\\s*\\{([^}]*)\\}`, "gu")
        ),
      ].map((m) => m[1]!);
      const combinedStandalone = standaloneBlocks.join("\n");
      expect(combinedStandalone).toMatch(/(?:max-)?width\s*:\s*(?:min\([^)]*860px|\d+px)/u);
      expect(combinedStandalone).toMatch(/margin\s*:\s*0\s+auto/u);

      const scopedFull = scopeCssToDataTheme(mod.css, standaloneId);
      expect(scopedFull).toMatch(
        new RegExp(`@media\\s+print[\\s\\S]*\\[data-theme="${escapedId}"\\]\\.md-standalone\\s*\\{[^}]*max-width:\\s*none`, "u")
      );
    }

    // 特别检查 @media print{body,#write{...}} 与 body.typora-export 等紧凑边界
    const compact = scopeCssToDataTheme(
      '@media print{body,#write{margin:0}}body.typora-export{color:#111}*,:after{box-sizing:border-box}',
      "typora-github"
    );
    expect(compact).toContain('@media print{[data-theme="typora-github"],[data-theme="typora-github"]{margin:0}}');
    expect(compact).toContain('[data-theme="typora-github"].typora-export{color:#111}');
    expect(compact).toContain('[data-theme="typora-github"] *,[data-theme="typora-github"] :after{box-sizing:border-box}');
  });

  it("纯 ESM mountTheme 应安全处理 theme-shared 与相对字体路径，并支持自定义 assetBaseUrl", () => {
    const tracker = createFakeDocument(true);
    const govHandle = mountTheme(govRedLetterTheme, { document: tracker.doc });
    expect(govHandle.css).not.toContain("theme-shared:");

    const ghHandle = mountTheme(typoraGithubTheme, { document: tracker.doc });
    expect(ghHandle.css).not.toContain("./github/");

    const govMapped = mountTheme(govRedLetterTheme, {
      document: tracker.doc,
      assetBaseUrl: "/static/themes/",
    });
    expect(govMapped.css).toContain('url("/static/themes/_shared/official-fonts/FandolSong-Regular.woff2")');
    expect(govMapped.css).not.toContain("theme-shared:");

    const ghMapped = mountTheme(typoraGithubTheme, {
      document: tracker.doc,
      assetBaseUrl: "/static/themes",
    });
    expect(ghMapped.css).toContain('url("/static/themes/typora-github/github/open-sans-v17-latin-ext_latin-regular.woff2")');
  });

  it("应完整覆盖 CSS 作用域重写与字体解析的注释、转义、嵌套括号与残片边缘分支", () => {
    const tracker = createFakeDocument(true);
    // 直接调用 mountThemeStyle 并显式传入 assetBaseUrl（覆盖 browser.ts 分支）
    const directStyle = mountThemeStyle("slate", {
      css: '@font-face { src: url("theme-shared:f.woff2"); } #write { color: red; }',
      assetBaseUrl: "/cdn/themes/",
      document: tracker.doc,
    });
    expect(directStyle.css).toContain('url("/cdn/themes/_shared/f.woff2")');

    // scopeCssToDataTheme 边缘语法：@charset/@layer 分号语句、未闭合注释、块注释、转义引号字符串、括号/方括号逗号、空段与尾部残片
    const complexCss = [
      '/* top comment */',
      '@charset "UTF-8";',
      '@layer base, components;',
      '@keyframes fade { from { opacity: 0; } to { opacity: 1; } }',
      '@media screen and (min-width: 10px) { a[title="x\\"y,z"], :is(h1, h2), , p /* inline */ { content: "/*not-comment*/{a}"; } }',
      'body > #write { color: #111; }',
      '/* dangling-comment',
    ].join("\n");
    const scopedComplex = scopeCssToDataTheme(complexCss, "slate");
    expect(scopedComplex).toContain('@charset "UTF-8";');
    expect(scopedComplex).toContain("@keyframes fade { from { opacity: 0; } to { opacity: 1; } }");
    expect(scopedComplex).toContain('[data-theme="slate"] a[title="x\\"y,z"]');
    expect(scopedComplex).toContain('[data-theme="slate"] :is(h1, h2)');
    expect(scopedComplex).toContain('[data-theme="slate"] { color: #111; }');
    expect(scopedComplex).toContain("/* dangling-comment");

    // 覆盖 header 内未闭合注释、引号转义与未结束尾部字符，以及 @ 非字母头块、未闭合 {} 等边界
    expect(scopeCssToDataTheme('p /* c */ { color: red; }', "s")).toContain('[data-theme="s"] p /* c */');
    expect(scopeCssToDataTheme('p[a="1\\"2"]/* unclosed', "s")).toContain('p[a="1\\"2"]');
    expect(scopeCssToDataTheme('dangling-without-brace', "s")).toBe("dangling-without-brace");
    expect(scopeCssToDataTheme('@ { color: red; }', "s")).toBe('@ { color: red; }');
    expect(scopeCssToDataTheme('p { /* c */ color: "a\\"b" /* unclosed', "s")).toContain('[data-theme="s"] p');

    // resolveBrowserFontUrls 带 assetBaseUrl 时保留外部/空路径，仅映射有效相对或共享路径
    const mappedEdge = resolveBrowserFontUrls(
      [
        '@font-face { src: url("theme-shared:official-fonts/a.woff2"); }',
        '@font-face { src: url("./local/b.woff2"); }',
        '@font-face { src: url("https://cdn.example.com/c.woff2"); }',
        '@font-face { src: url("theme-shared:"); }',
        '@font-face { src: url("./"); }',
      ].join("\n"),
      "slate",
      "/assets/"
    );
    expect(mappedEdge).toContain('url("/assets/_shared/official-fonts/a.woff2")');
    expect(mappedEdge).toContain('url("/assets/slate/local/b.woff2")');
    expect(mappedEdge).toContain('url("https://cdn.example.com/c.woff2")');
    expect(mappedEdge).toContain('url("theme-shared:")');
    expect(mappedEdge).toContain('url("./")');

    // resolveBrowserFontUrls 无 assetBaseUrl：保留合法 data: 字体与注释，剥离含 \r\n 的不可解析字体块，忽略非 @font-face
    const strippedEdge = resolveBrowserFontUrls(
      '/* c */\n@font-face { src: url("theme-shared:a.woff2"); }\r\n@font-face { src: url("data:font/woff2;base64,AA=="); }\n@media print {}\n#write { color: #111; }',
      "slate"
    );
    expect(strippedEdge).not.toContain("theme-shared:");
    expect(strippedEdge).toContain("data:font/woff2;base64,AA==");
    expect(strippedEdge).toContain("@media print {}");
    expect(strippedEdge).toContain("/* c */");
  });

  it("mountStaticStyle 应支持幂等挂载、跳过重复写入、前置插入及 mountTheme extraCss", () => {
    expect(() => mountStaticStyle("block-styler", ".a{}")).toThrow("DOM document");
    expect(() => mountStaticStyle('bad"id', ".a{}")).toThrow("非法 styleId");
    expect(() => mountStaticStyle("ok-id", ".a{}", { attrName: "bad attr" })).toThrow("非法 attrName");

    const tracker = createFakeDocument(true);
    const { doc, nodes } = tracker;

    const existing = doc.createElement("style");
    existing.setAttribute("data-existing", "1");
    doc.head!.appendChild(existing);

    const h1 = mountStaticStyle("block-styler", ".md-bs-callout { color: #111; }", {
      document: doc,
      prepend: true,
    });
    expect(nodes[0]).toBe(h1.element);
    expect(nodes[0]!.getAttribute("data-markdown-static-style")).toBe("block-styler");
    const w1 = tracker.writes;

    // 相同内容幂等跳过 textContent 写入
    const h2 = mountStaticStyle("block-styler", ".md-bs-callout { color: #111; }", { document: doc });
    expect(h2.element).toBe(h1.element);
    expect(tracker.writes).toBe(w1);

    // 内容变化时覆盖并支持 unmount 清理
    const h3 = mountStaticStyle("block-styler", ".md-bs-callout { color: #222; }", { document: doc });
    expect(h3.element).toBe(h1.element);
    expect(h3.element.textContent).toContain("#222");
    h3.unmount();

    // mountTheme extraCss：默认直拼；scopeExtraCss=true 时作用域化
    const rawExtraHandle = mountTheme(slateTheme, {
      document: doc,
      extraCss: ".md-bs-callout { padding: 8px; }",
    });
    expect(rawExtraHandle.css).toContain("\n.md-bs-callout { padding: 8px; }");
    expect(rawExtraHandle.css).not.toContain('[data-theme="slate"] .md-bs-callout');

    const scopedExtraHandle = mountTheme(slateTheme, {
      document: doc,
      extraCss: ".md-bs-callout { padding: 12px; }",
      scopeExtraCss: true,
    });
    expect(scopedExtraHandle.css).toContain('[data-theme="slate"] .md-bs-callout { padding: 12px; }');

    // 无 insertBefore 的最简 mock head 下执行 prepend: true，回退 appendChild
    const fallbackTracker = createFakeDocument(false);
    const hFallback = mountStaticStyle("fallback-static", ".x { color: #000; }", {
      document: fallbackTracker.doc,
      prepend: true,
      attrName: "data-custom-style",
    });
    expect(fallbackTracker.nodes).toHaveLength(1);
    expect(hFallback.element.getAttribute("data-custom-style")).toBe("fallback-static");

    // 空 head（firstChild 为 null）下执行 prepend: true
    const emptyHeadTracker = createFakeDocument(true);
    const hEmptyHead = mountStaticStyle("empty-prepend", ".y { color: #111; }", {
      document: emptyHeadTracker.doc,
      prepend: true,
    });
    expect(emptyHeadTracker.nodes).toEqual([hEmptyHead.element]);
  });
});
