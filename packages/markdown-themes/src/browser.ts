import type { BuiltinThemeModule } from "./schema.js";
import { resolveBrowserFontUrls, scopeCssToDataTheme, TAILWIND_PREFLIGHT_SAFE_CSS } from "./styles.js";

/** 最小 DOM 样式元素接口 */
export interface ThemeStyleElementLike {
  textContent: string | null;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  remove(): void;
}

/** 最小 DOM `<head>` 接口，兼容浏览器原生节点与轻量测试桩 */
export interface ThemeStyleHeadLike {
  firstChild?: ThemeStyleElementLike | null;
  insertBefore?(node: ThemeStyleElementLike, child: ThemeStyleElementLike | null): unknown;
  appendChild(node: ThemeStyleElementLike): unknown;
}

/** 最小 DOM 文档接口，方便无 JSDOM 依赖或任意 Web 容器注入 */
export interface ThemeStyleDocumentLike {
  head?: ThemeStyleHeadLike | null;
  createElement(tagName: string): ThemeStyleElementLike;
  querySelectorAll(selectors: string): ArrayLike<ThemeStyleElementLike> | Iterable<ThemeStyleElementLike>;
}

export interface MountThemeStyleOptions {
  /** 待挂载的 CSS 文本 */
  css: string;
  /** 是否重写选择器以限定于 [data-theme="<id>"]，默认 true */
  scopeToDataTheme?: boolean;
  /** 是否挂载前置 Tailwind v4 Preflight 保护单例样式表，默认 true */
  includePreflightSafe?: boolean;
  /** 同一个作用域组内挂载新主题时是否移除其他已挂载主题标签，默认 true；多主题同页共存时请传 false 或隔离 group */
  exclusive?: boolean;
  /** 逻辑作用域分组标识（多容器共存时按不同 group 隔离） */
  group?: string;
  /** 可选主题静态字体/资源基础 URL（不传时纯浏览器挂载自动剥离不可解析的相对或 `theme-shared:` `@font-face`） */
  assetBaseUrl?: string;
  /** 可选文档对象，默认使用全局 document */
  document?: ThemeStyleDocumentLike;
}

export interface MountThemeOptions extends Omit<MountThemeStyleOptions, "css"> {
  /** 是否包含打印介质样式 `@media print`，默认 true */
  includePrintCss?: boolean;
}

export interface MountedThemeStyleHandle {
  themeId: string;
  css: string;
  element: ThemeStyleElementLike;
  unmount(): void;
}

function ensurePreflightStyle(doc: ThemeStyleDocumentLike, head: ThemeStyleHeadLike): ThemeStyleElementLike {
  const existing = Array.from(doc.querySelectorAll('style[data-markdown-theme-preflight="true"]'));
  let preflightEl = existing[0];
  if (!preflightEl) {
    preflightEl = doc.createElement("style");
    preflightEl.setAttribute("data-markdown-theme-preflight", "true");
    if (typeof head.insertBefore === "function") {
      head.insertBefore(preflightEl, head.firstChild ?? null);
    } else {
      head.appendChild(preflightEl);
    }
  }
  if (preflightEl.textContent !== TAILWIND_PREFLIGHT_SAFE_CSS) {
    preflightEl.textContent = TAILWIND_PREFLIGHT_SAFE_CSS;
  }
  return preflightEl;
}

/**
 * 幂等在浏览器 DOM `<head>` 挂载指定主题的样式表：
 * - 将 `TAILWIND_PREFLIGHT_SAFE_CSS` 作为独立单例前置 `<style data-markdown-theme-preflight="true">` 插入，避免多主题重复注入与顺序覆写；
 * - 主题节点仅写入作用域化后的纯主题 CSS，内容未变化时跳过 `textContent` 重写以防无谓重排；
 * - 同页并存多套主题（如聊天流 `slate` + 弹窗报告 `formal-feasibility`）时，建议传 `exclusive: false` 或不同 `group`。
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
  if (includePreflight) {
    ensurePreflightStyle(doc, doc.head);
  }
  const cssWithResolvedFonts =
    options.assetBaseUrl !== undefined
      ? resolveBrowserFontUrls(options.css, themeId, options.assetBaseUrl)
      : options.css;
  const finalCss = scopeEnabled
    ? scopeCssToDataTheme(cssWithResolvedFonts, themeId)
    : cssWithResolvedFonts;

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
  if (targetEl.textContent !== finalCss) {
    targetEl.textContent = finalCss;
  }

  return {
    themeId,
    css: finalCss,
    element: targetEl,
    unmount() {
      targetEl.remove();
    }
  };
}

/**
 * 直接挂载纯 ESM 导出的内置主题对象（零 `?raw` 耦合）。
 */
export function mountTheme(
  theme: BuiltinThemeModule,
  options: MountThemeOptions = {}
): MountedThemeStyleHandle {
  const { includePrintCss = true, assetBaseUrl, ...rest } = options;
  const rawCss = includePrintCss
    ? theme.css
    : [theme.baseCss, theme.themeCss].filter(Boolean).join("\n");
  const resolvedCss = resolveBrowserFontUrls(rawCss, theme.id, assetBaseUrl);
  return mountThemeStyle(theme.id, { ...rest, css: resolvedCss });
}
