import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { readThemeCss, resolveThemeFile } from "../src/node.js";

it("通过实际文件与符号链接守住主题目录边界", async () => {
  const root = await mkdtemp(join(tmpdir(), "tidalto-theme-"));
  try {
    const child = join(root, "asset");
    await mkdir(child);
    await writeFile(join(child, "local.css"), "p{}", "utf8");
    await writeFile(join(root, "outer.css"), "p{}", "utf8");
    await symlink(join(root, "outer.css"), join(child, "link.css"));
    await expect(readThemeCss(child, "./local.css")).resolves.toBe("p{}");
    await expect(resolveThemeFile(child, "local.css")).resolves.toBe(await realpath(join(child, "local.css")));
    await expect(resolveThemeFile(child, ".")).rejects.toThrow("主题资源不是文件");
    await expect(resolveThemeFile(child, "link.css")).rejects.toThrow("符号链接越界");
    await expect(resolveThemeFile(child, "../outer.css")).rejects.toThrow("路径不安全");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
