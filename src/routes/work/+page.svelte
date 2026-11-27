<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { work } from '#lib/content.js';
	import Seo from '#lib/components/Seo.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
</script>

<Seo
	title="Selected Work — Ananda Fiqri"
	path="/work"
	image="/og/work.png"
	imageAlt="Selected Work — Engineering case studies by Ananda Fiqri"
	description="Engineering case studies across digital publishing, enterprise procurement, healthcare systems, and real-time social platforms."
/>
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
						<a href={resolve('/work/[slug]', { slug: project.slug })}>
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
