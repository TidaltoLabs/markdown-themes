import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createThemeEngine } from "../src/index.js";
import {
  clearMountedThemeStyleCache,
  mountThemeStyle,
  scopeCssToDataTheme as browserScopeCss,
  type ThemeStyleDocumentLike,
  type ThemeStyleElementLike
} from "../src/browser.js";
import {
  getThemeAssetContentType,
  loadBuiltinThemes,
  loadLocalThemes,
  readThemeAsset
} from "../src/node.js";
import * as stylesEntry from "../src/styles.js";

function createFakeDocument(): ThemeStyleDocumentLike {
  const nodes: ThemeStyleElementLike[] = [];
  const head = {
    get firstChild() {
      return nodes[0] ?? null;
    },
    insertBefore(node: ThemeStyleElementLike, before: ThemeStyleElementLike | null) {
      const idx = before ? nodes.indexOf(before) : -1;
      if (idx === -1) nodes.push(node);
      else nodes.splice(idx, 0, node);
      return node;
    },
    appendChild(node: ThemeStyleElementLike) {
      nodes.push(node);
      return node;
    }
  };
  return {
    head,
    createElement() {
      const attrs = new Map<string, string>();
      const el: ThemeStyleElementLike = {
        textContent: "",
        setAttribute(name, value) {
          attrs.set(name, value);
        },
        getAttribute(name) {
          return attrs.get(name) ?? null;
        },
        remove() {
          const idx = nodes.indexOf(el);
          if (idx !== -1) nodes.splice(idx, 1);
        }
      };
      return el;
    },
    querySelectorAll(selector) {
      const attrMatch = /^style\[([^=\]]+)(?:="([^"]*)")?\]$/u.exec(selector);
      if (!attrMatch) return [];
      const [, attr, expected] = attrMatch;
      return nodes.filter((node) => {
        const actual = node.getAttribute(attr);
        return expected === undefined ? actual !== null : actual === expected;
      });
    }
  };
}

describe("markdown-themes v0.8.0 增强", () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    clearMountedThemeStyleCache();
    vi.restoreAllMocks();
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  it("ThemeEngine.register 默认拒绝重复 ID，override: true 允许覆盖", async () => {
    const engine = createThemeEngine();
    const manifest = {
      manifestVersion: 1 as const,
      id: "custom-a",
      name: "原版",
      version: "0.1.0",
      entry: "theme.css",
      description: "测试主题"
    };
    engine.register({
      manifest,
      sharedAssets: false,
      readCss: async () => "#write { color: #111; }",
      assetUrl: (id, p) => `/t/${id}/${p}`
    });
    expect(() =>
      engine.register({
        manifest,
        sharedAssets: false,
        readCss: async () => "#write { color: #222; }",
        assetUrl: (id, p) => `/t/${id}/${p}`
      })
    ).toThrow(/主题 ID 重复/);

    engine.register(
      {
        manifest: { ...manifest, name: "覆盖版" },
        sharedAssets: false,
        readCss: async () => "#write { color: #222; }",
        assetUrl: (id, p) => `/t/${id}/${p}`
      },
      { override: true }
    );
    expect(engine.resolve("custom-a").manifest.name).toBe("覆盖版");
    expect(await engine.getCss("custom-a")).toContain("#222");
  });

  it("loadLocalThemes 支持覆盖内置主题、禁止引用 sharedAssets 并拦截符号链接越界", async () => {
    const root = await mkdtemp(join(tmpdir(), "md-themes-local-"));
    const outside = await mkdtemp(join(tmpdir(), "md-themes-outside-"));
    tempDirs.push(root, outside);

    const slateDir = join(root, "slate");
    await mkdir(slateDir, { recursive: true });
    await writeFile(
      join(slateDir, "theme.json"),
      JSON.stringify({
        manifestVersion: 1,
        id: "slate",
        name: "本地覆盖 Slate",
        version: "0.8.0",
        entry: "theme.css",
        description: "本地覆盖主题"
      })
    );
    await writeFile(join(slateDir, "theme.css"), "#write { color: #123456; }");
    await writeFile(join(slateDir, "font.woff2"), Buffer.from("fake-woff2"));

    const sharedBadDir = join(root, "bad-shared");
    await mkdir(sharedBadDir, { recursive: true });
    await writeFile(
      join(sharedBadDir, "theme.json"),
      JSON.stringify({
        manifestVersion: 1,
        id: "bad-shared",
        name: "越权共享引用",
        version: "0.8.0",
        entry: "theme.css",
        description: "测试禁止 theme-shared"
      })
    );
    await writeFile(
      join(sharedBadDir, "theme.css"),
      '@font-face { font-family: X; src: url("theme-shared:fonts/x.woff2"); }'
    );

    const engine = await loadBuiltinThemes();
    await loadLocalThemes(root, { engine });

    expect(engine.resolve("slate").manifest.name).toBe("本地覆盖 Slate");
    expect(await engine.getCss("slate")).toContain("#123456");
    await expect(engine.getCss("bad-shared")).rejects.toThrow(/本地主题不能引用内置共享资源/);

    // readThemeAsset & MIME 识别
    const asset = await readThemeAsset(slateDir, "font.woff2");
    expect(asset.contentType).toBe("font/woff2");
    expect(asset.content.toString()).toBe("fake-woff2");
    expect(getThemeAssetContentType("demo.UNKNOWN")).toBe("application/octet-stream");
    expect(getThemeAssetContentType("a.CSS")).toBe("text/css; charset=utf-8");

    // 符号链接子目录越界拦截
    const evilLink = join(root, "evil-link");
    await symlink(outside, evilLink);
    await expect(loadLocalThemes(root)).rejects.toThrow(/符号链接越界/);

    // 不存在的目录直接安全返回空引擎；非 ENOENT 错误透传
    const emptyEngine = await loadLocalThemes(join(root, "non-existent"));
    expect(emptyEngine.list()).toHaveLength(0);
    const plainFile = join(root, "plain.txt");
    await writeFile(plainFile, "hello");
    await expect(loadLocalThemes(plainFile)).rejects.toThrow();

    // 覆盖 resolveThemeFile 空路径、缺失 theme.json、悬空链接、目录内文件符号链接及默认 assetUrl
    await expect(readThemeAsset(slateDir, "")).rejects.toThrow(/主题资源路径不能为空/);
    const noManifestDir = join(root, "empty-theme-dir");
    await mkdir(noManifestDir, { recursive: true });
    await symlink(plainFile, join(root, "file-link"));
    await symlink(join(root, "missing-target"), join(root, "dangling-link"));
    const cleanRoot = await mkdtemp(join(tmpdir(), "md-themes-clean-"));
    tempDirs.push(cleanRoot);
    await mkdir(join(cleanRoot, "no-manifest"), { recursive: true });
    await writeFile(join(cleanRoot, "note.txt"), "x");
    await symlink(join(cleanRoot, "note.txt"), join(cleanRoot, "note-link"));
    await symlink(join(cleanRoot, "gone"), join(cleanRoot, "dangling"));
    const okDir = join(cleanRoot, "ok-theme");
    await mkdir(okDir, { recursive: true });
    await writeFile(
      join(okDir, "theme.json"),
      JSON.stringify({
        manifestVersion: 1,
        id: "ok-theme",
        name: "OK",
        version: "0.8.0",
        entry: "theme.css"
      })
    );
    await writeFile(join(okDir, "theme.css"), '#write { background: url("./bg.png"); }');
    const defaultLocalEngine = await loadLocalThemes(cleanRoot);
    expect(await defaultLocalEngine.getCss("ok-theme")).toContain('/themes/ok-theme/bg.png');
    await expect(loadLocalThemes(root, { engine: createThemeEngine() })).rejects.toThrow(/符号链接越界/);
    const manifestLinkBad = await mkdtemp(join(tmpdir(), "md-themes-badmf-"));
    tempDirs.push(manifestLinkBad);
    const badSub = join(manifestLinkBad, "sub");
    await mkdir(badSub, { recursive: true });
    const outsideMf = join(outside, "evil-theme.json");
    await writeFile(outsideMf, "{}");
    await symlink(outsideMf, join(badSub, "theme.json"));
    await expect(loadLocalThemes(manifestLinkBad)).rejects.toThrow(/符号链接越界/);
  });

  it("./styles 零 zod 依赖导出且 ./browser 对齐重导出", () => {
    expect(typeof stylesEntry.scopeCssToDataTheme).toBe("function");
    expect(typeof stylesEntry.resolveBrowserFontUrls).toBe("function");
    expect(typeof stylesEntry.normalizeThemePath).toBe("function");
    expect(stylesEntry.scopeCssToDataTheme).toBe(browserScopeCss);
  });

  it("mountThemeStyle 对相同输入启用模块级缓存短路，并支持 LRU 淘汰", () => {
    const doc = createFakeDocument();
    const css = "#write h1 { color: #333; }\n#write p { line-height: 1.7; }";
    const first = mountThemeStyle("slate", { css, document: doc });
    const second = mountThemeStyle("slate", { css, document: doc, group: "second-group" });
    expect(second.css).toBe(first.css);
    expect(second.css).toContain('[data-theme="slate"] h1');

    // 验证相同 rawCss 且不同 extraCss 不会串缓存
    const withExtra = mountThemeStyle("slate", {
      css,
      extraCss: ".md-custom { display: block; }",
      document: doc,
      group: "third-group"
    });
    expect(withExtra.css).toContain(".md-custom { display: block; }");
    expect(withExtra.css).not.toBe(first.css);

    // 触发超过 128 条的 LRU 上限淘汰分支
    for (let i = 0; i < 132; i += 1) {
      mountThemeStyle("slate", {
        css: `#write p { --idx: ${i}; }`,
        document: doc,
        group: "lru-group"
      });
    }

    // 验证清空缓存后仍可正常重算
    clearMountedThemeStyleCache();
    const afterClear = mountThemeStyle("slate", { css, document: doc });
    expect(afterClear.css).toBe(first.css);
  });
});
