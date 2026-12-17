import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUILTIN_THEME_IDS, createThemeEngine } from "../src/index.js";
import {
  getBuiltinThemesRoot,
  loadBuiltinThemes,
  readThemeCss,
  resolveThemeFile
} from "../src/node.js";

describe("Node 主题文件读取与内置主题全量注册", () => {
  it("安全解析并拒绝越界符号链接与目录路径", async () => {
    const dir = mkdtempSync(join(tmpdir(), "md-themes-node-"));
    const outside = mkdtempSync(join(tmpdir(), "md-themes-outside-"));
    try {
      mkdirSync(join(dir, "sub"));
      writeFileSync(join(dir, "ok.css"), "body{color:#111}", "utf8");
      writeFileSync(join(outside, "secret.css"), "x", "utf8");
      symlinkSync(join(outside, "secret.css"), join(dir, "escape.css"));

      expect(await readThemeCss(dir, "ok.css")).toBe("body{color:#111}");
      await expect(resolveThemeFile(dir, "escape.css")).rejects.toThrow("符号链接越界");
      await expect(resolveThemeFile(dir, "sub")).rejects.toThrow("不是文件");
    } finally {
      rmSync(dir, { recursive: true, force: true });
      rmSync(outside, { recursive: true, force: true });
    }
  });

  it("一键加载全部 15 套官方内置主题并通过清单校验", async () => {
    expect(getBuiltinThemesRoot().endsWith("themes")).toBe(true);
    const engine1 = await loadBuiltinThemes();
    expect(engine1.list().map((m) => m.id).sort()).toEqual([...BUILTIN_THEME_IDS]);
    expect((await engine1.getCss("gov-red-letter")).includes("/themes/_shared/")).toBe(true);
    const customEngine = createThemeEngine();
    await loadBuiltinThemes({
      engine: customEngine,
      assetUrl: (id, p) => `https://assets.example/${id}/${p}`
    });
    const css = await customEngine.getCss("slate");
    expect(css.length).toBeGreaterThan(20);
  });
});
