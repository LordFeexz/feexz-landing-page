<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import { onAnimeCardAccent } from '#lib/anime-motion.js';
	import Seo from '#lib/components/Seo.svelte';
	import { lab } from '#lib/content.js';
	import { buildLabSchema } from '#lib/seo-schema.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const labSchema = buildLabSchema();
</script>

<Seo
	title="Lab — Ananda Fiqri"
	path="/lab"
	image="/og/lab.png"
	imageAlt="Lab — Programming experiments by Ananda Fiqri"
	description="Small programming experiments by Ananda Fiqri including traffic-tracker, DAPS Official, Rust, Python, and OpenCV."
	schema={labSchema}
/>

{#if visualTheme.current === 'anime'}
	<section class="anime-page anime-section shell" data-anime-motion>
		<header class="anime-subpage-header">
			<p class="anime-eyeline">
				<span class="anime-issue-tag mono">EXPERIMENTS</span>
				<span class="mono">Lab</span>
			</p>
			<h1 class="anime-page-title">Lab.</h1>
			<p class="anime-hero-summary">
				Small projects I built to try a language, a library, or an idea.
			</p>
		</header>

		<div class="anime-lab-grid">
			{#each lab as experiment, i (experiment.name)}
				<article
					class="anime-lab-card"
					class:is-featured={i === 0}
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<div class="anime-exp-meta mono">
						<span class="anime-beat-num">EXP 0{i + 1}</span>
						<span>{new URL(experiment.url).hostname}</span>
					</div>
					<h2>
						<a class="anime-card-link" href={experiment.url} rel="external">
							<span>{experiment.name}</span>
							<ArrowUpRight
								class="anime-card-arrow"
								size={21}
								strokeWidth={2.4}
								aria-hidden="true"
							/>
						</a>
					</h2>
					<p>{experiment.body}</p>
				</article>
			{/each}
		</div>
	</section>
{:else}
	<section class="shell article-page">
		<h1>Lab.</h1>
		<p class="article-intro">Small projects I built to try a language, a library, or an idea.</p>
		<div class="archive-list">
			{#each lab as experiment (experiment.name)}
				<article>
					<h2>
						<a href={experiment.url} rel="external">
							{experiment.name}
							<ArrowUpRight size={20} />
						</a>
					</h2>
					<p>{experiment.body}</p>
				</article>
			{/each}
		</div>
	</section>
{/if}
