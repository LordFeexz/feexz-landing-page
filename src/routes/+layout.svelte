<script lang="ts">
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import '@fontsource-variable/space-grotesk/wght.css';
	import '@fontsource-variable/inter/wght.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import './layout.css';
	import './anime.css';
	import { ArrowUpRight, Moon, Sun } from '@lucide/svelte';
	import { page } from '$app/state';
	import { onMount, tick } from 'svelte';
	import ThemeSwitcher from '#lib/components/ThemeSwitcher.svelte';
	import { site } from '#lib/content.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { logoPathForTheme, visualTheme } from '#lib/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const nav = [
		{ label: 'About', href: '/about' },
		{ label: 'Work', href: '/work' },
		{ label: 'Products', href: '/products' },
		{ label: 'Writing', href: '/blog' }
	] as const;
	let shellEl: HTMLDivElement;
	let ready = $state(false);
	let dark = $state(false);
	let pendingTheme: boolean | undefined;
	let teardownMicro: (() => void) | undefined;
	let microBindingId = 0;

	const currentLogo = $derived(asset(logoPathForTheme(visualTheme.current)));
	const homeHref = $derived(withThemeHref(resolve('/'), visualTheme.linkTheme));
	const contactHref = $derived(withThemeHref(resolve('/contact'), visualTheme.linkTheme));
	const labHref = $derived(withThemeHref(resolve('/lab'), visualTheme.linkTheme));
	const blogHref = $derived(withThemeHref(resolve('/blog'), visualTheme.linkTheme));

	function bindMicroInteractions() {
		if (!shellEl) return;
		const id = ++microBindingId;
		teardownMicro?.();
		teardownMicro = undefined;
		if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
		void import('#lib/micro.js').then(({ setupMicroInteractions }) => {
			if (id === microBindingId && shellEl) {
				teardownMicro = setupMicroInteractions(shellEl);
			}
		});
	}

	function canAnimateView() {
		return (
			typeof document.startViewTransition === 'function' &&
			CSS.supports('selector(:active-view-transition-type(route))') &&
			window.matchMedia('(prefers-reduced-motion: no-preference)').matches
		);
	}

	onNavigate(({ from, to, complete }) => {
		if (!to || from?.url.pathname === to.url.pathname || !canAnimateView()) return;

		return new Promise<void>((commit) => {
			const transition = document.startViewTransition({
				types: ['route'],
				update: () => {
					commit();
					return complete;
				}
			});
			void transition.finished.catch(commit);
		});
	});

	onMount(() => {
		visualTheme.hydrate();
		const preference = window.matchMedia('(prefers-color-scheme: dark)');
		const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
		function sync() {
			dark = document.documentElement.dataset.theme
				? document.documentElement.dataset.theme === 'dark'
				: preference.matches;
		}
		function handlePopState() {
			visualTheme.syncFromLocation();
		}
		sync();
		ready = true;
		void tick().then(bindMicroInteractions);
		preference.addEventListener('change', sync);
		motionPreference.addEventListener('change', bindMicroInteractions);
		window.addEventListener('popstate', handlePopState);
		return () => {
			microBindingId++;
			teardownMicro?.();
			teardownMicro = undefined;
			preference.removeEventListener('change', sync);
			motionPreference.removeEventListener('change', bindMicroInteractions);
			window.removeEventListener('popstate', handlePopState);
		};
	});

	afterNavigate(({ to }) => {
		visualTheme.syncFromLocation(to?.url);
		void tick().then(bindMicroInteractions);
	});

	function toggleTheme() {
		const next = !(pendingTheme ?? dark);
		pendingTheme = next;

		async function update() {
			if (pendingTheme !== next) return;
			pendingTheme = undefined;
			dark = next;
			const theme = next ? 'dark' : 'light';
			document.documentElement.dataset.theme = theme;
			try {
				localStorage.setItem('portfolio-theme', theme);
			} catch {
				/* The current page can still switch themes. */
			}
			await tick();
		}

		const active = document.activeViewTransition;
		if (!canAnimateView() || active) {
			active?.skipTransition();
			void update();
			return;
		}

		const transition = document.startViewTransition({ types: ['theme'], update });
		void transition.finished.catch(() => {
			void update();
		});
	}
</script>

<svelte:head><link rel="icon" href={currentLogo} type="image/svg+xml" /></svelte:head>

<div class="app-shell" bind:this={shellEl}>
	<a class="skip-link" href="#main-content">Skip to content</a>
	<header class="site-header">
		<div class="site-bar shell">
			<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
			<a href={homeHref} class="wordmark" aria-label="Ananda Fiqri home">
				<img
					class="brand-logo"
					src={currentLogo}
					width="36"
					height="36"
					alt=""
					aria-hidden="true"
				/>
				<span>Ananda Fiqri</span>
			</a>
			<nav aria-label="Main navigation">
				{#each nav as item (item.href)}
					<a
						href={withThemeHref(resolve(item.href), visualTheme.linkTheme)}
						aria-current={page.url.pathname === item.href ||
						page.url.pathname.startsWith(`${item.href}/`)
							? 'page'
							: undefined}
					>
						{item.label}
					</a>
				{/each}
			</nav>
			<div class="nav-actions">
				<a
					class="header-contact"
					href={contactHref}
					aria-current={page.url.pathname === '/contact' ? 'page' : undefined}
				>
					Contact <ArrowUpRight size={15} />
				</a>
				{#if ready && visualTheme.current === 'original'}
					<button
						type="button"
						class="theme-toggle"
						onclick={toggleTheme}
						aria-label="Dark theme"
						aria-pressed={dark}
					>
						{#if dark}<Sun size={18} />{:else}<Moon size={18} />{/if}
					</button>
				{/if}
			</div>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</div>
	</header>
	<main id="main-content" tabindex="-1">
		{@render children()}
	</main>
	<footer class="site-footer">
		<div class="shell footer-inner">
			<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
			<a href={homeHref} class="wordmark">
				<img
					class="brand-logo"
					src={currentLogo}
					width="36"
					height="36"
					alt=""
					aria-hidden="true"
				/>
				<span>Ananda Fiqri</span>
			</a>
			<nav aria-label="Footer navigation">
				<a href={labHref}>Lab</a>
				<a href={blogHref}>Writing</a>
				<a href={contactHref}>Contact</a>
				<a href={site.github} rel="external">GitHub <ArrowUpRight size={13} /></a>
			</nav>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
			<span class="mono">© {new Date().getFullYear()} Ananda Fiqri</span>
		</div>
	</footer>
	<ThemeSwitcher />
</div>
