import { createCssVariablesTheme, createHighlighter } from 'shiki';
import { LANGUAGE, THEME_NAME } from '../configs/AnnotateConfig.ts';
import type { HighlightedToken } from '../types/PluginTypes.ts';

const THEME = createCssVariablesTheme({ name: THEME_NAME });
const highlighter = createHighlighter({ themes: [THEME], langs: [LANGUAGE] });

export async function highlight(text: string): Promise<HighlightedToken[][]> {
	return (await highlighter).codeToTokensBase(text, { lang: LANGUAGE, theme: THEME });
}
