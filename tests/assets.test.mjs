import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createThemeEngine } from "../packages/markdown-themes-engine/dist/index.js";
import { readThemeCss, resolveThemeFile } from "../packages/markdown-themes-engine/dist/node.js";

const root = fileURLToPath(new URL("../packages", import.meta.url));
const ids = [
  "enterprise-red-simple", "formal-feasibility", "formal-regulation", "formal-report",
  "gov-red-letter", "gov-red-standard", "red-briefing", "slate", "tender-blind",
  "tender-business-blue", "tender-classic", "typora-github", "typora-like",
  "typora-pixyll", "typora-whitey"
];

test("15 套独立主题保持 ID、清单、引用资源与相应许可", async () => {
  const folders = (await readdir(root)).filter(folder => folder.startsWith("markdown-theme-") && folder !== "markdown-theme-assets");
  const engine = createThemeEngine();
  for (const folder of folders) {
    const directory = join(root, folder);
    const manifest = JSON.parse(await readFile(join(directory, "theme.json"), "utf8"));
    const packageManifest = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
    assert.match(packageManifest.license, /Apache-2.0|SEE LICENSE IN NOTICE/u);
    if (manifest.id.startsWith("typora-") && manifest.id !== "typora-like") {
      assert.match(await readFile(join(directory, "NOTICE.md"), "utf8"), /第三方/u);
    }
    for (const name of packageManifest.files) assert.ok((await stat(join(directory, name))).isFile());
    for (const face of manifest.docxFonts?.faces ?? []) {
      const shared = face.source.startsWith("theme-shared:");
      await resolveThemeFile(shared ? join(root, "markdown-theme-assets") : directory,
        shared ? face.source.slice("theme-shared:".length) : face.source);
    }
    engine.register({
      manifest, sharedAssets: true,
      readCss: path => readThemeCss(directory, path),
      assetUrl: (themeId, path) => `/themes/${themeId}/${path}`
    });
  }
  assert.deepEqual(engine.list().map(item => item.id).sort(), ids);
  for (const id of ids) assert.ok((await engine.getCss(id)).length > 20, id);
});
