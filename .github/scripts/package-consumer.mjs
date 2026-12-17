import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { BUILTIN_THEME_IDS, scopeCssToDataTheme } from "@tidaltolabs/markdown-themes";
import { loadBuiltinThemes } from "@tidaltolabs/markdown-themes/node";
import { markdownItTheme } from "@tidaltolabs/markdown-themes/markdown-it";
import { mountTheme } from "@tidaltolabs/markdown-themes/browser";
import { BUILTIN_THEMES, getBuiltinTheme } from "@tidaltolabs/markdown-themes/themes";
import { slateTheme } from "@tidaltolabs/markdown-themes/themes/slate";
import { formalFeasibilityTheme } from "@tidaltolabs/markdown-themes/themes/formal-feasibility";

assert.equal(typeof markdownItTheme, "function");
assert.equal(typeof scopeCssToDataTheme, "function");
assert.equal(typeof mountTheme, "function");
assert.equal(Object.keys(BUILTIN_THEMES).length, BUILTIN_THEME_IDS.length);
assert.equal(getBuiltinTheme("slate").id, slateTheme.id);
assert.equal(formalFeasibilityTheme.id, "formal-feasibility");
assert.ok(!slateTheme.css.includes(".md-theme-write"));
const require = createRequire(import.meta.url);
const engine = await loadBuiltinThemes();
assert.equal(engine.list().length, BUILTIN_THEME_IDS.length);
for (const { id } of engine.list()) {
  assert.ok((await engine.getCss(id)).length > 20, id);
  assert.ok((await engine.getScopedCss(id, { includePreflightSafe: true })).includes(`[data-theme="${id}"]`));
}
assert.ok(require.resolve("@tidaltolabs/markdown-theme-assets/official-fonts/fonts.css"));
assert.ok(require.resolve("@tidaltolabs/markdown-themes/themes/slate/theme.css"));
