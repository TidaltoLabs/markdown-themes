import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { dirname } from "node:path";
import { createThemeEngine } from "@tidaltolabs/markdown-themes-engine";
import { readThemeCss } from "@tidaltolabs/markdown-themes-engine/node";
import { markdownItTheme } from "@tidaltolabs/markdown-themes-engine/markdown-it";
assert.equal(typeof markdownItTheme, "function");
const require = createRequire(import.meta.url);
const engine = createThemeEngine();
for (const name of process.argv.slice(2).filter(name => name.startsWith("markdown-theme-") && name !== "markdown-theme-assets")) {
  const path = require.resolve("@tidaltolabs/" + name + "/theme.json");
  engine.register({ manifest: require(path), sharedAssets: true,
    readCss: file => readThemeCss(dirname(path), file),
    assetUrl: (id, file) => "/theme/" + id + "/" + file });
}
assert.equal(engine.list().length, 14);
for (const { id } of engine.list()) assert.ok((await engine.getCss(id)).length > 20);
assert.ok(require.resolve("@tidaltolabs/markdown-theme-assets/official-fonts/fonts.css"));
