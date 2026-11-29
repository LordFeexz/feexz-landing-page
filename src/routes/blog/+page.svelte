<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { onAnimeCardAccent } from '#lib/anime-motion.js';
	import Seo from '#lib/components/Seo.svelte';
	import { buildBlogListSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const schema = $derived(buildBlogListSchema(data.articles));
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->

<Seo
	title="Writing — Ananda Fiqri"
	path="/blog"
	image="/og/blog.png"
	imageAlt="Writing — Engineering notes by Ananda Fiqri"
	description="Ananda Fiqri’s engineering notes on APIs, database behavior, and JavaScript."
	{schema}
/>

{#if visualTheme.current === 'anime'}
	<section class="anime-page anime-section shell" data-anime-motion>
		<header class="anime-subpage-header">
			<p class="anime-eyeline">
				<span class="anime-issue-tag mono">WRITING</span>
				<span class="mono">Engineering notes</span>
			</p>
			<h1 class="anime-page-title">Writing.</h1>
			<p class="anime-hero-summary">Notes from working with APIs, databases, and JavaScript.</p>
		</header>

		<ol class="anime-issue-index">
			{#each data.articles as article, i (article.slug)}
				<li
					class="anime-issue-row"
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<span class="anime-issue-num mono">ISSUE {String(i + 1).padStart(2, '0')}</span>
					<h2>
						<a
							class="anime-issue-link"
							href={withThemeHref(
								resolve('/blog/[slug]', { slug: article.slug }),
								visualTheme.linkTheme
							)}
						>
							<span>{article.title}</span>
							<ArrowUpRight
								class="anime-card-arrow"
								size={22}
								strokeWidth={2.4}
								aria-hidden="true"
							/>
						</a>
					</h2>
				</li>
			{/each}
		</ol>
	</section>
{:else}
	<section class="shell article-page">
		<h1>Writing.</h1>
		<p class="article-intro">Notes from working with APIs, databases, and JavaScript.</p>
		<div class="archive-list">
			{#each data.articles as article (article.slug)}
				<article>
					<h2>
						<a
							href={withThemeHref(
								resolve('/blog/[slug]', { slug: article.slug }),
								visualTheme.linkTheme
							)}
						>
							{article.title}
							<ArrowUpRight size={21} />
						</a>
					</h2>
				</article>
			{/each}
		</div>
	</section>
{/if}
