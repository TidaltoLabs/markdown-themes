import { readdir, readFile, realpath, stat } from "node:fs/promises";
import { extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createThemeEngine, type ThemeEngine } from "./index.js";
import { parseThemeManifest, type ThemeManifest } from "./schema.js";
import { normalizeThemePath } from "./styles.js";

const THEME_ASSET_MIME_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".json": "application/json; charset=utf-8"
};

function inDirectory(directory: string, path: string): boolean {
  const local = relative(directory, path);
  return local !== ".." && !local.startsWith(`..${sep}`) && !isAbsolute(local);
}

/**
 * 解析并安全校验主题目录内静态文件真实路径，防止符号链接越界读取。
 */
export async function resolveThemeFile(directory: string, relativePath: string): Promise<string> {
  const safePath = normalizeThemePath(relativePath);
  if (!safePath) throw new Error("主题资源路径不能为空");
  const trusted = await realpath(directory);
  const actual = await realpath(resolve(trusted, safePath));
  if (!inDirectory(trusted, actual)) throw new Error("主题资源符号链接越界");
  if (!(await stat(actual)).isFile()) throw new Error("主题资源不是文件");
  return actual;
}

/**
 * 按文件扩展名推断主题静态资源 MIME 类型（未知扩展名返回 `application/octet-stream`）。
 */
export function getThemeAssetContentType(filePath: string): string {
  const ext = extname(filePath).toLowerCase();
  return THEME_ASSET_MIME_TYPES[ext] ?? "application/octet-stream";
}

/**
 * 安全读取主题目录内的任意受控静态资源（含内容 Buffer、MIME 类型与解析后的绝对路径）。
 */
export async function readThemeAsset(
  directory: string,
  relativePath: string
): Promise<{ content: Buffer; contentType: string; filePath: string }> {
  const filePath = await resolveThemeFile(directory, relativePath);
  const content = await readFile(filePath);
  return {
    content,
    contentType: getThemeAssetContentType(filePath),
    filePath
  };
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

export interface LoadThemesOptions {
  /** 复用的目标主题引擎实例，未传则创建新实例 */
  engine?: ThemeEngine<ThemeManifest>;
  /** 静态资源 URL 构造函数 */
  assetUrl?: (themeId: string, path: string) => string;
  /** 可选自定义内置主题根目录（供桌面打包态或测试覆写，缺省使用包内置目录） */
  bundledRoot?: string | undefined;
}

export interface LoadLocalThemesOptions extends LoadThemesOptions {
  /** 是否允许覆盖同名内置/已注册主题，默认 true */
  override?: boolean;
  /** 本地主题是否允许引用内置共享资源（`theme-shared:`），默认 false（防止不可信本地主题越权读取） */
  sharedAssets?: boolean;
}

/**
 * 一键扫描并注册全部内置主题到指定（或新建）主题引擎实例（自动跳过 `_` 开头的共享资源目录）。
 */
export async function loadBuiltinThemes(options?: LoadThemesOptions): Promise<ThemeEngine<ThemeManifest>> {
  const engine = options?.engine ?? createThemeEngine<ThemeManifest>();
  const assetUrl = options?.assetUrl ?? ((themeId, path) => `/themes/${themeId}/${path}`);
  const customRoot = options?.bundledRoot?.trim();
  const root = customRoot || getBuiltinThemesRoot();
  const entries = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort();

  for (const dirName of entries) {
    const themeDir = join(root, dirName);
    let manifestPath: string;
    try {
      manifestPath = await resolveThemeFile(themeDir, "theme.json");
    } catch (error) {
      if (customRoot && (error as NodeJS.ErrnoException).code === "ENOENT") {
        continue;
      }
      throw error;
    }
    const manifest = parseThemeManifest(JSON.parse(await readFile(manifestPath, "utf8")));
    engine.register({
      manifest,
      sharedAssets: true,
      readCss: (file) => readThemeCss(themeDir, file),
      assetUrl
    });
  }
  return engine;
}

/**
 * 扫描并注册外挂本地主题目录（含严格 `realpath` 与目录越界防护），
 * 默认 `override: true` 支持覆盖同名内置主题，默认 `sharedAssets: false` 禁止引用内置共享资源。
 */
export async function loadLocalThemes(
  localThemesDir: string,
  options?: LoadLocalThemesOptions
): Promise<ThemeEngine<ThemeManifest>> {
  const engine = options?.engine ?? createThemeEngine<ThemeManifest>();
  const assetUrl = options?.assetUrl ?? ((themeId, path) => `/themes/${themeId}/${path}`);
  const override = options?.override ?? true;
  const sharedAssets = options?.sharedAssets ?? false;
  let trustedRoot: string;
  let dirEntries;
  try {
    trustedRoot = await realpath(localThemesDir);
    dirEntries = await readdir(trustedRoot, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return engine;
    }
    throw error;
  }

  const candidates = dirEntries
    .filter((entry) => entry.isDirectory() || entry.isSymbolicLink())
    .map((entry) => entry.name)
    .sort();

  for (const dirName of candidates) {
    const rawThemeDir = join(trustedRoot, dirName);
    let actualThemeDir: string;
    try {
      actualThemeDir = await realpath(rawThemeDir);
    } catch {
      continue;
    }
    // 严格拦截指向根目录之外或指向根目录自身的符号链接子目录
    if (actualThemeDir === trustedRoot || !inDirectory(trustedRoot, actualThemeDir)) {
      throw new Error(`本地主题目录符号链接越界：${dirName}`);
    }
    if (!(await stat(actualThemeDir)).isDirectory()) {
      continue;
    }
    let manifestPath: string;
    try {
      manifestPath = await resolveThemeFile(actualThemeDir, "theme.json");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        continue;
      }
      throw error;
    }
    const manifest = parseThemeManifest(JSON.parse(await readFile(manifestPath, "utf8")));
    engine.register(
      {
        manifest,
        sharedAssets,
        readCss: (file) => readThemeCss(actualThemeDir, file),
        assetUrl
      },
      { override }
    );
  }
  return engine;
}
