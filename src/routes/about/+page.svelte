<script lang="ts">
	import { asset } from '$app/paths';
	import { ArrowUpRight, Sparkles } from '@lucide/svelte';
	import {
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease
	} from '#lib/anime-motion.js';
	import Portrait from '#lib/components/Portrait.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { education, fullExperience, journey, site } from '#lib/content.js';
	import { buildAboutSchema } from '#lib/seo-schema.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const aboutSchema = buildAboutSchema();
</script>

<Seo
	title="About Ananda Fiqri"
	path="/about"
	type="profile"
	image="/og/about.png"
	imageAlt="About Ananda Fiqri — Full-Stack Software Engineer and Technical Lead"
	description="Ananda Fiqri’s path from full-stack JavaScript training to backend engineering, technical leadership, and independent products."
	schema={aboutSchema}
/>

{#if visualTheme.current === 'anime'}
	<div class="anime-page anime-about" data-anime-motion>
		<section class="anime-section anime-subhero shell">
			<div class="anime-about-hero">
				<div class="anime-about-intro">
					<p class="anime-eyeline">
						<span class="anime-issue-tag mono">PROFILE</span>
						<span class="mono">About</span>
					</p>
					<h1 class="anime-page-title">I’m Ananda Fiqri.</h1>
					<p class="anime-hero-summary">
						I’m a software engineer and product builder based in Indonesia. My work spans backend
						architecture, full-stack development, and running the systems I help build.
					</p>
					<div class="anime-hero-actions">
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
							<span>View résumé</span>
							<ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
						</a>
						<a class="anime-btn anime-btn-secondary" href={site.linkedin} rel="external">
							<span>Professional profile</span>
							<ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
						</a>
					</div>
				</div>

				<div class="anime-about-visual">
					<div class="anime-character-stage anime-character-stage-compact">
						<div class="anime-stage-backdrop" aria-hidden="true">
							<span class="anime-stage-stripe"></span>
							<span class="anime-stage-halftone"></span>
							<span class="anime-stage-code mono">IDN</span>
							<span class="anime-stage-spark"><Sparkles size={16} strokeWidth={2.2} /></span>
						</div>
						<img
							class="anime-character-img"
							src={asset('media/anime-character-v1.png')}
							width="1024"
							height="1536"
							alt="Ananda Fiqri illustrated in cyber-pop anime style wearing a black, violet, and acid-lime jacket"
							loading="eager"
							decoding="async"
						/>
						<div class="anime-character-caption mono">
							<span>ANANDA FIQRI</span>
							<span class="anime-caption-pill">PROFILE</span>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section class="anime-section shell" aria-labelledby="anime-about-story">
			<header class="anime-section-head">
				<div>
					<p class="anime-eyeline">
						<span class="anime-issue-tag mono">CHAPTERS</span>
						<span class="mono">Story timeline</span>
					</p>
					<h2 id="anime-about-story">The path so far.</h2>
				</div>
			</header>

			<ol class="anime-about-chapters">
				{#each journey as beat, i (beat.title)}
					<li class="anime-beat-card" data-beat-index={i}>
						<div class="anime-beat-head mono">
							<span class="anime-beat-num">0{i + 1}</span>
							<span class="anime-beat-time">{beat.time}</span>
						</div>
						<h3>{beat.title}</h3>
						<p>{beat.body}</p>
					</li>
				{/each}
			</ol>
		</section>

		<section class="anime-section anime-experience" aria-labelledby="anime-about-exp">
			<div class="shell">
				<header class="anime-section-head">
					<div>
						<p class="anime-eyeline">
							<span class="anime-issue-tag anime-issue-lime mono">CAREER</span>
							<span class="mono">Experience</span>
						</p>
						<h2 id="anime-about-exp">Experience</h2>
					</div>
				</header>

				<div class="anime-about-exp-grid">
					{#each fullExperience as item, i (item.name)}
						<article class="anime-exp-card">
							<div class="anime-exp-meta mono">
								<span class="anime-exp-badge">{String(i + 1).padStart(2, '0')}</span>
								<span>{item.period}</span>
							</div>
							<h3>{item.name}</h3>
							<p class="anime-exp-role">{item.role}</p>
							<p class="anime-exp-body">{item.body}</p>
							{#if item.stack.length}
								<ul class="anime-tags" aria-label="Technologies">
									{#each item.stack as tech (tech)}<li class="mono">{tech}</li>{/each}
								</ul>
							{/if}
						</article>
					{/each}
				</div>
			</div>
		</section>

		<section class="anime-section shell" aria-labelledby="anime-about-edu">
			<header class="anime-section-head">
				<div>
					<p class="anime-eyeline">
						<span class="anime-issue-tag mono">CREDENTIALS</span>
						<span class="mono">Training &amp; badges</span>
					</p>
					<h2 id="anime-about-edu">Education &amp; Certifications</h2>
				</div>
				<a class="anime-text-link" href={site.linkedin} rel="external">
					Professional profile <ArrowUpRight size={16} strokeWidth={2.3} aria-hidden="true" />
				</a>
			</header>

			<div class="anime-edu-grid">
				{#each education as item, i (item.name)}
					<article class="anime-edu-card">
						<div class="anime-exp-meta mono">
							<span class="anime-beat-num">0{i + 1}</span>
							<span>{item.period}</span>
						</div>
						<h3>{item.name}</h3>
						<p>{item.detail}</p>
					</article>
				{/each}
			</div>
		</section>
	</div>
{:else}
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
{/if}
