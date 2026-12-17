import { scopeCssToDataTheme } from "./styles.js";

/** 最小 DOM 文档接口，方便无 JSDOM 依赖或任意 Web 容器注入 */
export interface ThemeStyleElementLike {
  textContent: string | null;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  remove(): void;
}

export interface ThemeStyleDocumentLike {
  head?: {
    appendChild(node: ThemeStyleElementLike): unknown;
  } | null;
  createElement(tagName: string): ThemeStyleElementLike;
  querySelectorAll(selectors: string): ArrayLike<ThemeStyleElementLike> | Iterable<ThemeStyleElementLike>;
}

export interface MountThemeStyleOptions {
  /** 待挂载的 CSS 文本 */
  css: string;
  /** 是否重写选择器以限定于 [data-theme="<id>"]，默认 true */
  scopeToDataTheme?: boolean;
  /** 是否在作用域 CSS 前追加 Tailwind v4 Preflight 保护规则，默认 true */
  includePreflightSafe?: boolean;
  /** 同一个作用域组内挂载新主题时是否移除其他已挂载主题标签，默认 true */
  exclusive?: boolean;
  /** 逻辑作用域分组标识（多容器共存时按不同 group 隔离） */
  group?: string;
  /** 可选文档对象，默认使用全局 document */
  document?: ThemeStyleDocumentLike;
}

export interface MountedThemeStyleHandle {
  themeId: string;
  css: string;
  element: ThemeStyleElementLike;
  unmount(): void;
}

/**
 * 幂等在浏览器 DOM `<head>` 挂载指定主题的样式表（自动作用域至 `[data-theme="<id>"]` 与 Tailwind 保护层）。
 */
export function mountThemeStyle(
  themeId: string,
  options: MountThemeStyleOptions
): MountedThemeStyleHandle {
  const doc =
    options.document ??
    (globalThis as unknown as { document?: ThemeStyleDocumentLike }).document;
  if (!doc || !doc.head) {
    throw new Error("mountThemeStyle 需要可用的 DOM document 与 document.head");
  }
  const group = options.group ?? "default";
  const scopeEnabled = options.scopeToDataTheme ?? true;
  const includePreflight = options.includePreflightSafe ?? true;
  const finalCss = scopeEnabled
    ? scopeCssToDataTheme(options.css, themeId, { includePreflightSafe: includePreflight })
    : options.css;

  const existingNodes = Array.from(
    doc.querySelectorAll(`style[data-markdown-theme-group="${group}"]`)
  );
  let targetEl: ThemeStyleElementLike | undefined;

  for (const node of existingNodes) {
    if (node.getAttribute("data-markdown-theme") === themeId && !targetEl) {
      targetEl = node;
    } else if (options.exclusive !== false) {
      node.remove();
    }
  }

  if (!targetEl) {
    targetEl = doc.createElement("style");
    targetEl.setAttribute("data-markdown-theme", themeId);
    targetEl.setAttribute("data-markdown-theme-group", group);
    doc.head.appendChild(targetEl);
  }
  targetEl.textContent = finalCss;

  return {
    themeId,
    css: finalCss,
    element: targetEl,
    unmount() {
      targetEl.remove();
    }
  };
}
