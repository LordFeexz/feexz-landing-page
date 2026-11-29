export type VisualTheme = 'original' | 'anime';

export const VISUAL_THEME_STORAGE_KEY = 'portfolio-style';
export const VISUAL_THEME_QUERY_PARAM = 'theme';

const NON_THEMED_PREFIXES = ['/assets/', '/media/', '/brand/', '/og/'];
const NON_THEMED_EXTENSIONS =
	/\.(?:pdf|svg|png|jpe?g|webp|gif|ico|xml|txt|json|webmanifest|zip|mp4|mp3)$/i;

export function parseVisualTheme(value: string | null | undefined): VisualTheme | null {
	if (value === 'original' || value === 'anime') return value;
	return null;
}

export function resolveVisualTheme(search: string, stored: string | null | undefined): VisualTheme {
	const fromUrl = parseVisualTheme(new URLSearchParams(search).get(VISUAL_THEME_QUERY_PARAM));
	return fromUrl ?? parseVisualTheme(stored) ?? 'original';
}

export function logoPathForTheme(theme: VisualTheme): `brand/${VisualTheme}/logo.svg` {
	return `brand/${theme}/logo.svg`;
}

export function buildThemeUrl(currentHref: string, theme: VisualTheme): string {
	const url = new URL(currentHref);
	url.searchParams.set(VISUAL_THEME_QUERY_PARAM, theme);
	return url.toString();
}

export function buildRelativeThemeUrl(currentUrl: URL, theme: VisualTheme): string {
	const next = new URL(currentUrl.href);
	next.searchParams.set(VISUAL_THEME_QUERY_PARAM, theme);
	return `${next.pathname}${next.search}${next.hash}`;
}

export function isNonThemedPath(pathname: string): boolean {
	if (pathname === '/robots.txt' || pathname === '/sitemap.xml') return true;
	if (NON_THEMED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
	return NON_THEMED_EXTENSIONS.test(pathname);
}

/**
 * Appends the active visual theme query parameter to same-site rendered-page links.
 * Preserves explicit valid theme params, unrelated query params, and hashes.
 * Never modifies hash-only, external, mailto/tel, or non-themed asset/API links.
 */
export function withThemeHref(href: string, activeTheme: VisualTheme | null): string {
	if (!activeTheme || !href || href.startsWith('#')) return href;
	if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return href;

	const parsed = new URL(href, 'https://theme.local');
	if (isNonThemedPath(parsed.pathname)) return href;

	if (parseVisualTheme(parsed.searchParams.get(VISUAL_THEME_QUERY_PARAM))) return href;

	parsed.searchParams.set(VISUAL_THEME_QUERY_PARAM, activeTheme);
	const path = href.split(/[?#]/, 1)[0];
	return `${path}${parsed.search}${parsed.hash}`;
}

/**
 * Carries a valid explicit theme query parameter across a same-site compatibility redirect.
 * Leaves external destinations untouched.
 */
export function buildRedirectTarget(
	destination: string,
	search: string,
	activeTheme: VisualTheme | null = null
): string {
	const explicitTheme = parseVisualTheme(new URLSearchParams(search).get(VISUAL_THEME_QUERY_PARAM));
	return withThemeHref(destination, explicitTheme ?? activeTheme);
}
