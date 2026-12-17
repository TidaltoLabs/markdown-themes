import { readdir, readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createThemeEngine, type ThemeEngine } from "./index.js";
import { parseThemeManifest, type ThemeManifest } from "./schema.js";
import { normalizeThemePath } from "./styles.js";

function inDirectory(directory: string, path: string): boolean {
  const local = relative(directory, path);
  return local !== ".." && !local.startsWith(`..${sep}`) && !isAbsolute(local);
}

/**
 * 解析并安全校验主题目录内静态文件真实路径，防止符号链接越界读取。
 */
export async function resolveThemeFile(directory: string, relativePath: string): Promise<string> {
  const safePath = normalizeThemePath(relativePath);
  const trusted = await realpath(directory);
  const actual = await realpath(resolve(trusted, safePath));
  if (!inDirectory(trusted, actual)) throw new Error("主题资源符号链接越界");
  if (!(await stat(actual)).isFile()) throw new Error("主题资源不是文件");
  return actual;
}

/**
 * 安全读取主题目录内的 CSS 文件。
 */
export async function readThemeCss(directory: string, path: string): Promise<string> {
  return readFile(await resolveThemeFile(directory, path), "utf8");
}

/**
 * 获取 `@tidaltolabs/markdown-themes` 内置主题根目录绝对路径。
 */
export function getBuiltinThemesRoot(): string {
  return fileURLToPath(new URL("../themes", import.meta.url));
}

/**
 * 一键扫描并注册全部 15 套内置主题到指定（或新建）主题引擎实例。
 */
export async function loadBuiltinThemes(options?: {
  engine?: ThemeEngine<ThemeManifest>;
  assetUrl?: (themeId: string, path: string) => string;
}): Promise<ThemeEngine<ThemeManifest>> {
  const engine = options?.engine ?? createThemeEngine<ThemeManifest>();
  const assetUrl = options?.assetUrl ?? ((themeId, path) => `/themes/${themeId}/${path}`);
  const root = getBuiltinThemesRoot();
  const entries = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const dirName of entries) {
    const themeDir = join(root, dirName);
    const manifest = parseThemeManifest(JSON.parse(await readFile(join(themeDir, "theme.json"), "utf8")));
    engine.register({
      manifest,
      sharedAssets: true,
      readCss: (file) => readThemeCss(themeDir, file),
      assetUrl
    });
  }
  return engine;
}
