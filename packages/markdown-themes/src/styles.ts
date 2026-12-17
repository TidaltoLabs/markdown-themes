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

/**
 * 将主题 CSS 的根选择器（`:root`、`#write`、`html`、`body`）重写为 `[data-theme="<id>"]` 作用域选择器，
 * 以支持同页多实例预览及嵌入 Tailwind v4 宿主容器而互不污染全局样式。
 */
export function scopeCssToDataTheme(
  css: string,
  themeId: string,
  options?: { includePreflightSafe?: boolean }
): string {
  const safeId = themeId.replaceAll('"', '\\"');
  const scopeSelector = `[data-theme="${safeId}"]`;
  const scoped = css
    .replace(/:root(?![\w-])/gu, scopeSelector)
    .replace(/#write(?![\w-])/gu, scopeSelector)
    .replace(/(^|[},;\n]\s*)(?:html|body)(?=\s*[{,])/gmu, `$1${scopeSelector}`);

  if (options?.includePreflightSafe) {
    return `${TAILWIND_PREFLIGHT_SAFE_CSS}\n${scoped}`;
  }
  return scoped;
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
