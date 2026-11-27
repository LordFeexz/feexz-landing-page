<script lang="ts">
	import { asset } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import Portrait from '#lib/components/Portrait.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { education, fullExperience, journey, site } from '#lib/content.js';
</script>

<Seo
	title="About Ananda Fiqri"
	path="/about"
	type="profile"
	image="/og/about.png"
	imageAlt="About Ananda Fiqri — Full-Stack Software Engineer and Technical Lead"
	description="Ananda Fiqri’s path from full-stack JavaScript training to backend engineering, technical leadership, and independent products."
/>

<section class="shell article-page">
	<div class="about-grid">
		<div>
			<p class="eyeline">About</p>
			<h1>I’m Ananda Fiqri.</h1>
			<p class="article-intro">
				I’m a software engineer and product builder based in Indonesia. My work spans backend
				architecture, full-stack development, and running the systems I help build.
			</p>
			<a class="primary-link" href={asset(site.resume)}>View résumé <ArrowUpRight size={17} /></a>
		</div>
		<figure class="film about-portrait">
			<div class="film-image"><Portrait image="portrait" eager /></div>
			<figcaption>ANANDA FIQRI</figcaption>
		</figure>
	</div>
	<div class="detail-body">
		{#each journey as beat (beat.title)}
			<span class="mono">{beat.time}</span>
			<h2>{beat.title}</h2>
			<p>{beat.body}</p>
		{/each}
	</div>
	<div class="archive-list">
		<h2>Experience</h2>
		{#each fullExperience as item (item.name)}
			<article>
				<p class="mono">{item.period}</p>
				<h3>{item.name}</h3>
				<p><strong>{item.role}</strong></p>
				<p>{item.body}</p>
			</article>
		{/each}
	</div>
	<div class="archive-list">
		<h2>Education &amp; Certifications</h2>
		{#each education as item (item.name)}
			<article>
				<p class="mono">{item.period}</p>
				<h3>{item.name}</h3>
				<p>{item.detail}</p>
			</article>
		{/each}
	</div>
	<a class="text-link mt-5" href={site.linkedin} rel="external">
		Professional profile <ArrowUpRight size={16} />
	</a>
</section>
