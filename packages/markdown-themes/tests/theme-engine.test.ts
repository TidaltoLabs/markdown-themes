import { describe, expect, it } from "vitest";
import MarkdownIt from "markdown-it";
import {
  createThemeEngine,
  resolveThemeLayers,
  type ThemeDefinition,
  type ThemeManifest
} from "../src/index.js";
import { markdownItTheme } from "../src/markdown-it.js";

function theme(
  css: Record<string, string>,
  manifest: Partial<ThemeManifest> = {},
  sharedAssets = false
): ThemeDefinition {
  return {
    manifest: { manifestVersion: 1, id: "sample", entry: "main.css", ...manifest },
    sharedAssets,
    async readCss(path) {
      if (!(path in css)) throw new Error(`文件不存在：${path}`);
      return css[path]!;
    },
    assetUrl: (id, path) => `/themes/${id}/${path}`
  };
}

describe("独立主题注册与 Markdown 入口", () => {
  it("保持默认主题，允许显式选择，并拒绝非法或重复注册", async () => {
    const engine = createThemeEngine();
    expect(() => engine.resolve()).toThrow("没有已注册的主题");
    expect(() => engine.resolve("missing")).toThrow("未知主题：missing");
    for (const manifest of [{ manifestVersion: 2 as const }, { id: "../invalid" }, { entry: "." }]) {
      expect(() =>
        engine.register(theme({}, manifest as Partial<ThemeManifest>))
      ).toThrow("主题清单版本、ID 或入口无效");
    }
    const first = theme({ "main.css": ":root { --c: red; }\n#write p { color: var(--c); }" });
    engine.register(first);
    engine.register(theme({ "main.css": "p { color: blue; }" }, { id: "cool" }));
    expect(() => engine.register(first)).toThrow("主题 ID 重复");
    expect(engine.list().map((item) => item.id)).toEqual(["sample", "cool"]);
    await expect(engine.getCss()).resolves.toBe(":root { --c: red; }\n#write p { color: var(--c); }");
    const scoped = await engine.getScopedCss("sample", { includePreflightSafe: true });
    expect(scoped).toContain('[data-theme="sample"] { --c: red; }');
    expect(scoped).toContain("[data-theme] h1");
    engine.setDefault("cool");
    await expect(engine.getCss()).resolves.toBe("p { color: blue; }");
    await expect(engine.getCss("sample")).resolves.toBe(":root { --c: red; }\n#write p { color: var(--c); }");
  });

  it("主题和容器属性按当前渲染选择，属性值由 Markdown 转义", () => {
    const engine = createThemeEngine();
    engine.register(theme({ "main.css": "" }));
    engine.register(theme({}, { id: "other" }));
    const markdown = MarkdownIt().use(markdownItTheme, engine);
    expect(markdown.render("# 标题")).toContain('<article id="write" data-theme="sample">');
    expect(markdown.render("正文", { themeId: "other" })).toContain('data-theme="other"');
    const custom = MarkdownIt().use(markdownItTheme, { ...engine, containerId: 'a"b' });
    expect(custom.render("正文")).toContain('id="a&quot;b"');
  });
});

describe("主题 CSS 与资源边界", () => {
  it("按基础、正文与打印排序，展开本地导入并保留数据及锚点", async () => {
    const definition = theme(
      {
        "base.css": 'p { mask:url(#fx); background:url("data:image/png;base64,x"); }',
        "css/main.css":
          '@import "nested.css";\np{background:url("./pic.svg")}\n@include-when-export url("preview.css");',
        "css/nested.css": 'p{background:url("theme-shared:official-fonts/x.woff2")}',
        "print.css": "@media print { p{} }"
      },
      { base: "base.css", entry: "css/main.css", print: "print.css" },
      true
    );
    await expect(resolveThemeLayers(definition)).resolves.toEqual([
      'p { mask:url(#fx); background:url("data:image/png;base64,x"); }',
      'p{background:url("/themes/_shared/official-fonts/x.woff2")}\np{background:url("/themes/sample/css/pic.svg")}\n',
      "@media print { p{} }"
    ]);
  });

  it.each(["/etc.css", "C:/file.css", "../above.css", "x\0.css"])(
    "拒绝越界或无效的主题路径 %s",
    async (entry) => {
      await expect(resolveThemeLayers(theme({}, { entry }))).rejects.toThrow("主题 CSS 路径不安全");
    }
  );

  it.each([
    ["p{background:url(/shared/icon.png)}", "不允许的外部资源"],
    ["p{background:url(https://example.invalid/a.svg)}", "不允许的外部资源"],
    ["p{background:url(theme-shared:font.woff2)}", "本地主题不能引用内置共享资源"],
    ['@import url("main.css");', "存在循环引用"],
    ['@import "print.css" print;', "不支持的 CSS @import"],
    ['@import "\\missing.css";', "主题 CSS 路径不安全"],
    ['@import "missing.css";', "文件不存在"]
  ])("检测非法 CSS 或缺少资源 %s", async (css, message) => {
    await expect(resolveThemeLayers(theme({ "main.css": css }))).rejects.toThrow(message);
  });

  it("拒绝空共享路径和超过深度的导入", async () => {
    await expect(
      resolveThemeLayers(theme({ "main.css": "p{background:url(theme-shared:.)}" }, {}, true))
    ).rejects.toThrow("共享资源路径不能为空");
    const css = Object.fromEntries(
      Array.from({ length: 9 }, (_, index) => [`${index}.css`, `@import '${index + 1}.css';`])
    );
    await expect(resolveThemeLayers(theme(css, { entry: "0.css" }))).rejects.toThrow("导入层级超过 8 层");
  });
});
