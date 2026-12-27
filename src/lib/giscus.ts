import darkThemeCss from '@/styles/giscus/dark.css?raw';
import lightThemeCss from '@/styles/giscus/light.css?raw';
import type { Theme } from '@/types/theme';

/**
 * Giscus repository, discussion category, and widget settings.
 */
export const giscusConfig = {
	repo: 'Caseinn/blog',
	repoId: 'R_kgDOSXHD6Q',
	category: 'Announcements',
	categoryId: 'DIC_kwDOSXHD6c4DOeLS',
	mapping: 'pathname',
	strict: '1',
	reactionsEnabled: '1',
	emitMetadata: '0',
	inputPosition: 'bottom',
	lang: 'en',
} as const;

function compactCss(css: string): string {
	return css
		.replace(/\s+/g, ' ')
		.replace(/\s*([{}:;,])\s*/g, '$1')
		.trim();
}

const giscusThemeUrls: Record<Theme, string> = {
	light: `data:text/css;charset=utf-8,${encodeURIComponent(compactCss(lightThemeCss))}`,
	dark: `data:text/css;charset=utf-8,${encodeURIComponent(compactCss(darkThemeCss))}`,
};

/**
 * Builds a self-contained data URL for the giscus theme stylesheet.
 *
 * @param theme - Active site color theme.
 * @returns Data URL of the matching giscus theme.
 */
export function getGiscusThemeUrl(theme: Theme): string {
	return giscusThemeUrls[theme];
}
