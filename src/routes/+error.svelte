<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ArrowLeft } from '@lucide/svelte';
	import {
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease
	} from '#lib/anime-motion.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const status = $derived(page.status);
	const message = $derived(
		page.error?.message ?? (status === 404 ? 'Page not found.' : 'Something went wrong.')
	);
	const homeHref = $derived(withThemeHref(resolve('/'), visualTheme.linkTheme));
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->

<svelte:head>
	<title>{status} — Ananda Fiqri</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if visualTheme.current === 'anime'}
	<section class="anime-section anime-error shell" data-anime-motion>
		<div class="anime-error-panel">
			<p class="anime-eyeline">
				<span class="anime-issue-tag anime-issue-lime mono">ERR {status}</span>
				<span class="mono">Signal lost</span>
			</p>
			<h1 class="anime-error-code">{status}</h1>
			<p class="anime-error-message">{message}</p>
			<a
				class="anime-btn anime-btn-primary"
				href={homeHref}
				onpointerdown={onAnimePrimaryDown}
				onpointerup={onAnimePrimaryRelease}
				onpointerleave={onAnimePrimaryRelease}
				onpointercancel={onAnimePrimaryRelease}
				onclick={onAnimePrimaryClick}
			>
				<span class="anime-btn-slash" aria-hidden="true"></span>
				<ArrowLeft size={17} strokeWidth={2.4} aria-hidden="true" />
				<span>Back to home</span>
			</a>
		</div>
	</section>
{:else}
	<section class="shell article-page">
		<p class="eyeline"><span>{status}</span> Error</p>
		<h1>{status === 404 ? 'Page not found.' : 'Something went wrong.'}</h1>
		<p class="article-intro">{message}</p>
		<a class="primary-link" href={homeHref}>
			<ArrowLeft size={17} /> Back to home
		</a>
	</section>
{/if}
