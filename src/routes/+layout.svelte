<script lang="ts">
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import '@fontsource-variable/space-grotesk/wght.css';
	import '@fontsource-variable/inter/wght.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import './layout.css';
	import { ArrowUpRight, Moon, Sun } from '@lucide/svelte';
	import { page } from '$app/state';
	import { onMount, tick } from 'svelte';
	import { site } from '#lib/content.js';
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
		const preference = window.matchMedia('(prefers-color-scheme: dark)');
		const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
		function sync() {
			dark = document.documentElement.dataset.theme
				? document.documentElement.dataset.theme === 'dark'
				: preference.matches;
		}
		sync();
		ready = true;
		void tick().then(bindMicroInteractions);
		preference.addEventListener('change', sync);
		motionPreference.addEventListener('change', bindMicroInteractions);
		return () => {
			microBindingId++;
			teardownMicro?.();
			teardownMicro = undefined;
			preference.removeEventListener('change', sync);
			motionPreference.removeEventListener('change', bindMicroInteractions);
		};
	});

	afterNavigate(() => {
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

<svelte:head><link rel="icon" href="/mark.svg" type="image/svg+xml" /></svelte:head>

<div class="app-shell" bind:this={shellEl}>
	<a class="skip-link" href="#main-content">Skip to content</a>
	<header class="site-header">
		<div class="site-bar shell">
			<a href={resolve('/')} class="wordmark" aria-label="Ananda Fiqri home">
				<span class="mark" aria-hidden="true">af<span>.</span></span>
				<span>Ananda Fiqri</span>
			</a>
			<nav aria-label="Main navigation">
				{#each nav as item (item.href)}
					<a
						href={resolve(item.href)}
						aria-current={page.url.pathname === item.href ? 'page' : undefined}
					>
						{item.label}
					</a>
				{/each}
			</nav>
			<div class="nav-actions">
				<a
					class="header-contact"
					href={resolve('/contact')}
					aria-current={page.url.pathname === '/contact' ? 'page' : undefined}
				>
					Contact <ArrowUpRight size={15} />
				</a>
				{#if ready}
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
		</div>
	</header>
	<main id="main-content" tabindex="-1">
		{@render children()}
	</main>
	<footer class="site-footer">
		<div class="shell footer-inner">
			<a href={resolve('/')} class="wordmark">
				<span class="mark" aria-hidden="true">af<span>.</span></span> Ananda Fiqri
			</a>
			<nav aria-label="Footer navigation">
				<a href={resolve('/lab')}>Lab</a>
				<a href={resolve('/blog')}>Writing</a>
				<a href={resolve('/contact')}>Contact</a>
				<a href={site.github} rel="external">GitHub <ArrowUpRight size={13} /></a>
			</nav>
			<span class="mono">© {new Date().getFullYear()} Ananda Fiqri</span>
		</div>
	</footer>
</div>
