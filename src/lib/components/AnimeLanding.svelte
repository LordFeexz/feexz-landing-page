<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import {
		ArrowDown,
		ArrowUp,
		ArrowUpRight,
		Boxes,
		Check,
		Code2,
		Copy,
		Database,
		GitBranch,
		Server,
		Sparkles
	} from '@lucide/svelte';
	import { gsap } from 'gsap';
	import { onDestroy, onMount, tick } from 'svelte';
	import {
		animateImpactToast,
		onAnimeCardAccent,
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease,
		prefersAnimeMotion,
		triggerAnimeSlash
	} from '#lib/anime-motion.js';
	import { experience, journey, principles, products, site, socials, work } from '#lib/content.js';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import AnimeCharacter from '#lib/components/AnimeCharacter.svelte';
	import WorkArt from '#lib/components/WorkArt.svelte';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	let rootEl: HTMLDivElement | undefined;
	let toastEl = $state<HTMLDivElement | undefined>();
	let {
		activeExperience = $bindable(0),
		activePrinciple = $bindable(0)
	}: { activeExperience?: number; activePrinciple?: number } = $props();
	let copied = $state(false);
	let toast = $state<{ kind: 'success' | 'error'; message: string } | null>(null);
	let toastTimer: ReturnType<typeof setTimeout> | undefined;
	let copyRequest = 0;
	let copiedTimer: ReturnType<typeof setTimeout> | undefined;

	const principleIcons = [Boxes, Code2, Database, GitBranch, Server];

	async function showToast(request: number, kind: 'success' | 'error', message: string) {
		clearTimeout(toastTimer);
		toast = { kind, message };
		await tick();
		if (request !== copyRequest) return;
		animateImpactToast(toastEl);

		toastTimer = setTimeout(() => {
			toast = null;
		}, 3200);
	}

	async function copyEmail(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		const request = ++copyRequest;
		triggerAnimeSlash(event.currentTarget);
		if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
			await showToast(request, 'error', `Clipboard unavailable — email ${site.email}`);
			return;
		}
		try {
			await navigator.clipboard.writeText(site.email);
			if (request !== copyRequest) return;
			copied = true;
			clearTimeout(copiedTimer);
			copiedTimer = setTimeout(() => {
				copied = false;
			}, 2400);
			await showToast(request, 'success', `Copied ${site.email}`);
		} catch {
			if (request !== copyRequest) return;
			await showToast(request, 'error', `Could not copy automatically — ${site.email}`);
		}
	}

	function selectExperience(index: number) {
		activeExperience = index;
		const target = rootEl?.querySelector<HTMLElement>(`[data-anime-exp="${index}"]`);
		if (!target) return;
		const rect = target.getBoundingClientRect();
		const inView = rect.top >= 84 && rect.bottom <= window.innerHeight - 40;
		if (!inView) {
			target.scrollIntoView({
				behavior: prefersAnimeMotion() ? 'smooth' : 'instant',
				block: 'nearest'
			});
		}
	}

	function handlePrincipleToggle(event: Event & { currentTarget: HTMLDetailsElement }, i: number) {
		if (event.currentTarget.open) {
			activePrinciple = i;
		}
	}

	onMount(() => {
		const motion = gsap.matchMedia(rootEl);
		motion.add('(prefers-reduced-motion: no-preference)', () => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			tl.from('[data-anime-hero-copy]', {
				y: 22,
				opacity: 0,
				duration: 0.45,
				stagger: 0.06,
				clearProps: 'transform,opacity'
			}).from(
				'[data-anime-hero-art]',
				{
					y: 24,
					scale: 0.96,
					opacity: 0,
					duration: 0.52,
					ease: 'back.out(1.4)',
					clearProps: 'transform,opacity'
				},
				0.08
			);
		});

		return () => motion.revert();
	});

	onDestroy(() => {
		copyRequest++;
		clearTimeout(toastTimer);
		clearTimeout(copiedTimer);
	});
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->

<div class="anime-landing" bind:this={rootEl} data-anime-motion>
	<!-- 01 / HERO -->
	<section class="anime-hero shell" aria-labelledby="intro-title">
		<div class="anime-hero-grid">
			<div class="anime-hero-copy">
				<p class="anime-eyeline" data-anime-hero-copy>
					<span class="anime-issue-tag mono">01 / 07</span>
					<span class="mono">Introduction</span>
				</p>

				<h1 id="intro-title" class="anime-hero-title" data-anime-hero-copy>
					<span class="anime-title-line">Beyond</span>
					<span class="anime-title-line anime-title-accent">
						the code<span class="anime-period">.</span>
					</span>
				</h1>

				<p class="anime-hero-summary" data-anime-hero-copy>
					I’m <strong>Ananda Fiqri</strong>, a software engineer and product builder in Indonesia. I
					build backend systems and take my own product ideas from sketch to launch.
				</p>

				<div class="anime-hero-actions" data-anime-hero-copy>
					<a
						class="anime-btn anime-btn-primary"
						href="#journey"
						onpointerdown={onAnimePrimaryDown}
						onpointerup={onAnimePrimaryRelease}
						onpointerleave={onAnimePrimaryRelease}
						onpointercancel={onAnimePrimaryRelease}
						onclick={onAnimePrimaryClick}
					>
						<span class="anime-btn-slash" aria-hidden="true"></span>
						<span>Explore my story</span>
						<ArrowDown size={17} strokeWidth={2.4} aria-hidden="true" />
					</a>

					<a
						class="anime-btn anime-btn-secondary"
						href={withThemeHref(resolve('/contact'), visualTheme.linkTheme)}
					>
						<span>Contact</span>
						<ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
					</a>
				</div>
			</div>

			<div class="anime-hero-visual" data-anime-hero-art>
				<div class="anime-character-stage">
					<div class="anime-stage-backdrop" aria-hidden="true">
						<span class="anime-stage-stripe"></span>
						<span class="anime-stage-halftone"></span>
						<span class="anime-stage-code mono">AF / IDN</span>
						<span class="anime-stage-spark">
							<Sparkles size={18} strokeWidth={2.2} />
						</span>
					</div>

					<AnimeCharacter />

					<div class="anime-character-caption mono">
						<span>ANANDA FIQRI</span>
						<span class="anime-caption-pill">FIG. 01</span>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- 02 / JOURNEY -->
	<section class="anime-section anime-journey shell" id="journey" aria-labelledby="journey-title">
		<div class="anime-journey-grid">
			<header class="anime-journey-lead">
				<p class="anime-eyeline">
					<span class="anime-issue-tag mono">02 / 07</span>
					<span class="mono">My journey</span>
				</p>
				<h2 id="journey-title">It all started with curiosity.</h2>
				<div class="anime-lead-panel">
					<p class="mono anime-lead-note">{site.location}</p>
					<a class="anime-text-link" href={withThemeHref(resolve('/about'), visualTheme.linkTheme)}>
						More about me <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
					</a>
				</div>
			</header>

			<ol class="anime-beat-panels">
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
		</div>
	</section>

	<!-- 03 / EXPERIENCE -->
	<section
		class="anime-section anime-experience"
		id="experience"
		aria-labelledby="experience-title"
	>
		<div class="shell anime-experience-grid">
			<header class="anime-experience-rail">
				<p class="anime-eyeline">
					<span class="anime-issue-tag anime-issue-lime mono">03 / 07</span>
					<span class="mono">Professional experience</span>
				</p>
				<h2 id="experience-title">Built through experience.</h2>

				<div class="anime-exp-nav" role="group" aria-label="Jump to role">
					{#each experience as item, i (item.name)}
						<button
							type="button"
							class="anime-exp-tab mono"
							class:is-active={activeExperience === i}
							aria-current={activeExperience === i ? 'true' : undefined}
							onclick={() => selectExperience(i)}
						>
							<span class="anime-exp-tab-num">{String(i + 1).padStart(2, '0')}</span>
							<span class="anime-exp-tab-name">{item.name}</span>
						</button>
					{/each}
				</div>

				<a class="anime-text-link anime-text-link-light" href={asset(site.resume)}>
					View résumé <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
				</a>
			</header>

			<div class="anime-exp-list">
				{#each experience as item, i (item.name)}
					<article
						class="anime-exp-card"
						class:is-active={activeExperience === i}
						data-anime-exp={i}
						onpointerenter={() => (activeExperience = i)}
					>
						<div class="anime-exp-meta mono">
							<span class="anime-exp-badge">{String(i + 1).padStart(2, '0')}</span>
							<span>{item.period}</span>
						</div>
						<h3>{item.name}</h3>
						{#if item.role}
							<p class="anime-exp-role">{item.role}</p>
						{/if}
						<p class="anime-exp-body">{item.body}</p>
						{#if item.stack.length}
							<ul class="anime-tags" aria-label="Technologies">
								{#each item.stack as tech (tech)}
									<li class="mono">{tech}</li>
								{/each}
							</ul>
						{/if}
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- 04 / SELECTED WORK -->
	<section class="anime-section anime-work shell" id="selected-work" aria-labelledby="work-title">
		<header class="anime-section-head">
			<div>
				<p class="anime-eyeline">
					<span class="anime-issue-tag mono">04 / 07</span>
					<span class="mono">Selected work</span>
				</p>
				<h2 id="work-title">Complex problems.<br />Thoughtful solutions.</h2>
			</div>
			<a class="anime-text-link" href={withThemeHref(resolve('/work'), visualTheme.linkTheme)}>
				All case studies <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
			</a>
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
							<span>{project.category}</span>
						</p>
						<h3>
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
									size={22}
									strokeWidth={2.4}
									aria-hidden="true"
								/>
							</a>
						</h3>
						<p class="anime-card-teaser">{project.teaser}</p>
						{#if project.stack.length}
							<ul class="anime-tags anime-tags-compact" aria-label="Technologies">
								{#each project.stack.slice(0, 4) as tech (tech)}
									<li class="mono">{tech}</li>
								{/each}
							</ul>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- 05 / INDEPENDENT PRODUCTS -->
	<section
		class="anime-section anime-products shell"
		id="independent-products"
		aria-labelledby="products-title"
	>
		<header class="anime-section-head">
			<div>
				<p class="anime-eyeline">
					<span class="anime-issue-tag mono">05 / 07</span>
					<span class="mono">Independent products</span>
				</p>
				<h2 id="products-title">I turn ideas<br />into products.</h2>
			</div>
			<a class="anime-text-link" href={withThemeHref(resolve('/products'), visualTheme.linkTheme)}>
				Browse all products <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
			</a>
		</header>

		<div class="anime-products-grid">
			{#each products as product, i (product.slug)}
				<article
					class="anime-product-card"
					style:--anime-product-tint={product.palette}
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<div class="anime-product-media">
						<div class="anime-product-frame">
							<ProductFrame {product} />
						</div>
						<span class="anime-product-host mono">{new URL(product.url).hostname}</span>
					</div>
					<div class="anime-product-copy">
						<p class="mono anime-card-kicker">
							<span>{String(i + 1).padStart(2, '0')}</span>
							<span>{product.category}</span>
						</p>
						<h3>{product.name}</h3>
						<p class="anime-card-teaser">{product.tagline}</p>
						<a
							class="anime-card-cta"
							href={withThemeHref(
								resolve('/products/[slug]', { slug: product.slug }),
								visualTheme.linkTheme
							)}
						>
							<span>Explore {product.name}</span>
							<ArrowUpRight
								class="anime-card-arrow"
								size={17}
								strokeWidth={2.4}
								aria-hidden="true"
							/>
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- 06 / ENGINEERING PHILOSOPHY -->
	<section
		class="anime-section anime-philosophy"
		id="philosophy"
		aria-labelledby="philosophy-title"
	>
		<div class="shell anime-philosophy-grid">
			<div class="anime-philosophy-copy">
				<p class="anime-eyeline">
					<span class="anime-issue-tag anime-issue-lime mono">06 / 07</span>
					<span class="mono">Engineering philosophy</span>
				</p>
				<h2 id="philosophy-title">Tools change.<br />Principles remain.</h2>

				<div class="anime-principle-list">
					{#each principles as principle, i (principle.name)}
						<details
							name="anime-engineering-principle"
							open={i === activePrinciple}
							ontoggle={(event) => handlePrincipleToggle(event, i)}
						>
							<summary>
								<span class="mono anime-principle-num">0{i + 1}</span>
								<span>{principle.name}</span>
								<span class="anime-disclosure" aria-hidden="true"></span>
							</summary>
							<p>{principle.body}</p>
						</details>
					{/each}
				</div>
			</div>

			<div class="anime-principle-panel">
				<div class="anime-principle-readout">
					<span class="mono">Active principle</span>
					<strong>0{activePrinciple + 1} / {principles[activePrinciple]?.name}</strong>
					<p>{principles[activePrinciple]?.body}</p>
				</div>

				<div class="anime-principle-nodes" role="group" aria-label="Select engineering principle">
					{#each principleIcons as Icon, i (Icon)}
						<div class="anime-tooltip-host">
							<button
								type="button"
								class="anime-node-btn"
								class:is-active={i === activePrinciple}
								aria-label={`Inspect principle ${i + 1}: ${principles[i].name}`}
								aria-pressed={i === activePrinciple}
								aria-describedby={`anime-principle-tip-${i}`}
								onclick={() => (activePrinciple = i)}
							>
								<Icon size={22} strokeWidth={1.9} aria-hidden="true" />
								<span class="mono">0{i + 1}</span>
							</button>
							<span id={`anime-principle-tip-${i}`} role="tooltip" class="anime-tooltip mono">
								0{i + 1} · {principles[i].name}
							</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<!-- 07 / CONTACT -->
	<section class="anime-section anime-contact shell" id="contact" aria-labelledby="contact-title">
		<div class="anime-contact-panel">
			<p class="anime-eyeline">
				<span class="anime-issue-tag anime-issue-lime mono">07 / 07</span>
				<span class="mono">Contact</span>
			</p>

			<h2 id="contact-title" class="anime-contact-title">
				<span>Still curious.</span>
				<span>Still learning.</span>
				<span class="anime-contact-highlight">Still building.</span>
			</h2>

			<div class="anime-contact-primary-row">
				<button
					type="button"
					class="anime-btn anime-btn-primary anime-btn-lime"
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={copyEmail}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					{#if copied}
						<Check size={17} strokeWidth={2.5} aria-hidden="true" />
						<span>Email copied</span>
					{:else}
						<Copy size={16} strokeWidth={2.2} aria-hidden="true" />
						<span>Copy email</span>
					{/if}
				</button>

				<a
					class="anime-btn anime-btn-dark"
					href={withThemeHref(resolve('/contact'), visualTheme.linkTheme)}
				>
					<span>Contact page</span>
					<ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
				</a>

				<a class="anime-btn anime-btn-secondary" href={asset(site.resume)}>
					<span>Résumé</span>
					<ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
				</a>
			</div>

			<div class="anime-contact-links">
				{#each socials as social (social.id)}
					<div class="anime-tooltip-host">
						<a
							class="anime-social-chip"
							href={social.href}
							rel="external"
							aria-describedby={`anime-social-tip-${social.id}`}
						>
							<span>{social.name}</span>
							<ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
						</a>
						<span id={`anime-social-tip-${social.id}`} role="tooltip" class="anime-tooltip mono">
							{social.handle}
						</span>
					</div>
				{/each}

				<a class="anime-social-chip anime-back-top" href="#main-content">
					<span>Back to top</span>
					<ArrowUp size={16} strokeWidth={2.3} aria-hidden="true" />
				</a>
			</div>
		</div>
	</section>

	<div class="anime-toast-region" aria-live="polite" aria-atomic="true">
		{#if toast}
			<div
				class="anime-toast"
				class:is-error={toast.kind === 'error'}
				role="status"
				bind:this={toastEl}
			>
				<span class="anime-toast-badge mono">
					{toast.kind === 'success' ? 'COPIED!' : 'NOTICE'}
				</span>
				<span>{toast.message}</span>
			</div>
		{/if}
	</div>
</div>
