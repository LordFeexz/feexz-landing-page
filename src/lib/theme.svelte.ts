import { goto } from '$app/navigation';
import { asset } from '$app/paths';
import { page } from '$app/state';
import {
	VISUAL_THEME_QUERY_PARAM,
	VISUAL_THEME_STORAGE_KEY,
	buildRelativeThemeUrl,
	buildThemeUrl,
	logoPathForTheme,
	parseVisualTheme,
	resolveVisualTheme,
	type VisualTheme
} from '#lib/theme-url.js';

export type { VisualTheme };
export { VISUAL_THEME_STORAGE_KEY, VISUAL_THEME_QUERY_PARAM, logoPathForTheme };

export interface VisualThemeOption {
	id: VisualTheme;
	label: string;
	tagline: string;
	logo: ReturnType<typeof logoPathForTheme>;
}

export const visualThemeOptions: readonly VisualThemeOption[] = [
	{
		id: 'original',
		label: 'Original',
		tagline: 'Editorial Swiss minimal',
		logo: logoPathForTheme('original')
	},
	{
		id: 'anime',
		label: 'Anime',
		tagline: 'Cyber-pop manga',
		logo: logoPathForTheme('anime')
	}
] as const;

function isBrowser(): boolean {
	return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function readStoredTheme(): string | null {
	if (!isBrowser()) return null;
	try {
		return localStorage.getItem(VISUAL_THEME_STORAGE_KEY);
	} catch {
		return null;
	}
}

function writeStoredTheme(theme: VisualTheme): void {
	if (!isBrowser()) return;
	try {
		localStorage.setItem(VISUAL_THEME_STORAGE_KEY, theme);
	} catch {
		/* Theme still applies in memory when storage is unavailable. */
	}
}

function applyDocumentTheme(theme: VisualTheme): void {
	if (!isBrowser()) return;
	document.documentElement.dataset.style = theme;
	const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
	if (favicon) {
		const nextHref = asset(logoPathForTheme(theme));
		if (favicon.getAttribute('href') !== nextHref) {
			favicon.setAttribute('href', nextHref);
		}
	}
}

class VisualThemeStore {
	current = $state<VisualTheme>('original');
	hydrated = $state(false);

	get linkTheme() {
		return this.hydrated ? this.current : null;
	}

	hydrate() {
		if (!isBrowser()) return;
		this.syncFromLocation();
		this.hydrated = true;
	}

	syncFromLocation(url?: URL) {
		if (!isBrowser()) return;
		const search = url ? url.search : window.location.search;
		const resolved = resolveVisualTheme(search, readStoredTheme() ?? this.current);
		this.current = resolved;
		applyDocumentTheme(resolved);
		const urlTheme = parseVisualTheme(new URLSearchParams(search).get(VISUAL_THEME_QUERY_PARAM));
		if (urlTheme) {
			writeStoredTheme(urlTheme);
		}
	}

	set(next: VisualTheme) {
		const browser = isBrowser();
		const scrollX = browser ? window.scrollX : 0;
		const scrollY = browser ? window.scrollY : 0;
		const changed = this.current !== next;

		this.current = next;
		if (browser) {
			applyDocumentTheme(next);
			writeStoredTheme(next);

			const currentUrl = new URL(window.location.href);
			const destination = buildRelativeThemeUrl(currentUrl, next);
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- Updating the already resolved current route.
			void goto(destination, { state: page.state, shallow: true, replace: true }).catch(() => {
				if (this.current === next && window.location.href === currentUrl.href) {
					history.replaceState(history.state, '', destination);
				}
			});

			if (changed) {
				requestAnimationFrame(() => {
					if (this.current !== next) return;
					const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
					window.scrollTo({
						left: scrollX,
						top: Math.min(scrollY, maxScroll),
						behavior: 'instant'
					});
				});
			}
		}
	}

	getShareUrl(): string {
		if (!isBrowser()) return '';
		return buildThemeUrl(window.location.href, this.current);
	}
}

export const visualTheme = new VisualThemeStore();
