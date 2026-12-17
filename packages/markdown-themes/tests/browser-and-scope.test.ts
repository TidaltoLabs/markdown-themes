import { describe, expect, it } from "vitest";
import { scopeCssToDataTheme, TAILWIND_PREFLIGHT_SAFE_CSS } from "../src/index.js";
import {
  mountThemeStyle,
  type ThemeStyleDocumentLike,
  type ThemeStyleElementLike
} from "../src/browser.js";

function createFakeDocument(): {
  doc: ThemeStyleDocumentLike;
  nodes: ThemeStyleElementLike[];
} {
  const nodes: ThemeStyleElementLike[] = [];
  function makeNode(): ThemeStyleElementLike {
    const attrs = new Map<string, string>();
    return {
      textContent: null,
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
  const doc: ThemeStyleDocumentLike = {
    head: {
      appendChild(node) {
        nodes.push(node);
        return node;
      }
    },
    createElement() {
      return makeNode();
    },
    querySelectorAll(selector: string) {
      const m = /data-markdown-theme-group="([^"]+)"/.exec(selector);
      const grp = m ? m[1] : undefined;
      return nodes.filter((n) => n.getAttribute("data-markdown-theme-group") === grp);
    }
  };
  return { doc, nodes };
}

describe("浏览器作用域注入 mountThemeStyle 与 Tailwind 保护", () => {
  it("应正确重写 :root/#write/body 为 [data-theme] 并支持 Tailwind Preflight 保护", () => {
    const raw = ":root { --bg: #fff; }\nhtml, body, #write { color: #111; }";
    const scopedNoSafe = scopeCssToDataTheme(raw, "slate");
    expect(scopedNoSafe).not.toContain(TAILWIND_PREFLIGHT_SAFE_CSS);
    expect(scopedNoSafe).toContain('[data-theme="slate"] { --bg: #fff; }');
    expect(scopedNoSafe).toContain('[data-theme="slate"], [data-theme="slate"], [data-theme="slate"] { color: #111; }');

    const scopedWithSafe = scopeCssToDataTheme(raw, "slate", { includePreflightSafe: true });
    expect(scopedWithSafe.startsWith(TAILWIND_PREFLIGHT_SAFE_CSS)).toBe(true);
  });

  it("应支持幂等挂载、互斥切换、非互斥共存与卸载清理", () => {
    expect(() => mountThemeStyle("slate", { css: "p{}" })).toThrow("DOM document");
    const { doc, nodes } = createFakeDocument();

    const h1 = mountThemeStyle("slate", { css: "#write { color: red; }", document: doc });
    expect(nodes).toHaveLength(1);
    expect(h1.css).toContain('[data-theme="slate"] { color: red; }');

    // 同 ID 幂等更新，不重复插入标签
    const h1b = mountThemeStyle("slate", { css: "#write { color: blue; }", document: doc });
    expect(nodes).toHaveLength(1);
    expect(h1b.element).toBe(h1.element);
    expect(h1b.css).toContain("blue");

    // 默认 exclusive 移除旧标签
    const h2 = mountThemeStyle("typora-github", { css: "p { margin: 0; }", document: doc });
    expect(nodes).toHaveLength(1);
    expect(h2.element.getAttribute("data-markdown-theme")).toBe("typora-github");

    // exclusive=false 保留并存且允许禁用 scope/preflight
    const h3 = mountThemeStyle("editorial", {
      css: "p { margin: 1px; }",
      document: doc,
      exclusive: false,
      scopeToDataTheme: false,
      includePreflightSafe: false
    });
    expect(nodes).toHaveLength(2);
    expect(h3.css).toBe("p { margin: 1px; }");

    h3.unmount();
    expect(nodes).toHaveLength(1);
    h2.unmount();
    expect(nodes).toHaveLength(0);
  });
});
