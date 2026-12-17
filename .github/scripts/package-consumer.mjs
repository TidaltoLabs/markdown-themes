import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { BUILTIN_THEME_IDS, scopeCssToDataTheme } from "@tidaltolabs/markdown-themes";
import { loadBuiltinThemes } from "@tidaltolabs/markdown-themes/node";
import { markdownItTheme } from "@tidaltolabs/markdown-themes/markdown-it";

assert.equal(typeof markdownItTheme, "function");
assert.equal(typeof scopeCssToDataTheme, "function");
const require = createRequire(import.meta.url);
const engine = await loadBuiltinThemes();
assert.equal(engine.list().length, BUILTIN_THEME_IDS.length);
for (const { id } of engine.list()) {
  assert.ok((await engine.getCss(id)).length > 20, id);
  assert.ok((await engine.getScopedCss(id, { includePreflightSafe: true })).includes(`[data-theme="${id}"]`));
}
assert.ok(require.resolve("@tidaltolabs/markdown-theme-assets/official-fonts/fonts.css"));
