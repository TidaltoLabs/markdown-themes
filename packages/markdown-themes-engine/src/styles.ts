export interface ThemeManifest {
  manifestVersion: number;
  id: string;
  entry: string;
  base?: string | undefined;
  print?: string | undefined;
}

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

export function normalizeThemePath(path: string): string {
  const normalized = path.replaceAll("\\", "/");
  const parts = normalized.split("/");
  if (normalized.startsWith("/") || normalized.includes("\0") ||
      /^[a-z][a-z0-9+.-]*:/iu.test(normalized) || parts.includes("..")) {
    throw new Error(`主题 CSS 路径不安全：${path}`);
  }
  return parts.filter(part => part !== "" && part !== ".").join("/");
}

function rewriteUrls(css: string, directory: string, definition: ThemeDefinition): string {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/giu,
    (match, _quote: string, rawValue: string) => {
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
    /^\s*@include-when-export\s+url\([^;\r\n]+;\s*$/gimu, ""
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
  return Promise.all(files.map(path => resolveCssFile(definition, path, [])));
}
