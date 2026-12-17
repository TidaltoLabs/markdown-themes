import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const pkgRoot = fileURLToPath(new URL("..", import.meta.url));
const themesDir = join(pkgRoot, "themes");
const outDir = join(pkgRoot, "src", "generated", "themes");

function toCamelCase(id) {
  return id.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}

function stripExportDirectives(css) {
  return css.replace(/^\s*@include-when-export\s+url\([^;\r\n]+;\s*$/gimu, "").trim();
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const dirs = readdirSync(themesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const items = [];
for (const dirName of dirs) {
  const dir = join(themesDir, dirName);
  const manifest = JSON.parse(readFileSync(join(dir, "theme.json"), "utf8"));
  const id = manifest.id;
  const baseCss = manifest.base ? stripExportDirectives(readFileSync(join(dir, manifest.base), "utf8")) : "";
  const themeCss = stripExportDirectives(readFileSync(join(dir, manifest.entry), "utf8"));
  const printCss = manifest.print ? stripExportDirectives(readFileSync(join(dir, manifest.print), "utf8")) : "";
  const css = [baseCss, themeCss, printCss].filter(Boolean).join("\n");
  const varName = `${toCamelCase(id)}Theme`;
  items.push({ id, varName });

  const moduleSource = `/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeModule } from "../../schema.js";

/** 内置主题 \`${id}\` 的纯 ESM 模块对象（零 ?raw 依赖） */
export const ${varName}: BuiltinThemeModule = {
  id: ${JSON.stringify(id)},
  manifest: ${JSON.stringify(manifest, null, 2)} as BuiltinThemeModule["manifest"],
  baseCss: ${JSON.stringify(baseCss)},
  themeCss: ${JSON.stringify(themeCss)},
  printCss: ${JSON.stringify(printCss)},
  css: ${JSON.stringify(css)}
};

export const theme = ${varName};
export default ${varName};
`;
  writeFileSync(join(outDir, `${id}.ts`), moduleSource, "utf8");
}

items.sort((a, b) => a.id.localeCompare(b.id));

const imports = items.map((item) => `import { ${item.varName} } from "./${item.id}.js";`).join("\n");
const entries = items.map((item) => `  ${JSON.stringify(item.id)}: ${item.varName}`).join(",\n");
const reexports = items.map((item) => `  ${item.varName}`).join(",\n");

const indexSource = `/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeId, BuiltinThemeModule } from "../../schema.js";
${imports}

/** 全部 15 套官方内置主题纯 ESM 映射表 */
export const BUILTIN_THEMES: Record<BuiltinThemeId, BuiltinThemeModule> = {
${entries}
};

export {
${reexports}
};

/**
 * 按 ID 获取内置主题纯 ESM 模块对象；不存在时抛出明确异常。
 */
export function getBuiltinTheme(id: string): BuiltinThemeModule {
  const mod = (BUILTIN_THEMES as Record<string, BuiltinThemeModule | undefined>)[id];
  if (!mod) {
    throw new Error(\`未知主题：\${id}\`);
  }
  return mod;
}
`;
writeFileSync(join(outDir, "index.ts"), indexSource, "utf8");
console.log(`Generated ${items.length} ESM builtin themes in ${outDir}`);
