<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import {
		ArrowDown,
		ArrowRight,
		ArrowUp,
		ArrowUpRight,
		Boxes,
		Code2,
		Database,
		GitBranch,
		Server
	} from '@lucide/svelte';
	import { gsap } from 'gsap';
	import { experience, journey, principles, products, site, work } from '#lib/content.js';
	import type { StoryMotionController } from '#lib/motion.js';
	import Portrait from '#lib/components/Portrait.svelte';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
	import AnimeLanding from '#lib/components/AnimeLanding.svelte';
	import { buildHomeSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	let root: HTMLDivElement | undefined = $state();
	let orbitCoreNumber = $state<HTMLSpanElement | undefined>();
	let current = $state(0);
	let activeExperience = $state(0);
	let activeWork = $state(0);
	let animeExperience = $state(0);
	let animePrinciple = $state(0);
	let motionController: StoryMotionController | undefined;
	const icons = [Boxes, Code2, Database, GitBranch, Server];
	const homeSchema = buildHomeSchema();

	function animateOrbitNumber() {
		if (!orbitCoreNumber || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
			return;
		gsap.fromTo(
			orbitCoreNumber,
			{ y: 12, opacity: 0, scale: 0.88 },
			{
				y: 0,
				opacity: 1,
				scale: 1,
				duration: 0.34,
				ease: 'back.out(2)',
				overwrite: 'auto'
			}
		);
	}

	function selectPrinciple(index: number) {
		current = current === index ? -1 : index;
		animateOrbitNumber();
	}

	function handlePrincipleToggle(event: Event & { currentTarget: HTMLDetailsElement }, i: number) {
		const el = event.currentTarget;
		if (el.open) {
			current = i;
			animateOrbitNumber();
			const body = el.querySelector<HTMLElement>('p');
			if (body && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
				gsap.fromTo(
					body,
					{ y: -8, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' }
				);
			}
		} else if (current === i) {
			current = -1;
			animateOrbitNumber();
		}
	}

	$effect(() => {
		if (visualTheme.current !== 'original' || !root) return;
		const el = root;
		let active = true;
		let loading = false;
		const preference = matchMedia('(prefers-reduced-motion: no-preference)');
		function enableMotion() {
			if (loading || !preference.matches) return;
			loading = true;
			void import('#lib/motion.js').then(({ animateStory }) => {
				if (active) {
					motionController = animateStory(el, {
						onExperienceChange: (index) => {
							activeExperience = index;
						},
						onWorkChange: (index) => {
							activeWork = index;
						}
					});
				}
			});
		}
		enableMotion();
		preference.addEventListener('change', enableMotion);
		return () => {
			active = false;
			preference.removeEventListener('change', enableMotion);
			motionController?.destroy();
			motionController = undefined;
		};
	});
</script>

<Seo
	title="Ananda Fiqri — Software Engineer & Product Builder"
	path="/"
	image="/og/home.png"
	imageAlt="Ananda Fiqri — Beyond the code. Software Engineer and Product Builder."
	type="profile"
	person
	schema={homeSchema}
/>

{#if visualTheme.current === 'anime'}
	<AnimeLanding bind:activeExperience={animeExperience} bind:activePrinciple={animePrinciple} />
{:else}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
	<div class="story" bind:this={root}>
		<section class="hero shell" aria-labelledby="intro-title">
			<div class="hero-layout">
				<div class="hero-copy">
					<p class="eyeline"><span>01 / 07</span> Introduction</p>
					<h1 id="intro-title" aria-label="Beyond the code.">
						<span class="mask"><span data-intro>Beyond</span></span><span class="mask">
							<span data-intro>the code<span class="period">.</span></span>
						</span>
					</h1>
					<p class="hero-summary">
						I’m <strong>Ananda Fiqri</strong>, a software engineer and product builder in Indonesia.
						I build backend systems and take my own product ideas from sketch to launch.
					</p>
					<a class="primary-link" href="#journey">
						<span>Explore my story</span><ArrowDown size={17} />
					</a>
				</div>
				<div class="hero-scene">
					<div class="scene-board" aria-hidden="true">
						<span class="board-coord">AF / IDN</span>
						<span class="board-cross board-cross-top">+</span>
						<span class="board-cross board-cross-bottom">+</span>
					</div>
					<figure class="hero-portrait film" data-hero-portrait>
						<div class="film-image"><Portrait eager /></div>
						<figcaption><span>ANANDA FIQRI</span><span>FIG. 01</span></figcaption>
					</figure>
					<div class="hero-window window-top" data-window aria-hidden="true">
						<ProductFrame product={products[0]} eager decorative />
					</div>
					<div class="hero-window window-bottom" data-window aria-hidden="true">
						<ProductFrame product={products[1]} eager decorative />
					</div>
				</div>
			</div>
			<div class="hero-index mono">
				<span>A story in motion</span><span class="index-line"></span><a href="#journey">
					Continue <ArrowDown size={14} />
				</a>
			</div>
		</section>

		<section class="journey shell chapter" id="journey" aria-labelledby="journey-title">
			<div class="journey-grid">
				<figure class="journey-photo film" data-journey-portrait>
					<div class="film-image"><Portrait /></div>
					<figcaption><span>ANANDA FIQRI</span><span>FIG. 01</span></figcaption>
				</figure>
				<div class="journey-story">
					<header>
						<p class="eyeline"><span>02 / 07</span> My journey</p>
						<h2 id="journey-title">It all started with curiosity.</h2>
					</header>
					<ol class="story-beats">
						{#each journey as beat (beat.title)}
							<li>
								<span class="mono">{beat.time}</span>
								<div data-beat>
									<h3>{beat.title}</h3>
									<p>{beat.body}</p>
								</div>
							</li>
						{/each}
					</ol>
					<a class="text-link" href={withThemeHref(resolve('/about'), visualTheme.linkTheme)}>
						More about me <ArrowUpRight size={17} />
					</a>
				</div>
			</div>
		</section>

		<section class="experience chapter" id="experience" aria-labelledby="experience-title">
			<div class="shell experience-grid">
				<header class="experience-heading">
					<p class="eyeline"><span>03 / 07</span> Professional experience</p>
					<h2 id="experience-title">Built through experience.</h2>
					<div class="experience-nav" aria-label="Jump to role">
						<div class="experience-meter mono">
							<span>{String(activeExperience + 1).padStart(2, '0')}</span>
							<span class="meter-track" aria-hidden="true">
								<i style:--progress={(activeExperience + 1) / experience.length}></i>
							</span>
							<span>{String(experience.length).padStart(2, '0')}</span>
						</div>
						<div class="experience-pills">
							{#each experience as item, i (item.name)}
								<button
									type="button"
									class="exp-index-btn mono"
									class:active={activeExperience === i}
									aria-current={activeExperience === i ? 'true' : undefined}
									onclick={() => motionController?.scrollToExperience(i)}
								>
									<span>{String(i + 1).padStart(2, '0')}</span>
									<span>{item.name}</span>
								</button>
							{/each}
						</div>
					</div>
					<a class="text-link" href={asset(site.resume)}>View résumé <ArrowUpRight size={17} /></a>
				</header>
				<div class="experience-stack">
					{#each experience as item, i (item.name)}
						<div class="experience-slide" style:--layer={i}>
							<article class="experience-card" class:is-active={activeExperience === i} data-card>
								<div class="card-scrim" data-card-scrim aria-hidden="true"></div>
								<div class="card-content" data-card-content>
									<div class="card-meta mono">
										<span>{String(i + 1).padStart(2, '0')}</span><span>{item.period}</span>
									</div>
									<h3>{item.name}</h3>
									{#if item.role}<p class="role">{item.role}</p>{/if}
									<p>{item.body}</p>
									{#if item.stack.length}
										<ul class="tags" aria-label="Technologies">
											{#each item.stack as tech (tech)}<li>{tech}</li>{/each}
										</ul>
									{/if}
								</div>
							</article>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section class="work chapter" id="selected-work" aria-labelledby="work-title">
			<div class="work-stage">
				<header class="shell work-heading">
					<div>
						<p class="eyeline"><span>04 / 07</span> Selected work</p>
						<h2 id="work-title">Complex problems.<br />Thoughtful solutions.</h2>
					</div>
					<a class="text-link" href={withThemeHref(resolve('/work'), visualTheme.linkTheme)}>
						All case studies <ArrowUpRight size={17} />
					</a>
				</header>
				<div class="gallery" data-gallery>
					<div class="gallery-track" data-track>
						{#each work as project, i (project.slug)}
							<article class="case-card" class:is-active={activeWork === i}>
								<div class="case-card-surface">
									<WorkArt motif={project.motif} />
									<div class="case-info">
										<p class="mono">{String(i + 1).padStart(2, '0')} / {project.category}</p>
										<h3>
											<a
												href={withThemeHref(
													resolve('/work/[slug]', { slug: project.slug }),
													visualTheme.linkTheme
												)}
											>
												{project.name}
												<ArrowUpRight size={22} />
											</a>
										</h3>
										<p>{project.teaser}</p>
									</div>
								</div>
							</article>
						{/each}
					</div>
				</div>
				<div class="shell reel-footer">
					<span class="mono reel-counter">
						<strong>{String(activeWork + 1).padStart(2, '0')}</strong> /
						{String(work.length).padStart(2, '0')} — {work[activeWork]?.name}
					</span>
					<span class="reel-line" aria-hidden="true">
						<i data-reel-progress></i>
					</span>
					<div class="reel-dots" role="group" aria-label="Select project card">
						{#each work as project, i (project.slug)}
							<button
								type="button"
								class="reel-dot"
								class:active={activeWork === i}
								aria-label={`Jump to ${project.name}`}
								aria-current={activeWork === i ? 'true' : undefined}
								onclick={() => motionController?.scrollToWork(i)}
							></button>
						{/each}
					</div>
					<ArrowRight size={18} aria-hidden="true" />
				</div>
			</div>
		</section>

		<section class="products chapter" id="independent-products" aria-labelledby="products-title">
			<header class="shell product-heading">
				<p class="eyeline"><span>05 / 07</span> Independent products</p>
				<h2 id="products-title">I turn ideas<br />into products.</h2>
				<a class="text-link" href={withThemeHref(resolve('/products'), visualTheme.linkTheme)}>
					Browse all products <ArrowUpRight size={17} />
				</a>
			</header>
			<div class="shell product-scenes">
				{#each products as product, i (product.slug)}
					<article class="product-scene" style:--product-paper={product.palette}>
						<div class="product-copy">
							<p class="mono">{String(i + 1).padStart(2, '0')} / {product.category}</p>
							<h3>{product.name}</h3>
							<p>{product.tagline}</p>
							<a
								class="text-link"
								href={withThemeHref(
									resolve('/products/[slug]', { slug: product.slug }),
									visualTheme.linkTheme
								)}
							>
								Explore {product.name}
								<ArrowUpRight size={16} />
							</a>
						</div>
						<div class="product-stage">
							<span class="stage-corner" aria-hidden="true">+</span>
							<div class="product-screen" data-product-screen><ProductFrame {product} /></div>
							<span class="stage-caption mono">{new URL(product.url).hostname}</span>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<section class="philosophy chapter" id="philosophy" aria-labelledby="philosophy-title">
			<div class="shell philosophy-grid">
				<div>
					<p class="eyeline"><span>06 / 07</span> Engineering philosophy</p>
					<h2 id="philosophy-title">Tools change.<br />Principles remain.</h2>
					<div class="principle-list">
						{#each principles as principle, i (principle.name)}
							<details
								name="engineering-principle"
								open={i === current}
								ontoggle={(event) => handlePrincipleToggle(event, i)}
							>
								<summary>
									<span class="mono">0{i + 1}</span>{principle.name}<span
										class="disclosure"
										aria-hidden="true"
									></span>
								</summary>
								<p>{principle.body}</p>
							</details>
						{/each}
					</div>
				</div>
				<div class="orbit">
					<div class="orbit-rings" data-orbit aria-hidden="true">
						<span></span><span></span><span></span>
					</div>
					<div class="orbit-core" aria-hidden="true">
						<span class="mono">Principle</span>
						<span bind:this={orbitCoreNumber}>{current < 0 ? '–' : '0' + (current + 1)}</span>
					</div>
					{#each icons as Icon, i (Icon)}
						<div class="orbit-slot" style:--angle={i * 72 - 90}>
							<button
								type="button"
								class="orbit-node"
								class:active={i === current}
								aria-label={`Inspect principle ${i + 1}: ${principles[i].name}`}
								aria-pressed={i === current}
								onclick={() => selectPrinciple(i)}
							>
								<Icon size={23} strokeWidth={1.4} />
							</button>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section class="contact chapter" id="contact" aria-labelledby="contact-title">
			<div class="shell">
				<p class="eyeline"><span>07 / 07</span> Contact</p>
				<h2 id="contact-title">
					{#each ['Still curious.', 'Still learning.', 'Still building.'] as line (line)}
						<span class="mask"><span data-closing>{line}</span></span>
					{/each}
				</h2>
				<div class="contact-actions">
					<a href={site.linkedin} rel="external">LinkedIn <ArrowUpRight size={18} /></a>
					<a href={site.github} rel="external">GitHub <ArrowUpRight size={17} /></a>
					<a href={site.instagram} rel="external">Instagram <ArrowUpRight size={17} /></a>
					<a href={site.discord} rel="external">Discord <ArrowUpRight size={17} /></a>
					<a href={asset(site.resume)}>Résumé <ArrowUpRight size={17} /></a>
					<a href={withThemeHref(resolve('/contact'), visualTheme.linkTheme)}>
						Contact page <ArrowUpRight size={17} />
					</a>
					<a class="back-top" href="#main-content">Back to top <ArrowUp size={17} /></a>
				</div>
			</div>
		</section>
	</div>
{/if}
