import type { BuiltinThemeModule } from "./schema.js";
import {
  normalizeThemePath,
  resolveBrowserFontUrls,
  scopeCssToDataTheme,
  TAILWIND_PREFLIGHT_SAFE_CSS
} from "./styles.js";

export {
  normalizeThemePath,
  resolveBrowserFontUrls,
  scopeCssToDataTheme,
  TAILWIND_PREFLIGHT_SAFE_CSS
};

/** `mountThemeStyle` 作用域 CSS 模块级缓存上限 */
const MAX_SCOPED_STYLE_CACHE_ENTRIES = 128;
const scopedStyleCache = new Map<string, string>();

/** 清空浏览器端 `mountThemeStyle` 作用域重写缓存（供测试或热重载使用）。 */
export function clearMountedThemeStyleCache(): void {
  scopedStyleCache.clear();
}

/** 使用双 32 位 FNV-1a 哈希生成轻量缓存键，避免将完整 CSS 原文驻留为 Map Key */
function hashStyleCacheKey(parts: readonly string[]): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let p = 0; p < parts.length; p += 1) {
    const str = parts[p]!;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= ch + p;
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    h1 ^= 0xff;
    h1 = Math.imul(h1, 0x01000193);
  }
  return `${(h1 >>> 0).toString(36)}:${(h2 >>> 0).toString(36)}:${parts.reduce((sum, s) => sum + s.length, 0)}`;
}

function getOrComputeScopedStyle(
  themeId: string,
  options: Pick<MountThemeStyleOptions, "css" | "scopeToDataTheme" | "assetBaseUrl" | "extraCss" | "scopeExtraCss">
): string {
  const scopeEnabled = options.scopeToDataTheme ?? true;
  const scopeExtra = Boolean(options.scopeExtraCss && scopeEnabled);
  const rawExtra = options.extraCss ?? "";
  const cacheKey = hashStyleCacheKey([
    themeId,
    scopeEnabled ? "1" : "0",
    options.assetBaseUrl ?? "",
    scopeExtra ? "1" : "0",
    options.css,
    rawExtra
  ]);
  const cached = scopedStyleCache.get(cacheKey);
  if (cached !== undefined) {
    // LRU：刷新命中条目顺序
    scopedStyleCache.delete(cacheKey);
    scopedStyleCache.set(cacheKey, cached);
    return cached;
  }

  const cssWithResolvedFonts =
    options.assetBaseUrl !== undefined
      ? resolveBrowserFontUrls(options.css, themeId, options.assetBaseUrl)
      : options.css;
  const scopedBaseCss = scopeEnabled
    ? scopeCssToDataTheme(cssWithResolvedFonts, themeId)
    : cssWithResolvedFonts;
  const extraSection =
    rawExtra && scopeExtra
      ? scopeCssToDataTheme(rawExtra, themeId)
      : rawExtra;
  const finalCss = extraSection ? [scopedBaseCss, extraSection].filter(Boolean).join("\n") : scopedBaseCss;

  if (scopedStyleCache.size >= MAX_SCOPED_STYLE_CACHE_ENTRIES) {
    scopedStyleCache.delete(scopedStyleCache.keys().next().value as string);
  }
  scopedStyleCache.set(cacheKey, finalCss);
  return finalCss;
}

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
  /** 额外追加的静态 CSS（挂载于主题样式之后，默认直接拼接不重复改写作用域） */
  extraCss?: string;
  /** 当 `scopeExtraCss: true` 且 `scopeToDataTheme !== false` 时同步对 `extraCss` 执行作用域重写，默认 false */
  scopeExtraCss?: boolean;
}

export interface MountStaticStyleOptions {
  /** 可选文档对象，默认使用全局 document */
  document?: ThemeStyleDocumentLike;
  /** 用于定位/去重 `<style>` 的属性名，默认 `data-markdown-static-style` */
  attrName?: string;
  /** 首次插入时是否前置到 `<head>` 首位（位于主题覆盖层之前），默认 false */
  prepend?: boolean;
}

export interface MountedStaticStyleHandle {
  styleId: string;
  css: string;
  element: ThemeStyleElementLike;
  unmount(): void;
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

function resolveBrowserDocument(
  documentOpt: ThemeStyleDocumentLike | undefined,
  caller: string
): { doc: ThemeStyleDocumentLike; head: ThemeStyleHeadLike } {
  const doc =
    documentOpt ??
    (globalThis as unknown as { document?: ThemeStyleDocumentLike }).document;
  if (!doc || !doc.head) {
    throw new Error(`${caller} 需要可用的 DOM document 与 document.head`);
  }
  return { doc, head: doc.head };
}

/**
 * 幂等在浏览器 DOM `<head>` 挂载指定静态公共样式表（如 `BLOCK_STYLER_CSS`）：
 * - 按 `[attrName="styleId"]` 精确定位节点避免重复注入；
 * - 内容未变化时跳过 `textContent` 重写以防无谓重排，支持可选前置插入与 `unmount()` 清理。
 */
export function mountStaticStyle(
  styleId: string,
  css: string,
  options: MountStaticStyleOptions = {}
): MountedStaticStyleHandle {
  const normalizedId = styleId.trim();
  if (!normalizedId || /["\\`\r\n[\]]/u.test(normalizedId)) {
    throw new Error(`mountStaticStyle 收到非法 styleId：${styleId}`);
  }
  const attrName = (options.attrName ?? "data-markdown-static-style").trim();
  if (!/^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/u.test(attrName)) {
    throw new Error(`mountStaticStyle 收到非法 attrName：${attrName}`);
  }
  const { doc, head } = resolveBrowserDocument(options.document, "mountStaticStyle");
  const selector = `style[${attrName}="${normalizedId}"]`;
  const existing = Array.from(doc.querySelectorAll(selector));
  let targetEl = existing.find((node) => node.getAttribute(attrName) === normalizedId) ?? existing[0];
  if (!targetEl) {
    targetEl = doc.createElement("style");
    targetEl.setAttribute(attrName, normalizedId);
    if (options.prepend && typeof head.insertBefore === "function") {
      head.insertBefore(targetEl, head.firstChild ?? null);
    } else {
      head.appendChild(targetEl);
    }
  }
  if (targetEl.textContent !== css) {
    targetEl.textContent = css;
  }
  return {
    styleId: normalizedId,
    css,
    element: targetEl,
    unmount() {
      targetEl.remove();
    },
  };
}

/**
 * 幂等在浏览器 DOM `<head>` 挂载指定主题的样式表：
 * - 将 `TAILWIND_PREFLIGHT_SAFE_CSS` 作为独立单例前置 `<style data-markdown-theme-preflight="true">` 插入，避免多主题重复注入与顺序覆写；
 * - 主题节点仅写入作用域化后的纯主题 CSS（可选拼接 `extraCss`），内容未变化时跳过 `textContent` 重写以防无谓重排；
 * - 同页并存多套主题（如聊天流 `slate` + 弹窗报告 `formal-feasibility`）时，建议传 `exclusive: false` 或不同 `group`。
 */
export function mountThemeStyle(
  themeId: string,
  options: MountThemeStyleOptions
): MountedThemeStyleHandle {
  const { doc, head } = resolveBrowserDocument(options.document, "mountThemeStyle");
  const group = options.group ?? "default";
  const includePreflight = options.includePreflightSafe ?? true;
  if (includePreflight) {
    ensurePreflightStyle(doc, head);
  }
  const finalCss = getOrComputeScopedStyle(themeId, options);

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
    head.appendChild(targetEl);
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
