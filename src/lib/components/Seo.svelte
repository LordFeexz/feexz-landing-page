<script lang="ts">
	import { site } from '#lib/content.js';

	let {
		title,
		description = site.description,
		path = '/',
		image = '/og/home.png',
		imageAlt,
		type = 'website',
		section,
		tags = [],
		person = false
	}: {
		title: string;
		description?: string;
		path?: string;
		image?: string;
		imageAlt?: string;
		type?: 'website' | 'profile' | 'article';
		section?: string;
		tags?: readonly string[];
		person?: boolean;
	} = $props();

	const canonical = $derived(new URL(path, site.origin).href);
	const socialImage = $derived(new URL(image, site.origin).href);
	const ogType = $derived(person ? 'profile' : type);
	const resolvedImageAlt = $derived(imageAlt ?? title);
	const imageMime = $derived(
		image.endsWith('.png')
			? 'image/png'
			: image.endsWith('.jpg') || image.endsWith('.jpeg')
				? 'image/jpeg'
				: 'image/webp'
	);

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		url: site.origin,
		jobTitle: 'Software Engineer',
		image: `${site.origin}/og/home.png`,
		sameAs: [site.linkedin, site.github, site.instagram]
	}).replaceAll('<', '\\u003c');
	const structuredData = '<script type="application/ld+json">' + jsonLd + '</scr' + 'ipt>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content={ogType} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={socialImage} />
	<meta property="og:image:secure_url" content={socialImage} />
	<meta property="og:image:type" content={imageMime} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={resolvedImageAlt} />
	{#if ogType === 'profile'}
		<meta property="profile:first_name" content="Ananda" />
		<meta property="profile:last_name" content="Fiqri" />
		<meta property="profile:username" content="LordFeexz" />
	{:else if ogType === 'article'}
		<meta property="article:author" content={site.name} />
		{#if section}
			<meta property="article:section" content={section} />
		{/if}
		{#each tags as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={socialImage} />
	<meta name="twitter:image:alt" content={resolvedImageAlt} />
	{#if person}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD is serialized with HTML delimiters escaped. -->
		{@html structuredData}
	{/if}
</svelte:head>
