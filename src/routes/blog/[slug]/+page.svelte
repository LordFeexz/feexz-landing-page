<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const article = $derived(data.article);
	const description = $derived(article.blocks.find(({ tag }) => tag === 'p')?.text.slice(0, 152));
</script>

<Seo
	title={`${article.title} — Ananda Fiqri`}
	{description}
	path="/blog/{article.slug}"
	type="article"
	section="Engineering"
	image="/og/blog-{article.slug}.png"
	imageAlt={`${article.title} — Engineering note by Ananda Fiqri`}
/>
<article class="shell article-page writing-page">
	<a class="text-link mb-6" href={resolve('/blog')}><ArrowLeft size={18} /> Writing</a>
	<h1>{article.title}</h1>
	<div class="prose-content">
		{#each article.blocks as block (block)}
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
	</div>
</article>
