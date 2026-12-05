import { normalizeThemePath, resolveThemeLayers, type ThemeDefinition, type ThemeManifest } from "./styles.js";

export { resolveThemeLayers };
export type { ThemeDefinition, ThemeManifest };

export function createThemeEngine<Manifest extends ThemeManifest = ThemeManifest>() {
  const definitions = new Map<string, ThemeDefinition<Manifest>>();
  let defaultId: string | undefined;

  function resolve(id = defaultId): ThemeDefinition<Manifest> {
    const definition = id ? definitions.get(id) : undefined;
    if (!definition) throw new Error(id ? `未知主题：${id}` : "没有已注册的主题");
    return definition;
  }

  return {
    register(definition: ThemeDefinition<Manifest>) {
      const { manifest } = definition;
      if (manifest.manifestVersion !== 1 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(manifest.id) ||
          !normalizeThemePath(manifest.entry)) {
        throw new Error("主题清单版本、ID 或入口无效");
      }
      if (definitions.has(manifest.id)) throw new Error(`主题 ID 重复：${manifest.id}`);
      definitions.set(manifest.id, { ...definition, manifest: Object.freeze({ ...manifest }) });
      defaultId ??= manifest.id;
    },
    setDefault(id: string) {
      defaultId = resolve(id).manifest.id;
    },
    resolve,
    list() {
      return Array.from(definitions.values(), definition => definition.manifest);
    },
    async getCss(id?: string) {
      return (await resolveThemeLayers(resolve(id))).filter(Boolean).join("\n");
    }
  };
}
