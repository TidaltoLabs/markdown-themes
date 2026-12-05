import type MarkdownIt from "markdown-it";
import type { ThemeManifest } from "./styles.js";

interface ThemeRenderEnvironment {
  themeId?: string;
}

interface ThemePluginOptions {
  resolve(id?: string): { manifest: ThemeManifest };
  containerId?: string;
}

export function markdownItTheme(markdown: MarkdownIt, options: ThemePluginOptions): void {
  const render = markdown.render.bind(markdown);
  markdown.render = (source: string, env: ThemeRenderEnvironment = {}) => {
    const { manifest } = options.resolve(env.themeId);
    const containerId = markdown.utils.escapeHtml(options.containerId ?? "write");
    const themeId = markdown.utils.escapeHtml(manifest.id);
    const body = render(source, env);
    return `<article id="${containerId}" data-theme="${themeId}">\n${body}</article>\n`;
  };
}
