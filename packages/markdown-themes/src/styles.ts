import type { ThemeManifest } from "./schema.js";

export interface ThemeDefinition<Manifest extends ThemeManifest = ThemeManifest> {
  manifest: Manifest;
  sharedAssets?: boolean;
  readCss(path: string): Promise<string>;
  assetUrl(themeId: string, path: string): string;
}

const sharedScheme = "theme-shared:";
const cssImportPattern =
  /@import\s+(?:url\(\s*(?:"([^"]+)"|'([^']+)'|([^'"\s)]+))\s*\)|"([^"]+)"|'([^']+)')\s*;/giu;
const maximumImportDepth = 8;

/**
 * Tailwind v4 Preflight 排版恢复保护 CSS：
 * 仅作用于 `[data-theme]` 容器子树内部，修复 Preflight 重置标题字号、列表标记与代码块间距的问题，
 * 置于具体主题样式之前，既保证基础排版可读性又不覆盖主题自有声明。
 */
export const TAILWIND_PREFLIGHT_SAFE_CSS = `[data-theme] {
  line-height: 1.7;
  color-scheme: light;
}
[data-theme] h1 { font-size: 2em; font-weight: 700; margin: 0.67em 0; }
[data-theme] h2 { font-size: 1.5em; font-weight: 700; margin: 0.83em 0; }
[data-theme] h3 { font-size: 1.25em; font-weight: 600; margin: 1em 0; }
[data-theme] h4 { font-size: 1.1em; font-weight: 600; margin: 1.15em 0; }
[data-theme] p { margin: 0.8em 0; }
[data-theme] ul { list-style-type: disc; padding-left: 1.6em; margin: 0.8em 0; }
[data-theme] ol { list-style-type: decimal; padding-left: 1.6em; margin: 0.8em 0; }
[data-theme] li > ul { list-style-type: circle; }
[data-theme] li > ol { list-style-type: lower-alpha; }
[data-theme] blockquote { margin: 1em 0; padding: 0.4em 1em; border-left: 4px solid currentColor; }
[data-theme] table { border-collapse: collapse; width: 100%; margin: 1em 0; }
[data-theme] pre { overflow-x: auto; padding: 0.85em 1em; border-radius: 6px; }
[data-theme] hr { border-top-width: 1px; margin: 1.5em 0; }`;

/**
 * 规范化主题内部相对路径并拦截越界与外部协议。
 */
export function normalizeThemePath(path: string): string {
  const normalized = path.replaceAll("\\", "/");
  const parts = normalized.split("/");
  if (
    normalized.startsWith("/") ||
    normalized.includes("\0") ||
    /^[a-z][a-z0-9+.-]*:/iu.test(normalized) ||
    parts.includes("..")
  ) {
    throw new Error(`主题 CSS 路径不安全：${path}`);
  }
  return parts.filter((part) => part !== "" && part !== ".").join("/");
}

const CONDITIONAL_AT_RULES = new Set([
  "@media",
  "@supports",
  "@layer",
  "@container",
  "@document",
]);

function findClosingDelimiter(css: string, startIndex: number, openChar: string, closeChar: string): number {
  let i = startIndex;
  let depth = 0;
  let quote: string | null = null;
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
    if (ch === openChar) {
      depth += 1;
    } else if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  return css.length - 1;
}

function escapeRegExpLiteral(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function scopeSingleSelector(selector: string, scopeSelector: string): string {
  let rewritten = selector
    .replace(/:root(?![\w-])/gu, scopeSelector)
    .replace(/#write(?![\w-])/gu, scopeSelector)
    .replace(/\.md-theme-write(?![\w-])/gu, scopeSelector)
    .replace(/(^|[\s>+~(,])(?:html|body)(?=$|[\s.#\[:>,+~)])/gmu, `$1${scopeSelector}`);

  const escapedScope = escapeRegExpLiteral(scopeSelector);
  const collapsePattern = new RegExp(`${escapedScope}(?:\\s+|\\s*>\\s*)${escapedScope}`, "gu");
  rewritten = rewritten.replace(collapsePattern, scopeSelector);

  if (!rewritten.startsWith(scopeSelector)) {
    rewritten = `${scopeSelector} ${rewritten}`;
  }
  return rewritten;
}

function splitAndScopeSelectorList(selectorList: string, scopeSelector: string): string {
  const parts: string[] = [];
  let start = 0;
  let i = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let quote: string | null = null;

  const pushSegment = (rawSeg: string): void => {
    const match = /^((?:\s|\/\*[\s\S]*?\*\/)*)([\s\S]*?)((?:\s|\/\*[\s\S]*?\*\/)*)$/u.exec(rawSeg);
    if (!match) {
      parts.push(rawSeg);
      return;
    }
    const lead = match[1] ?? "";
    const core = match[2] ?? "";
    const trail = match[3] ?? "";
    if (!core) {
      parts.push(rawSeg);
      return;
    }
    parts.push(`${lead}${scopeSingleSelector(core, scopeSelector)}${trail}`);
  };

  while (i < selectorList.length) {
    const ch = selectorList[i]!;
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
    if (ch === "/" && selectorList[i + 1] === "*") {
      const end = selectorList.indexOf("*/", i + 2);
      i = end === -1 ? selectorList.length : end + 2;
      continue;
    }
    if (ch === "(") parenDepth += 1;
    else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
    else if (ch === "[") bracketDepth += 1;
    else if (ch === "]" && bracketDepth > 0) bracketDepth -= 1;
    else if (ch === "," && parenDepth === 0 && bracketDepth === 0) {
      pushSegment(selectorList.slice(start, i));
      parts.push(",");
      start = i + 1;
    }
    i += 1;
  }
  pushSegment(selectorList.slice(start));
  return parts.join("");
}

function rewriteScopedCssBlock(css: string, scopeSelector: string): string {
  let out = "";
  let i = 0;

  while (i < css.length) {
    if (/\s/u.test(css[i]!)) {
      out += css[i];
      i += 1;
      continue;
    }
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        out += css.slice(i);
        break;
      }
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }

    // 扫描至规则声明起始符 '{' 或分号 ';'
    const headerStart = i;
    let quote: string | null = null;
    let parenDepth = 0;
    let terminator = "";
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
      if (ch === "(") parenDepth += 1;
      else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
      else if (parenDepth === 0 && (ch === "{" || ch === ";")) {
        terminator = ch;
        break;
      }
      i += 1;
    }

    const header = css.slice(headerStart, i);
    if (!terminator) {
      out += header;
      break;
    }
    if (terminator === ";") {
      out += `${header};`;
      i += 1;
      continue;
    }

    const blockEnd = findClosingDelimiter(css, i, "{", "}");
    const inner = css.slice(i + 1, blockEnd);
    const trimmedHeader = header.trimStart();

    if (trimmedHeader.startsWith("@")) {
      const atName = /^(@[a-z-]+)/iu.exec(trimmedHeader)?.[1]?.toLowerCase() ?? "";
      if (CONDITIONAL_AT_RULES.has(atName)) {
        out += `${header}{${rewriteScopedCssBlock(inner, scopeSelector)}}`;
      } else {
        // @font-face / @keyframes / @page / @property 等非选择器块原样保留
        out += `${header}{${inner}}`;
      }
    } else {
      out += `${splitAndScopeSelectorList(header, scopeSelector)}{${inner}}`;
    }
    i = blockEnd + 1;
  }

  return out;
}

/**
 * 将主题 CSS 的根选择器与未作用域裸选择器统一重写为 `[data-theme="<id>"]` 作用域，
 * 以支持同页多实例预览、兼容旧版 Typora 主题并防止全局样式污染 Tailwind v4 宿主容器。
 */
export function scopeCssToDataTheme(
  css: string,
  themeId: string,
  options?: { includePreflightSafe?: boolean }
): string {
  const safeId = themeId.replaceAll('"', '\\"');
  const scopeSelector = `[data-theme="${safeId}"]`;
  const scoped = rewriteScopedCssBlock(css, scopeSelector);

  if (options?.includePreflightSafe) {
    return `${TAILWIND_PREFLIGHT_SAFE_CSS}\n${scoped}`;
  }
  return scoped;
}

/**
 * 处理纯 ESM 主题在浏览器挂载时的字体 URL：
 * - 若传入 `assetBaseUrl`，将 `theme-shared:<p>` 映射至 `<base>/_shared/<p>`，相对 `./<p>` 映射至 `<base>/<themeId>/<p>`；
 * - 若未传入 `assetBaseUrl`，安全剥离含 `theme-shared:` 或相对 `./` URL 的 `@font-face` 块，避免控制台 404/未知协议错误并平滑回退系统字体。
 */
export function resolveBrowserFontUrls(css: string, themeId: string, assetBaseUrl?: string): string {
  const cleanBase = assetBaseUrl?.trim().replace(/\/+$/u, "");
  if (cleanBase) {
    const safeThemeId = themeId.replace(/^\/+|\/+$/gu, "");
    return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/giu, (match, _quote: string, rawVal: string) => {
      const value = rawVal.trim();
      if (value.startsWith(sharedScheme)) {
        const rel = normalizeThemePath(value.slice(sharedScheme.length));
        return rel ? `url("${cleanBase}/_shared/${rel}")` : match;
      }
      if (value.startsWith("./")) {
        const rel = normalizeThemePath(value);
        return rel ? `url("${cleanBase}/${safeThemeId}/${rel}")` : match;
      }
      return match;
    });
  }

  let out = "";
  let i = 0;
  while (i < css.length) {
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        out += css.slice(i);
        break;
      }
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }
    if (css[i] === "@" && css.slice(i, i + 10).toLowerCase().startsWith("@font-face")) {
      const braceStart = css.indexOf("{", i);
      if (braceStart !== -1) {
        const between = css.slice(i, braceStart);
        if (/^@font-face\b\s*$/iu.test(between)) {
          const braceEnd = findClosingDelimiter(css, braceStart, "{", "}");
          const blockBody = css.slice(braceStart + 1, braceEnd);
          const hasUnresolvableUrl = /url\(\s*['"]?\s*(?:theme-shared:|\.\/)/iu.test(blockBody);
          if (hasUnresolvableUrl) {
            i = braceEnd + 1;
            if (css[i] === "\r") i += 1;
            if (css[i] === "\n") i += 1;
            continue;
          }
          out += css.slice(i, braceEnd + 1);
          i = braceEnd + 1;
          continue;
        }
      }
    }
    out += css[i];
    i += 1;
  }
  return out;
}

function rewriteUrls(css: string, directory: string, definition: ThemeDefinition): string {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/giu, (match, _quote: string, rawValue: string) => {
    const value = rawValue.trim();
    if (value.startsWith("data:") || value.startsWith("#")) return match;
    if (value.startsWith(sharedScheme)) {
      if (!definition.sharedAssets) throw new Error("本地主题不能引用内置共享资源");
      const path = normalizeThemePath(value.slice(sharedScheme.length));
      if (!path) throw new Error("内置共享资源路径不能为空");
      return `url("${definition.assetUrl("_shared", path)}")`;
    }
    if (value.startsWith("/") || /^[a-z][a-z0-9+.-]*:/iu.test(value)) {
      throw new Error(`主题包含不允许的外部资源：${value}`);
    }
    const path = normalizeThemePath(value);
    return `url("${definition.assetUrl(definition.manifest.id, directory + path)}")`;
  });
}

async function resolveCssFile(
  definition: ThemeDefinition,
  relativePath: string,
  importStack: readonly string[]
): Promise<string> {
  const path = normalizeThemePath(relativePath);
  if (importStack.includes(path)) {
    throw new Error(`主题 CSS 存在循环引用：${[...importStack, path].join(" -> ")}`);
  }
  if (importStack.length >= maximumImportDepth) {
    throw new Error(`主题 CSS 导入层级超过 ${maximumImportDepth} 层`);
  }
  const css = (await definition.readCss(path)).replace(
    /^\s*@include-when-export\s+url\([^;\r\n]+;\s*$/gimu,
    ""
  );
  const directory = path.slice(0, path.lastIndexOf("/") + 1);
  let output = "";
  let previousEnd = 0;
  for (const match of css.matchAll(cssImportPattern)) {
    output += rewriteUrls(css.slice(previousEnd, match.index), directory, definition);
    const imported = match.slice(1).find((value): value is string => value !== undefined)!;
    const next = directory + normalizeThemePath(imported);
    output += await resolveCssFile(definition, next, [...importStack, path]);
    previousEnd = match.index + match[0].length;
  }
  output += rewriteUrls(css.slice(previousEnd), directory, definition);
  if (/@import\b/iu.test(output)) throw new Error("主题包含不支持的 CSS @import 语法");
  return output;
}

export async function resolveThemeLayers(definition: ThemeDefinition): Promise<string[]> {
  const { base, entry, print } = definition.manifest;
  const files = [base, entry, print].filter((path): path is string => Boolean(path));
  return Promise.all(files.map((path) => resolveCssFile(definition, path, [])));
}
