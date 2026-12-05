import { readFile, realpath, stat } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { normalizeThemePath } from "./styles.js";

function inDirectory(directory: string, path: string): boolean {
  const local = relative(directory, path);
  return local !== ".." && !local.startsWith(`..${sep}`) && !isAbsolute(local);
}

export async function resolveThemeFile(directory: string, relativePath: string): Promise<string> {
  const path = normalizeThemePath(relativePath);
  const trusted = await realpath(directory);
  const actual = await realpath(resolve(trusted, path));
  if (!inDirectory(trusted, actual)) throw new Error("主题资源符号链接越界");
  if (!(await stat(actual)).isFile()) throw new Error("主题资源不是文件");
  return actual;
}

export async function readThemeCss(directory: string, path: string): Promise<string> {
  return readFile(await resolveThemeFile(directory, path), "utf8");
}
