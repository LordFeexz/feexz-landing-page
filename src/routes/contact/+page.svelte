<script lang="ts">
	import { asset } from '$app/paths';
	import { ArrowUpRight, Check, Copy } from '@lucide/svelte';
	import { onDestroy, tick } from 'svelte';
	import {
		animateImpactToast,
		onAnimeCardAccent,
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease,
		triggerAnimeSlash
	} from '#lib/anime-motion.js';
	import Seo from '#lib/components/Seo.svelte';
	import { site, socials } from '#lib/content.js';
	import { buildContactSchema } from '#lib/seo-schema.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const contactSchema = buildContactSchema();

	let copied = $state(false);
	let toastEl = $state<HTMLDivElement | undefined>();
	let toast = $state<{ kind: 'success' | 'error'; message: string } | null>(null);
	let toastTimer: ReturnType<typeof setTimeout> | undefined;
	let copyRequest = 0;
	let copiedTimer: ReturnType<typeof setTimeout> | undefined;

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

	onDestroy(() => {
		copyRequest++;
		clearTimeout(toastTimer);
		clearTimeout(copiedTimer);
	});
</script>

<Seo
	title="Contact — Ananda Fiqri"
	path="/contact"
	image="/og/contact.png"
	imageAlt="Contact Ananda Fiqri — LinkedIn, GitHub, Instagram, Discord, and Email"
	description="Connect with Ananda Fiqri on LinkedIn, GitHub, Instagram, Discord, or email."
	schema={contactSchema}
/>

{#if visualTheme.current === 'anime'}
	<section class="anime-page anime-section shell" data-anime-motion>
		<div class="anime-contact-hero-panel">
			<p class="anime-eyeline">
				<span class="anime-issue-tag anime-issue-lime mono">CONTACT</span>
				<span class="mono">Socials &amp; Direct</span>
			</p>
			<h1 class="anime-page-title">Get in touch.</h1>
			<p class="anime-hero-summary">
				Reach out on any of the channels below — whether it’s backend engineering, product work, or
				starting a conversation.
			</p>
			<div class="anime-hero-actions">
				<a
					class="anime-btn anime-btn-primary"
					href={`mailto:${site.email}`}
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={onAnimePrimaryClick}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					<span>Email {site.email}</span>
					<ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
				</a>

				<button
					type="button"
					class="anime-btn anime-btn-lime"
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

				<a class="anime-btn anime-btn-secondary" href={asset(site.resume)}>
					<span>View résumé</span>
					<ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
				</a>
			</div>
		</div>

		<div class="anime-contact-grid" aria-label="Social media channels">
			{#each socials as social, i (social.id)}
				<a
					class="anime-channel-card"
					href={social.href}
					target="_blank"
					rel="external noopener noreferrer"
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<div class="anime-exp-meta mono">
						<span class="anime-beat-num">0{i + 1}</span>
						<span>{social.handle}</span>
					</div>
					<h2>
						<span>{social.name}</span>
						<ArrowUpRight class="anime-card-arrow" size={22} strokeWidth={2.4} aria-hidden="true" />
					</h2>
					<p>{social.note}</p>
				</a>
			{/each}
		</div>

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
	</section>
{:else}
	<section class="shell article-page contact-page">
		<p class="eyeline"><span>Contact</span> Socials &amp; Direct</p>
		<h1>Get in touch.</h1>
		<p class="article-intro">
			Reach out on any of the channels below — whether it’s backend engineering, product work, or
			starting a conversation.
		</p>
		<div class="contact-page-actions">
			<a class="primary-link" href={`mailto:${site.email}`}>
				Email {site.email}
				<ArrowUpRight size={17} />
			</a>
			<a class="text-link" href={asset(site.resume)}>View résumé <ArrowUpRight size={17} /></a>
		</div>

		<div class="contact-channels" aria-label="Social media channels">
			{#each socials as social, i (social.id)}
				<a
					class="contact-card"
					href={social.href}
					target="_blank"
					rel="external noopener noreferrer"
				>
					<div class="contact-card-head">
						<span class="contact-icon" aria-hidden="true">
							{#if social.id === 'linkedin'}
								<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
									<path
										d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
									/>
								</svg>
							{:else if social.id === 'github'}
								<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
									<path
										d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"
									/>
								</svg>
							{:else if social.id === 'instagram'}
								<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
									<path
										d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
									/>
								</svg>
							{:else}
								<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
									<path
										d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.68 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.11 13.11 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.89.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z"
									/>
								</svg>
							{/if}
						</span>
						<span class="mono">0{i + 1}</span>
					</div>
					<div class="contact-card-body">
						<h2>{social.name} <ArrowUpRight size={22} /></h2>
						<p class="mono contact-handle">{social.handle}</p>
						<p>{social.note}</p>
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}
