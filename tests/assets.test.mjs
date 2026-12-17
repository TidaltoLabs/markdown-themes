import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { BUILTIN_THEME_IDS } from "../packages/markdown-themes/dist/index.js";
import {
  getBuiltinThemesRoot,
  loadBuiltinThemes,
  resolveThemeFile
} from "../packages/markdown-themes/dist/node.js";

const packagesRoot = fileURLToPath(new URL("../packages", import.meta.url));
const assetsRoot = join(packagesRoot, "markdown-theme-assets");
const themesRoot = getBuiltinThemesRoot();

test("15 套内置主题保持 ID、清单、许可与共享字体资源完整性", async () => {
  const dirs = (await readdir(themesRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(dirs, ["enterprise-red-simple", "formal-feasibility", "formal-regulation", "formal-report", "github", "gov-red-letter", "gov-red-standard", "pixyll", "red-briefing", "slate", "tender-blind", "tender-business-blue", "tender-classic", "typora-like", "whitey"]);

  for (const dirName of dirs) {
    const directory = join(themesRoot, dirName);
    const manifest = JSON.parse(await readFile(join(directory, "theme.json"), "utf8"));
    assert.ok((await stat(join(directory, manifest.entry))).isFile());
    if (manifest.id.startsWith("typora-") && manifest.id !== "typora-like") {
      assert.match(await readFile(join(directory, "NOTICE.md"), "utf8"), /第三方/u);
    }
    for (const face of manifest.docxFonts?.faces ?? []) {
      const shared = face.source.startsWith("theme-shared:");
      await resolveThemeFile(
        shared ? assetsRoot : directory,
        shared ? face.source.slice("theme-shared:".length) : face.source
      );
    }
  }

  const engine = await loadBuiltinThemes();
  assert.deepEqual(engine.list().map((item) => item.id).sort(), [...BUILTIN_THEME_IDS]);
  for (const id of BUILTIN_THEME_IDS) {
    assert.ok((await engine.getCss(id)).length > 20, id);
    assert.ok((await engine.getScopedCss(id, { includePreflightSafe: true })).includes(`[data-theme="${id}"]`), id);
  }
});
