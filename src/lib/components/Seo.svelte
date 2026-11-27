<script lang="ts">
	import { site } from '#lib/content.js';
	let {
		title,
		description = site.description,
		path = '/',
		image = '/media/story.webp',
		person = false
	}: {
		title: string;
		description?: string;
		path?: string;
		image?: string;
		person?: boolean;
	} = $props();
	const canonical = $derived(new URL(path, site.origin).href);
	const socialImage = $derived(new URL(image, site.origin).href);
	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		url: site.origin,
		jobTitle: 'Software Engineer',
		image: `${site.origin}/media/story.webp`,
		sameAs: [site.linkedin, site.github]
	}).replaceAll('<', '\\u003c');
	const structuredData = '<script type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content={person ? 'profile' : 'website'} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={socialImage} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if person}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD is serialized with HTML delimiters escaped. -->
		{@html structuredData}
	{/if}
</svelte:head>
