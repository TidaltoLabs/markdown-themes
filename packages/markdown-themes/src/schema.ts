import { z } from "zod";

/** 全部 15 套官方内置主题 ID 清单 */
export const BUILTIN_THEME_IDS = [
  "enterprise-red-simple",
  "formal-feasibility",
  "formal-regulation",
  "formal-report",
  "gov-red-letter",
  "gov-red-standard",
  "red-briefing",
  "slate",
  "tender-blind",
  "tender-business-blue",
  "tender-classic",
  "typora-github",
  "typora-like",
  "typora-pixyll",
  "typora-whitey"
] as const;

export type BuiltinThemeId = (typeof BUILTIN_THEME_IDS)[number];

/** 主题内嵌 DOCX 字体声明条目 */
export const themeDocxFontFaceSchema = z.object({
  family: z.string().min(1),
  aliases: z.array(z.string().min(1)).optional(),
  source: z.string().min(1),
  weight: z.number().int().min(100).max(900).optional(),
  style: z.enum(["normal", "italic"]).optional(),
  license: z.string().min(1).optional()
});

/** 单一权威主题清单 Zod Schema（统一描述并校验 15 套官方主题与自定义主题） */
export const themeManifestSchema = z
  .object({
    manifestVersion: z.literal(1),
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u, "主题 ID 仅允许小写字母、数字与连字符"),
    entry: z.string().min(1),
    base: z.string().min(1).optional(),
    print: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    version: z.string().min(1).optional(),
    description: z.string().optional(),
    author: z.string().optional(),
    license: z.string().optional(),
    category: z.string().optional(),
    domPreset: z.string().optional(),
    defaultFontSize: z.string().optional(),
    supportedFeatures: z.array(z.string()).optional(),
    compatibleProfiles: z.array(z.string()).optional(),
    pageDefaults: z.record(z.string(), z.unknown()).optional(),
    docxFonts: z
      .object({
        faces: z.array(themeDocxFontFaceSchema)
      })
      .optional(),
    docxStyle: z.record(z.string(), z.unknown()).optional(),
    bundled: z.boolean().optional()
  })
  .passthrough();

export type ThemeManifest = z.infer<typeof themeManifestSchema>;

/** 纯 ESM 导出的内置主题模块契约（消除构建器 ?raw 与测试 Mock 耦合） */
export interface BuiltinThemeModule {
  id: BuiltinThemeId;
  manifest: ThemeManifest;
  baseCss: string;
  themeCss: string;
  printCss: string;
  /** 经清洗组合后的浏览器可用 CSS（包含 baseCss + themeCss + printCss） */
  css: string;
}

/**
 * 校验并解析主题清单 JSON，校验失败时抛出明确错误。
 */
export function parseThemeManifest(raw: unknown): ThemeManifest {
  const parsed = themeManifestSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(`主题清单版本、ID 或入口无效：${parsed.error.issues[0]!.message}`);
  }
  return parsed.data;
}
