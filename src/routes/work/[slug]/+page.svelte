<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
	import { site } from '#lib/content.js';
	import Seo from '#lib/components/Seo.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const project = $derived(data.project);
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
/>
<article class="shell article-page">
	<a class="text-link mb-6" href={resolve('/work')}><ArrowLeft size={18} /> Selected work</a>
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
