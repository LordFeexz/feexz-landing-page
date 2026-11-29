import { gsap } from 'gsap';

const PRESS_SELECTOR =
	'a, button, summary, .exp-index-btn, .reel-dot, .orbit-node, .case-card-surface';
const RIPPLE_SELECTOR =
	'.primary-link, .theme-toggle, .experience-card, .case-card-surface, .contact-card, .principle-list summary, .orbit-node, .exp-index-btn, .reel-dot, .contact-actions a, .header-contact';
const SPOTLIGHT_SELECTOR = '.experience-card, .case-card-surface, .product-stage, .contact-card';

function prefersMotion() {
	return window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
}

function isFinePointer() {
	return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function spawnRipple(target: HTMLElement, clientX: number, clientY: number, isKeyboard: boolean) {
	const rect = target.getBoundingClientRect();
	if (!rect.width || !rect.height) return;

	const x = isKeyboard ? rect.width / 2 : gsap.utils.clamp(0, rect.width, clientX - rect.left);
	const y = isKeyboard ? rect.height / 2 : gsap.utils.clamp(0, rect.height, clientY - rect.top);
	const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
	const diameter = Math.max(radius * 2, 48);

	const ripple = document.createElement('span');
	ripple.className = 'tap-ripple';
	ripple.setAttribute('aria-hidden', 'true');
	ripple.style.width = `${diameter}px`;
	ripple.style.height = `${diameter}px`;
	ripple.style.left = `${x - diameter / 2}px`;
	ripple.style.top = `${y - diameter / 2}px`;

	target.appendChild(ripple);

	gsap.fromTo(
		ripple,
		{ scale: 0, opacity: 0.24 },
		{
			scale: 1,
			opacity: 0,
			duration: 0.56,
			ease: 'power3.out',
			onComplete: () => ripple.remove()
		}
	);
}

export function setupMicroInteractions(root: HTMLElement) {
	const cleanups: Array<() => void> = [];
	const ctx = gsap.context(() => {
		if (!prefersMotion()) return;

		const fine = isFinePointer();
		let pressed: HTMLElement | null = null;

		const onPointerDown = (event: PointerEvent) => {
			if (event.button !== 0 && event.pointerType === 'mouse') return;
			const target = (event.target as Element | null)?.closest<HTMLElement>(PRESS_SELECTOR);
			if (!target || !root.contains(target)) return;
			// Never compete with ScrollTrigger scale directly on [data-card] or custom anime controls
			if (target.hasAttribute('data-card') || target.closest('[data-anime-motion]')) return;

			pressed = target;
			const isSurface =
				target.classList.contains('case-card-surface') || target.tagName === 'SUMMARY';
			gsap.to(target, {
				scale: isSurface ? 0.985 : 0.96,
				duration: 0.11,
				ease: 'power2.out',
				overwrite: 'auto'
			});
		};

		const releasePressed = () => {
			if (!pressed) return;
			const el = pressed;
			pressed = null;
			gsap.to(el, {
				scale: 1,
				duration: 0.42,
				ease: 'back.out(2.2)',
				clearProps: 'scale',
				overwrite: 'auto'
			});
		};

		const onClick = (event: MouseEvent) => {
			const target = (event.target as Element | null)?.closest<HTMLElement>(RIPPLE_SELECTOR);
			if (!target || !root.contains(target) || target.closest('[data-anime-motion]')) return;
			spawnRipple(target, event.clientX, event.clientY, event.detail === 0);

			if (target.classList.contains('theme-toggle')) {
				const icon = target.querySelector('svg');
				if (icon) {
					gsap.fromTo(
						icon,
						{ rotation: -120, scale: 0.72 },
						{
							rotation: 0,
							scale: 1,
							duration: 0.48,
							ease: 'back.out(2)',
							clearProps: 'transform'
						}
					);
				}
			}
		};

		root.addEventListener('pointerdown', onPointerDown);
		window.addEventListener('pointerup', releasePressed);
		window.addEventListener('pointercancel', releasePressed);
		root.addEventListener('click', onClick);

		cleanups.push(() => {
			root.removeEventListener('pointerdown', onPointerDown);
			window.removeEventListener('pointerup', releasePressed);
			window.removeEventListener('pointercancel', releasePressed);
			root.removeEventListener('click', onClick);
		});

		if (!fine) return;

		// Subtle magnetic attraction on focal controls
		const magneticElements = gsap.utils.toArray<HTMLElement>(
			'.primary-link, .theme-toggle, .wordmark .mark, .orbit-node',
			root
		);

		magneticElements.forEach((el) => {
			const strength = el.classList.contains('primary-link')
				? 6
				: el.classList.contains('orbit-node')
					? 5
					: 4;
			const mapAxis = gsap.utils.pipe(
				gsap.utils.normalize(0, 1),
				gsap.utils.mapRange(0, 1, -strength, strength),
				gsap.utils.clamp(-strength, strength)
			);
			const xTo = gsap.quickTo(el, 'x', { duration: 0.34, ease: 'power3.out' });
			const yTo = gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' });

			const handleMove = (event: PointerEvent) => {
				const rect = el.getBoundingClientRect();
				if (!rect.width || !rect.height) return;
				const relX = (event.clientX - rect.left) / rect.width;
				const relY = (event.clientY - rect.top) / rect.height;
				xTo(mapAxis(relX));
				yTo(mapAxis(relY));
			};

			const handleLeave = () => {
				gsap.to(el, {
					x: 0,
					y: 0,
					duration: 0.62,
					ease: 'elastic.out(1, 0.45)',
					overwrite: 'auto'
				});
			};

			el.addEventListener('pointermove', handleMove);
			el.addEventListener('pointerleave', handleLeave);
			cleanups.push(() => {
				el.removeEventListener('pointermove', handleMove);
				el.removeEventListener('pointerleave', handleLeave);
			});
		});

		// Architectural pointer sheen on cards & product stages
		const toPercent = gsap.utils.pipe(gsap.utils.clamp(0, 1), gsap.utils.mapRange(0, 1, 0, 100));
		const spotlights = gsap.utils.toArray<HTMLElement>(SPOTLIGHT_SELECTOR, root);

		spotlights.forEach((card) => {
			const onMove = (event: PointerEvent) => {
				const rect = card.getBoundingClientRect();
				if (!rect.width || !rect.height) return;
				const mx = toPercent((event.clientX - rect.left) / rect.width);
				const my = toPercent((event.clientY - rect.top) / rect.height);
				card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
				card.style.setProperty('--my', `${my.toFixed(1)}%`);
			};

			const onEnter = () => {
				card.classList.add('is-hovered');
				const nodes = card.querySelectorAll<HTMLElement>('.schematic span');
				if (nodes.length) {
					gsap.fromTo(
						nodes,
						{ y: 0, scale: 1 },
						{
							y: -4,
							scale: 1.05,
							duration: 0.22,
							stagger: 0.045,
							ease: 'power2.out',
							yoyo: true,
							repeat: 1,
							overwrite: 'auto'
						}
					);
				}
			};

			const onLeave = () => {
				card.classList.remove('is-hovered');
			};

			card.addEventListener('pointermove', onMove);
			card.addEventListener('pointerenter', onEnter);
			card.addEventListener('pointerleave', onLeave);
			cleanups.push(() => {
				card.removeEventListener('pointermove', onMove);
				card.removeEventListener('pointerenter', onEnter);
				card.removeEventListener('pointerleave', onLeave);
			});
		});

		// Subtle schematic wave on /work archive cards too
		const archiveCards = gsap.utils.toArray<HTMLElement>('.case-archive article', root);
		archiveCards.forEach((article) => {
			const onEnter = () => {
				const nodes = article.querySelectorAll<HTMLElement>('.schematic span');
				if (!nodes.length) return;
				gsap.fromTo(
					nodes,
					{ y: 0, scale: 1 },
					{
						y: -3,
						scale: 1.06,
						duration: 0.2,
						stagger: 0.04,
						ease: 'power2.out',
						yoyo: true,
						repeat: 1,
						overwrite: 'auto'
					}
				);
			};
			article.addEventListener('pointerenter', onEnter);
			cleanups.push(() => article.removeEventListener('pointerenter', onEnter));
		});
	}, root);

	return () => {
		cleanups.forEach((fn) => fn());
		ctx.revert();
	};
}
