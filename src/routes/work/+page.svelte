<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { onAnimeCardAccent } from '#lib/anime-motion.js';
	import { work } from '#lib/content.js';
	import Seo from '#lib/components/Seo.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
	import { buildWorkListSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const workListSchema = buildWorkListSchema();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->

<Seo
	title="Selected Work — Ananda Fiqri"
	path="/work"
	image="/og/work.png"
	imageAlt="Selected Work — Engineering case studies by Ananda Fiqri"
	description="Engineering case studies across digital publishing, enterprise procurement, healthcare systems, and real-time social platforms."
	schema={workListSchema}
/>

{#if visualTheme.current === 'anime'}
	<section class="anime-page anime-section shell" data-anime-motion>
		<header class="anime-subpage-header">
			<p class="anime-eyeline">
				<span class="anime-issue-tag mono">ARCHIVE</span>
				<span class="mono">Case studies</span>
			</p>
			<h1 class="anime-page-title">Selected work.</h1>
			<p class="anime-hero-summary">
				The problems behind the projects, the decisions I made, and what shipped.
			</p>
		</header>

		<div class="anime-work-grid">
			{#each work as project, i (project.slug)}
				<article
					class="anime-work-card"
					class:is-featured={i === 0}
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<div class="anime-work-art-wrap">
						<WorkArt motif={project.motif} />
					</div>
					<div class="anime-work-body">
						<p class="mono anime-card-kicker">
							<span>{String(i + 1).padStart(2, '0')}</span>
							<span>{project.category} / {project.role}</span>
						</p>
						<h2>
							<a
								class="anime-card-link"
								href={withThemeHref(
									resolve('/work/[slug]', { slug: project.slug }),
									visualTheme.linkTheme
								)}
							>
								<span>{project.name}</span>
								<ArrowUpRight
									class="anime-card-arrow"
									size={23}
									strokeWidth={2.4}
									aria-hidden="true"
								/>
							</a>
						</h2>
						<p class="anime-card-teaser">{project.teaser}</p>
						{#if project.stack.length}
							<ul class="anime-tags anime-tags-compact" aria-label="Technologies">
								{#each project.stack as tech (tech)}
									<li class="mono">{tech}</li>
								{/each}
							</ul>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>
{:else}
	<section class="shell article-page">
		<h1>Selected work.</h1>
		<p class="article-intro">
			The problems behind the projects, the decisions I made, and what shipped.
		</p>
		<div class="archive-list case-archive">
			{#each work as project (project.slug)}
				<article>
					<WorkArt motif={project.motif} />
					<div>
						<span class="mono">{project.category} / {project.role}</span>
						<h2>
							<a
								href={withThemeHref(
									resolve('/work/[slug]', { slug: project.slug }),
									visualTheme.linkTheme
								)}
							>
								{project.name}
								<ArrowUpRight size={23} />
							</a>
						</h2>
						<p>{project.teaser}</p>
					</div>
				</article>
			{/each}
		</div>
	</section>
{/if}
