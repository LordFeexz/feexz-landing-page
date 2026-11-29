<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { buildBlogPostSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const article = $derived(data.article);
	const description = $derived(article.blocks.find(({ tag }) => tag === 'p')?.text.slice(0, 152));
	const schema = $derived(buildBlogPostSchema(article, description));
	const blogIndexHref = $derived(withThemeHref(resolve('/blog'), visualTheme.linkTheme));
</script>

<Seo
	title={`${article.title} — Ananda Fiqri`}
	{description}
	path="/blog/{article.slug}"
	type="article"
	section="Engineering"
	image="/og/blog-{article.slug}.png"
	imageAlt={`${article.title} — Engineering note by Ananda Fiqri`}
	{schema}
/>

{#snippet articleBody()}
	{#each article.blocks as block, idx (idx)}
		{#if block.tag === 'h2' || block.tag === 'h3'}
			<h2>{block.text}</h2>
		{:else if block.tag === 'h4'}
			<h3>{block.text}</h3>
		{:else if block.tag === 'pre'}
			<pre><code>{block.text}</code></pre>
		{:else if block.tag === 'blockquote'}
			<blockquote>{block.text}</blockquote>
		{:else}
			<p>{block.text}</p>
		{/if}
	{/each}
{/snippet}

{#if visualTheme.current === 'anime'}
	<article class="anime-page anime-section shell" data-anime-motion>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="anime-back-link" href={blogIndexHref}>
			<ArrowLeft size={17} strokeWidth={2.4} aria-hidden="true" />
			<span>Writing</span>
		</a>

		<header class="anime-article-header">
			<p class="anime-eyeline">
				<span class="anime-issue-tag anime-issue-lime mono">ENGINEERING</span>
				<span class="mono">Article</span>
			</p>
			<h1 class="anime-article-title">{article.title}</h1>
		</header>

		<div class="anime-reading-sheet">
			<div class="anime-prose">
				{@render articleBody()}
			</div>
		</div>
	</article>
{:else}
	<article class="shell article-page writing-page">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="text-link mb-6" href={blogIndexHref}><ArrowLeft size={18} /> Writing</a>
		<h1>{article.title}</h1>
		<div class="prose-content">
			{@render articleBody()}
		</div>
	</article>
{/if}
