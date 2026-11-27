<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { lab } from '#lib/content.js';
</script>

<Seo
	title="Lab — Ananda Fiqri"
	path="/lab"
	image="/og/lab.png"
	imageAlt="Lab — Programming experiments by Ananda Fiqri"
	description="Small programming experiments by Ananda Fiqri including traffic-tracker, DAPS Official, Rust, Python, and OpenCV."
/>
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
