<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
	title="Writing — Ananda Fiqri"
	path="/blog"
	image="/og/blog.png"
	imageAlt="Writing — Engineering notes by Ananda Fiqri"
	description="Ananda Fiqri’s engineering notes on APIs, database behavior, and JavaScript."
/>
<section class="shell article-page">
	<h1>Writing.</h1>
	<p class="article-intro">Notes from working with APIs, databases, and JavaScript.</p>
	<div class="archive-list">
		{#each data.articles as article (article.slug)}
			<article>
				<h2>
					<a href={resolve('/blog/[slug]', { slug: article.slug })}>
						{article.title}
						<ArrowUpRight size={21} />
					</a>
				</h2>
			</article>
		{/each}
	</div>
</section>
