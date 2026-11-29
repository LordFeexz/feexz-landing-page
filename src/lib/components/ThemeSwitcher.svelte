<script lang="ts">
	import { asset } from '$app/paths';
	import { Check, Link2, Palette } from '@lucide/svelte';
	import { gsap } from 'gsap';
	import { onMount, tick } from 'svelte';
	import {
		onAnimePrimaryDown,
		onAnimePrimaryRelease,
		prefersAnimeMotion,
		triggerAnimeSlash
	} from '#lib/anime-motion.js';
	import { visualTheme, visualThemeOptions, type VisualTheme } from '#lib/theme.svelte.js';

	let open = $state(false);
	let containerEl: HTMLDivElement | undefined;
	let triggerEl: HTMLButtonElement | undefined;
	let panelEl = $state<HTMLDivElement | undefined>();
	let indicatorEl = $state<HTMLSpanElement | undefined>();
	let smearEl = $state<HTMLSpanElement | undefined>();
	let statusEl = $state<HTMLDivElement | undefined>();
	let fallbackInputEl = $state<HTMLInputElement | undefined>();
	let optionEls: Array<HTMLButtonElement | undefined> = [];

	let copyState = $state<{ kind: 'success' | 'fallback'; text: string; url?: string } | null>(null);
	let copyRequest = 0;
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	function activeIndex() {
		return Math.max(
			0,
			visualThemeOptions.findIndex((item) => item.id === visualTheme.current)
		);
	}

	function positionIndicator(index: number, animate: boolean) {
		const targetBtn = optionEls[index];
		if (!targetBtn || !indicatorEl) return;

		const nextTop = targetBtn.offsetTop;
		const nextHeight = targetBtn.offsetHeight;

		if (!animate || !prefersAnimeMotion()) {
			gsap.killTweensOf([indicatorEl, smearEl]);
			gsap.set(indicatorEl, { y: nextTop, height: nextHeight, scaleY: 1, opacity: 1 });
			if (smearEl) {
				gsap.set(smearEl, { opacity: 0, scaleY: 1, y: nextTop, height: nextHeight });
			}
			return;
		}

		const prevY = Number(gsap.getProperty(indicatorEl, 'y')) || 0;
		const delta = nextTop - prevY;
		const travel = Math.abs(delta);

		gsap.killTweensOf([indicatorEl, smearEl]);

		if (smearEl && travel > 4) {
			const smearTop = Math.min(prevY, nextTop);
			const smearHeight = travel + nextHeight;
			gsap.fromTo(
				smearEl,
				{
					y: smearTop,
					height: smearHeight,
					opacity: 0.72,
					scaleX: 0.96,
					transformOrigin: delta > 0 ? 'top center' : 'bottom center'
				},
				{
					y: nextTop,
					height: nextHeight,
					opacity: 0,
					scaleX: 1,
					duration: 0.24,
					ease: 'power3.out'
				}
			);
		}

		gsap.fromTo(
			indicatorEl,
			{ scaleY: travel > 4 ? 1.12 : 1 },
			{
				y: nextTop,
				height: nextHeight,
				scaleY: 1,
				duration: 0.3,
				ease: 'back.out(1.85)',
				overwrite: 'auto'
			}
		);
	}

	async function openPanel() {
		open = true;
		copyState = null;
		await tick();
		if (!open) return;
		positionIndicator(activeIndex(), false);
		optionEls[activeIndex()]?.focus({ preventScroll: true });

		if (panelEl && visualTheme.current === 'anime' && prefersAnimeMotion()) {
			gsap.killTweensOf(panelEl);
			gsap.fromTo(
				panelEl,
				{ y: 12, scale: 0.92, opacity: 0 },
				{
					y: 0,
					scale: 1,
					opacity: 1,
					duration: 0.26,
					ease: 'back.out(1.9)',
					clearProps: 'transform,opacity'
				}
			);
		}
	}

	function closePanel(restoreFocus = false) {
		if (!open) return;
		copyRequest++;
		gsap.killTweensOf([panelEl, indicatorEl, smearEl, statusEl].filter(Boolean));
		open = false;
		copyState = null;
		clearTimeout(copyTimer);
		if (restoreFocus) {
			requestAnimationFrame(() => {
				if (!open && (!document.activeElement || document.activeElement === document.body)) {
					triggerEl?.focus({ preventScroll: true });
				}
			});
		}
	}

	function togglePanel() {
		if (open) {
			closePanel(false);
		} else {
			void openPanel();
		}
	}

	function selectTheme(next: VisualTheme, index: number) {
		const changed = visualTheme.current !== next;
		visualTheme.set(next);
		copyRequest++;
		clearTimeout(copyTimer);
		copyState = null;
		if (changed) {
			positionIndicator(index, true);
		}
	}

	async function copyThemeLink(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		const request = ++copyRequest;
		if (visualTheme.current === 'anime') triggerAnimeSlash(event.currentTarget);
		clearTimeout(copyTimer);
		const shareUrl = visualTheme.getShareUrl();

		if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
			copyState = {
				kind: 'fallback',
				text: 'Clipboard unavailable — copy this link:',
				url: shareUrl
			};
			await tick();
			fallbackInputEl?.select();
			return;
		}

		try {
			await navigator.clipboard.writeText(shareUrl);
			if (request !== copyRequest) return;
			copyState = {
				kind: 'success',
				text: `Copied ${currentLabel} link`
			};
			await tick();
			if (request !== copyRequest) return;
			if (statusEl && visualTheme.current === 'anime' && prefersAnimeMotion()) {
				gsap.killTweensOf(statusEl);
				gsap.fromTo(
					statusEl,
					{ y: 8, scale: 0.9, opacity: 0 },
					{
						y: 0,
						scale: 1,
						opacity: 1,
						duration: 0.26,
						ease: 'back.out(2)',
						clearProps: 'transform,opacity'
					}
				);
			}
			copyTimer = setTimeout(() => {
				copyState = null;
			}, 3000);
		} catch {
			if (request !== copyRequest) return;
			copyState = {
				kind: 'fallback',
				text: 'Could not copy automatically — select link below:',
				url: shareUrl
			};
			await tick();
			fallbackInputEl?.select();
		}
	}

	function handlePanelKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			closePanel(true);
			return;
		}
		if (
			(event.key === 'ArrowDown' || event.key === 'ArrowUp') &&
			optionEls.some((el) => el === event.target)
		) {
			event.preventDefault();
			const focusedIndex = optionEls.findIndex((el) => el === document.activeElement);
			const base = focusedIndex >= 0 ? focusedIndex : activeIndex();
			const step = event.key === 'ArrowDown' ? 1 : -1;
			const nextIndex = (base + step + visualThemeOptions.length) % visualThemeOptions.length;
			optionEls[nextIndex]?.focus();
		}
	}

	function handleTriggerKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			event.preventDefault();
			closePanel(true);
		} else if (event.key === 'ArrowUp' && !open) {
			event.preventDefault();
			void openPanel();
		}
	}

	onMount(() => {
		const onPointerDown = (event: PointerEvent) => {
			if (!open || !containerEl) return;
			const target = event.target as Node | null;
			if (target && !containerEl.contains(target)) {
				const hadFocusInside = containerEl.contains(document.activeElement);
				closePanel(hadFocusInside);
			}
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && open) {
				event.preventDefault();
				closePanel(true);
			}
		};

		document.addEventListener('pointerdown', onPointerDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			closePanel();
			document.removeEventListener('pointerdown', onPointerDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	});

	const currentLabel = $derived(
		visualThemeOptions.find((item) => item.id === visualTheme.current)?.label ?? 'Original'
	);
</script>

<div class="theme-switcher" bind:this={containerEl} data-anime-motion>
	{#if open}
		<div
			id="theme-switcher-panel"
			class="theme-switcher-panel"
			role="dialog"
			tabindex="-1"
			aria-label="Visual theme"
			bind:this={panelEl}
			onkeydown={handlePanelKeydown}
		>
			<div class="theme-switcher-head">
				<span class="mono">Visual theme</span>
				<span class="theme-switcher-active-tag mono">{currentLabel}</span>
			</div>

			<div class="theme-option-list" role="group" aria-label="Available themes">
				<span class="theme-option-smear" aria-hidden="true" bind:this={smearEl}></span>
				<span class="theme-option-indicator" aria-hidden="true" bind:this={indicatorEl}></span>

				{#each visualThemeOptions as option, i (option.id)}
					{@const isSelected = visualTheme.current === option.id}
					<button
						type="button"
						class="theme-option"
						class:is-selected={isSelected}
						aria-pressed={isSelected}
						bind:this={optionEls[i]}
						onclick={() => selectTheme(option.id, i)}
					>
						<img
							class="theme-option-logo"
							src={asset(option.logo)}
							width="32"
							height="32"
							alt=""
							aria-hidden="true"
						/>
						<span class="theme-option-copy">
							<span class="theme-option-name">{option.label}</span>
							<span class="theme-option-note">{option.tagline}</span>
						</span>
						<span class="theme-option-check" aria-hidden="true">
							{#if isSelected}
								<Check size={15} strokeWidth={2.6} />
							{/if}
						</span>
					</button>
				{/each}
			</div>

			<div class="theme-switcher-footer">
				<button
					type="button"
					class="theme-copy-btn"
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={copyThemeLink}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					{#if copyState?.kind === 'success'}
						<Check size={15} strokeWidth={2.5} aria-hidden="true" />
						<span>Link copied</span>
					{:else}
						<Link2 size={15} strokeWidth={2.2} aria-hidden="true" />
						<span>Copy theme link</span>
					{/if}
				</button>

				<div class="theme-copy-status-wrap" aria-live="polite" aria-atomic="true">
					{#if copyState}
						<div
							class="theme-copy-status"
							class:is-fallback={copyState.kind === 'fallback'}
							role="status"
							bind:this={statusEl}
						>
							<span>{copyState.text}</span>
							{#if copyState.url}
								<input
									type="text"
									class="theme-copy-fallback-input mono"
									readonly
									value={copyState.url}
									aria-label="Shareable theme link"
									bind:this={fallbackInputEl}
									onclick={(e) => e.currentTarget.select()}
								/>
							{/if}
						</div>
					{/if}
				</div>
			</div>
		</div>
	{/if}

	<button
		type="button"
		class="theme-switcher-trigger"
		aria-expanded={open}
		aria-controls={open ? 'theme-switcher-panel' : undefined}
		aria-haspopup="dialog"
		aria-label={`Theme: ${currentLabel}`}
		bind:this={triggerEl}
		onclick={togglePanel}
		onkeydown={handleTriggerKeydown}
	>
		<Palette size={17} strokeWidth={2.1} aria-hidden="true" />
		<span>Theme</span>
	</button>
</div>
