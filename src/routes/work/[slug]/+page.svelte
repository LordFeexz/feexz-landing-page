<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
	import {
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease
	} from '#lib/anime-motion.js';
	import { site } from '#lib/content.js';
	import Seo from '#lib/components/Seo.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
	import { buildWorkDetailSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const project = $derived(data.project);
	const schema = $derived(buildWorkDetailSchema(project));
	const workIndexHref = $derived(withThemeHref(resolve('/work'), visualTheme.linkTheme));
</script>

<Seo
	title={`${project.name} Case Study — Ananda Fiqri`}
	description={project.teaser}
	path="/work/{project.slug}"
	type="article"
	section={project.category}
	tags={project.stack}
	image="/og/work-{project.slug}.png"
	imageAlt={`${project.name} — ${project.category} case study by Ananda Fiqri`}
	{schema}
/>

{#if visualTheme.current === 'anime'}
	<article class="anime-page anime-section shell" data-anime-motion>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="anime-back-link" href={workIndexHref}>
			<ArrowLeft size={17} strokeWidth={2.4} aria-hidden="true" />
			<span>Selected work</span>
		</a>

		<header class="anime-case-cover">
			<div class="anime-case-cover-copy">
				<p class="anime-eyeline">
					<span class="anime-issue-tag anime-issue-lime mono">CASE STUDY</span>
					<span class="mono">{project.category} / {project.role}</span>
				</p>
				<h1 class="anime-page-title">{project.name}</h1>
				<p class="anime-hero-summary">{project.teaser}</p>
				<ul class="anime-tags" aria-label="Technologies">
					{#each project.stack as tech (tech)}<li class="mono">{tech}</li>{/each}
				</ul>
			</div>
			<div class="anime-case-cover-art">
				<WorkArt motif={project.motif} />
			</div>
		</header>

		<div class="anime-case-chapters">
			<section class="anime-chapter-panel">
				<span class="anime-beat-num mono">01</span>
				<h2>The problem</h2>
				<p>{project.problem}</p>
			</section>
			<section class="anime-chapter-panel">
				<span class="anime-beat-num mono">02</span>
				<h2>My contribution</h2>
				<p>{project.contribution}</p>
			</section>
			<section class="anime-chapter-panel">
				<span class="anime-beat-num mono">03</span>
				<h2>Engineering decisions</h2>
				<p>{project.decisions}</p>
			</section>
			<section class="anime-chapter-panel anime-chapter-outcome">
				<span class="anime-beat-num mono">04</span>
				<h2>Outcome</h2>
				<p>{project.outcome}</p>
			</section>
		</div>

		<div class="anime-case-footer">
			{#if project.external}
				<a
					class="anime-btn anime-btn-primary"
					href={project.external}
					rel="external"
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={onAnimePrimaryClick}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					<span>
						{project.slug === 'migrant-times' ? 'Professional profile' : 'Public repositories'}
					</span>
					<ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
				</a>
			{:else}
				<a
					class="anime-btn anime-btn-primary"
					href={asset(site.resume)}
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={onAnimePrimaryClick}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					<span>Project résumé</span>
					<ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
				</a>
			{/if}
		</div>
	</article>
{:else}
	<article class="shell article-page">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="text-link mb-6" href={workIndexHref}><ArrowLeft size={18} /> Selected work</a>
		<p class="eyeline">{project.category} / {project.role}</p>
		<h1>{project.name}</h1>
		<p class="article-intro">{project.teaser}</p>
		<ul class="tags" aria-label="Technologies">
			{#each project.stack as tech (tech)}<li>{tech}</li>{/each}
		</ul>
		<div class="article-media"><WorkArt motif={project.motif} /></div>
		<div class="detail-body">
			<h2>The problem</h2>
			<p>{project.problem}</p>
			<h2>My contribution</h2>
			<p>{project.contribution}</p>
			<h2>Engineering decisions</h2>
			<p>{project.decisions}</p>
			<h2>Outcome</h2>
			<p>{project.outcome}</p>
		</div>
		{#if project.external}<a class="text-link mr-4" href={project.external} rel="external">
				{project.slug === 'migrant-times' ? 'Professional profile' : 'Public repositories'}
				<ArrowUpRight size={16} />
			</a>{/if}
		{#if !project.external}<a class="text-link" href={asset(site.resume)}>
				Project résumé <ArrowUpRight size={16} />
			</a>{/if}
	</article>
{/if}
