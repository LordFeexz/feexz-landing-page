<script lang="ts">
	import { onMount } from 'svelte';
	import { visualTheme } from '#lib/theme.svelte.js';
	import { buildRedirectTarget } from '#lib/theme-url.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let target = $state('');

	onMount(() => {
		visualTheme.syncFromLocation();
		const resolved = buildRedirectTarget(
			data.destination,
			window.location.search,
			visualTheme.current
		);
		target = resolved;
		window.location.replace(resolved);
	});
</script>

<svelte:head>
	<title>Redirecting — Ananda Fiqri</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="shell article-page">
	<h1>Redirecting…</h1>
	<p class="article-intro">
		Continue to
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Redirect destination carries validated theme params. -->
		<a class="text-link" href={target || data.destination}>{target || data.destination}</a>.
	</p>
</section>
