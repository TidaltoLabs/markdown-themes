/* 由 scripts/generate-esm-themes.mjs 自动生成，请勿手工修改 */
import type { BuiltinThemeId, BuiltinThemeModule } from "../../schema.js";
import { enterpriseRedSimpleTheme } from "./enterprise-red-simple.js";
import { formalFeasibilityTheme } from "./formal-feasibility.js";
import { formalRegulationTheme } from "./formal-regulation.js";
import { formalReportTheme } from "./formal-report.js";
import { govRedLetterTheme } from "./gov-red-letter.js";
import { govRedStandardTheme } from "./gov-red-standard.js";
import { redBriefingTheme } from "./red-briefing.js";
import { slateTheme } from "./slate.js";
import { tenderBlindTheme } from "./tender-blind.js";
import { tenderBusinessBlueTheme } from "./tender-business-blue.js";
import { tenderClassicTheme } from "./tender-classic.js";
import { typoraGithubTheme } from "./typora-github.js";
import { typoraLikeTheme } from "./typora-like.js";
import { typoraPixyllTheme } from "./typora-pixyll.js";
import { typoraWhiteyTheme } from "./typora-whitey.js";

/** 全部 15 套官方内置主题纯 ESM 映射表 */
export const BUILTIN_THEMES: Record<BuiltinThemeId, BuiltinThemeModule> = {
  "enterprise-red-simple": enterpriseRedSimpleTheme,
  "formal-feasibility": formalFeasibilityTheme,
  "formal-regulation": formalRegulationTheme,
  "formal-report": formalReportTheme,
  "gov-red-letter": govRedLetterTheme,
  "gov-red-standard": govRedStandardTheme,
  "red-briefing": redBriefingTheme,
  "slate": slateTheme,
  "tender-blind": tenderBlindTheme,
  "tender-business-blue": tenderBusinessBlueTheme,
  "tender-classic": tenderClassicTheme,
  "typora-github": typoraGithubTheme,
  "typora-like": typoraLikeTheme,
  "typora-pixyll": typoraPixyllTheme,
  "typora-whitey": typoraWhiteyTheme
};

export {
  enterpriseRedSimpleTheme,
  formalFeasibilityTheme,
  formalRegulationTheme,
  formalReportTheme,
  govRedLetterTheme,
  govRedStandardTheme,
  redBriefingTheme,
  slateTheme,
  tenderBlindTheme,
  tenderBusinessBlueTheme,
  tenderClassicTheme,
  typoraGithubTheme,
  typoraLikeTheme,
  typoraPixyllTheme,
  typoraWhiteyTheme
};

/**
 * 按 ID 获取内置主题纯 ESM 模块对象；不存在时抛出明确异常。
 */
export function getBuiltinTheme(id: string): BuiltinThemeModule {
  const mod = (BUILTIN_THEMES as Record<string, BuiltinThemeModule | undefined>)[id];
  if (!mod) {
    throw new Error(`未知主题：${id}`);
  }
  return mod;
}
