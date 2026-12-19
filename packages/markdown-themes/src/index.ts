import {
  BUILTIN_THEME_IDS,
  parseThemeManifest,
  themeDocxFontFaceSchema,
  themeManifestSchema,
  type BuiltinThemeId,
  type BuiltinThemeModule,
  type ThemeManifest
} from "./schema.js";
import {
  normalizeThemePath,
  resolveBrowserFontUrls,
  resolveThemeLayers,
  scopeCssToDataTheme,
  TAILWIND_PREFLIGHT_SAFE_CSS,
  type ThemeDefinition
} from "./styles.js";

export {
  BUILTIN_THEME_IDS,
  normalizeThemePath,
  parseThemeManifest,
  resolveBrowserFontUrls,
  resolveThemeLayers,
  scopeCssToDataTheme,
  TAILWIND_PREFLIGHT_SAFE_CSS,
  themeDocxFontFaceSchema,
  themeManifestSchema
};
export type { BuiltinThemeId, BuiltinThemeModule, ThemeDefinition, ThemeManifest };

export interface ThemeEngineRegisterOptions {
  /** 是否允许覆盖已注册的同名主题，默认 false（保持重复 ID 抛错兼容） */
  override?: boolean;
}

export interface ThemeEngine<Manifest extends ThemeManifest = ThemeManifest> {
  register(definition: ThemeDefinition<Manifest>, options?: ThemeEngineRegisterOptions): void;
  setDefault(id: string): void;
  resolve(id?: string): ThemeDefinition<Manifest>;
  list(): Manifest[];
  getCss(id?: string): Promise<string>;
  getScopedCss(id?: string, options?: { includePreflightSafe?: boolean }): Promise<string>;
}

/**
 * 创建 Markdown 主题引擎实例。
 */
export function createThemeEngine<Manifest extends ThemeManifest = ThemeManifest>(): ThemeEngine<Manifest> {
  const definitions = new Map<string, ThemeDefinition<Manifest>>();
  let defaultId: string | undefined;

  function resolve(id = defaultId): ThemeDefinition<Manifest> {
    const definition = id ? definitions.get(id) : undefined;
    if (!definition) throw new Error(id ? `未知主题：${id}` : "没有已注册的主题");
    return definition;
  }

  async function getCss(id?: string): Promise<string> {
    return (await resolveThemeLayers(resolve(id))).filter(Boolean).join("\n");
  }

  return {
    register(definition: ThemeDefinition<Manifest>, options?: ThemeEngineRegisterOptions) {
      const validated = parseThemeManifest(definition.manifest);
      if (!normalizeThemePath(validated.entry)) {
        throw new Error("主题清单版本、ID 或入口无效：entry 不能为空");
      }
      if (definitions.has(validated.id) && !options?.override) {
        throw new Error(`主题 ID 重复：${validated.id}`);
      }
      definitions.set(validated.id, {
        ...definition,
        manifest: Object.freeze({ ...definition.manifest }) as Manifest
      });
      defaultId ??= validated.id;
    },
    setDefault(id: string) {
      defaultId = resolve(id).manifest.id;
    },
    resolve,
    list() {
      return Array.from(definitions.values(), (definition) => definition.manifest);
    },
    getCss,
    async getScopedCss(id?: string, options?: { includePreflightSafe?: boolean }) {
      const def = resolve(id);
      const rawCss = (await resolveThemeLayers(def)).filter(Boolean).join("\n");
      return scopeCssToDataTheme(rawCss, def.manifest.id, options);
    }
  };
}
