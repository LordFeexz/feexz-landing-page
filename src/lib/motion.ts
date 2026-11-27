import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export interface StoryMotionCallbacks {
	onExperienceChange?: (index: number) => void;
	onWorkChange?: (index: number) => void;
}

export interface StoryMotionController {
	scrollToExperience: (index: number) => void;
	scrollToWork: (index: number) => void;
	destroy: () => void;
}

export function animateStory(
	root: HTMLElement,
	callbacks: StoryMotionCallbacks = {}
): StoryMotionController {
	gsap.registerPlugin(ScrollTrigger);
	const select = gsap.utils.selector(root);
	const find = (selector: string) => root.querySelector<HTMLElement>(selector)!;
	const media = gsap.matchMedia(root);
	const intro = find('.hero');
	const portrait = find('[data-hero-portrait]');
	const journey = find('.journey-grid');
	const destination = find('[data-journey-portrait]');
	const stage = find('.work-stage');
	const gallery = find('[data-gallery]');
	const track = find('[data-track]');
	const experiences = find('.experience-grid');

	let activeReelTrigger: ScrollTrigger | null = null;
	let activeExperienceSlides: HTMLElement[] = [];

	media.add('(prefers-reduced-motion: no-preference)', () => {
		// Choreographed hero visual entrance matching the masked headline
		const heroWindows = select<HTMLElement>('[data-window]');
		const heroEntrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
		heroEntrance
			.from(
				portrait,
				{
					y: 30,
					scale: 0.93,
					opacity: 0,
					duration: 0.85
				},
				0.08
			)
			.from(
				heroWindows,
				{
					y: 34,
					scale: 0.9,
					opacity: 0,
					duration: 0.78,
					stagger: 0.11
				},
				0.2
			)
			.from(
				select('.board-cross'),
				{
					rotation: -90,
					scale: 0.6,
					opacity: 0,
					duration: 0.6,
					stagger: 0.08
				},
				0.24
			);

		// Independent products cinematic scroll reveals with corner & caption choreography
		select<HTMLElement>('.product-stage').forEach((frame, i) => {
			const screen = frame.querySelector<HTMLElement>('[data-product-screen]');
			const corner = frame.querySelector<HTMLElement>('.stage-corner');
			const caption = frame.querySelector<HTMLElement>('.stage-caption');

			const productTl = gsap.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: {
					trigger: frame,
					start: 'top 96%',
					end: 'center 52%',
					scrub: 0.6
				}
			});

			if (screen) {
				productTl.from(
					screen,
					{
						yPercent: 22,
						scale: 0.87,
						rotationX: 26,
						rotationY: i % 2 ? 11 : -11,
						opacity: 0.55
					},
					0
				);
			}
			if (corner) {
				productTl.fromTo(corner, { rotation: 0 }, { rotation: 90 }, 0);
			}
			if (caption) {
				productTl.from(caption, { x: 16, opacity: 0.25 }, 0.15);
			}
		});

		const close = find('.contact');
		gsap.from(select('[data-closing]'), {
			yPercent: 72,
			stagger: 0.29,
			ease: 'none',
			scrollTrigger: { trigger: close, start: 'top 93%', end: 'center 54%', scrub: 0.45 }
		});

		gsap.fromTo(
			find('[data-orbit]'),
			{ rotation: -42, scale: 0.86 },
			{
				rotation: 24,
				scale: 1,
				ease: 'none',
				scrollTrigger: {
					trigger: '.philosophy',
					start: 'top bottom',
					end: 'center center',
					scrub: 0.55
				}
			}
		);
	});

	const desktop = '(min-width: 1000px) and (min-height: 720px)';
	media.add(`${desktop} and (prefers-reduced-motion: no-preference)`, () => {
		const scene = find('.hero-scene');
		const board = find('.scene-board');
		const windows = select<HTMLElement>('[data-window]');
		const cleanups: Array<() => void> = [];

		// Subtle layered pointer parallax in hero scene
		if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
			const toNorm = gsap.utils.pipe(gsap.utils.clamp(0, 1), gsap.utils.mapRange(0, 1, -1, 1));
			const boardX = gsap.quickTo(board, 'x', { duration: 0.7, ease: 'power3.out' });
			const boardY = gsap.quickTo(board, 'y', { duration: 0.7, ease: 'power3.out' });
			const win0Inner = windows[0]?.firstElementChild as HTMLElement | null;
			const win1Inner = windows[1]?.firstElementChild as HTMLElement | null;
			const win0X = win0Inner
				? gsap.quickTo(win0Inner, 'x', { duration: 0.65, ease: 'power3.out' })
				: null;
			const win0Y = win0Inner
				? gsap.quickTo(win0Inner, 'y', { duration: 0.65, ease: 'power3.out' })
				: null;
			const win1X = win1Inner
				? gsap.quickTo(win1Inner, 'x', { duration: 0.65, ease: 'power3.out' })
				: null;
			const win1Y = win1Inner
				? gsap.quickTo(win1Inner, 'y', { duration: 0.65, ease: 'power3.out' })
				: null;

			const onSceneMove = (event: PointerEvent) => {
				const rect = scene.getBoundingClientRect();
				if (!rect.width || !rect.height) return;
				const nx = toNorm((event.clientX - rect.left) / rect.width);
				const ny = toNorm((event.clientY - rect.top) / rect.height);
				boardX(nx * -6);
				boardY(ny * -5);
				win0X?.(nx * 14);
				win0Y?.(ny * 10);
				win1X?.(nx * -12);
				win1Y?.(ny * 12);
			};

			const onSceneLeave = () => {
				boardX(0);
				boardY(0);
				win0X?.(0);
				win0Y?.(0);
				win1X?.(0);
				win1Y?.(0);
			};

			scene.addEventListener('pointermove', onSceneMove);
			scene.addEventListener('pointerleave', onSceneLeave);
			cleanups.push(() => {
				scene.removeEventListener('pointermove', onSceneMove);
				scene.removeEventListener('pointerleave', onSceneLeave);
			});
		}

		gsap
			.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom 33%', scrub: 0.5 }
			})
			.to(
				windows[0],
				{ xPercent: 27, yPercent: -55, rotationY: -32, rotationZ: 16, scale: 0.79 },
				0
			)
			.to(
				windows[1],
				{ xPercent: -42, yPercent: 43, rotationY: 29, rotationZ: -15, scale: 0.82 },
				0
			)
			.to(windows, { opacity: 0, duration: 0.24 }, 0.26);

		gsap.set([portrait, destination], { transformOrigin: 'left top' });
		const handoff = gsap.timeline({
			defaults: { ease: 'none' },
			scrollTrigger: {
				trigger: journey,
				start: 'top 94%',
				end: 'top 24%',
				scrub: 0.45,
				invalidateOnRefresh: true
			}
		});
		handoff
			.to(
				portrait,
				{
					x: () =>
						destination.getBoundingClientRect().left -
						scene.getBoundingClientRect().left -
						portrait.offsetLeft,
					y: () =>
						journey.getBoundingClientRect().top -
						scene.getBoundingClientRect().top -
						portrait.offsetTop,
					scale: () => destination.offsetWidth / portrait.offsetWidth,
					rotation: -4,
					duration: 1
				},
				0
			)
			.to(portrait, { opacity: 0, duration: 0.12 }, 0.88)
			.fromTo(destination, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.88);

		select<HTMLElement>('[data-beat]').forEach((beat) => {
			gsap.from(beat, {
				x: 32,
				opacity: 0.28,
				ease: 'none',
				scrollTrigger: {
					trigger: beat.parentElement,
					start: 'top 94%',
					end: 'top 58%',
					scrub: 0.45
				}
			});
		});

		// Chapter 03: Soulful Experience Stacking Cards
		experiences.classList.add('is-stacking');
		const slides = select<HTMLElement>('.experience-slide');
		activeExperienceSlides = slides;

		let lastExpIndex = -1;
		const setActiveExperience = (index: number) => {
			if (index === lastExpIndex) return;
			lastExpIndex = index;
			slides.forEach((slide, idx) => {
				slide
					.querySelector<HTMLElement>('[data-card]')
					?.classList.toggle('is-active', idx === index);
			});
			callbacks.onExperienceChange?.(index);
		};
		setActiveExperience(0);

		slides.forEach((slide, i) => {
			const card = slide.querySelector<HTMLElement>('[data-card]');
			const tags = slide.querySelectorAll<HTMLElement>('.tags li');
			if (!card) return;

			// Incoming card arrival transition (perspective lift & settle)
			if (i > 0) {
				gsap.fromTo(
					card,
					{
						y: 42,
						scale: 0.96,
						rotationX: -4.5,
						opacity: 0.58,
						transformPerspective: 1100
					},
					{
						y: 0,
						scale: 1,
						rotationX: 0,
						opacity: 1,
						ease: 'none',
						scrollTrigger: {
							trigger: slide,
							start: 'top 96%',
							end: 'top 44%',
							scrub: 0.55
						}
					}
				);
			}

			// Subtle cascade on tech pills when each card arrives
			if (tags.length) {
				gsap.from(tags, {
					y: 10,
					opacity: 0,
					duration: 0.4,
					stagger: 0.04,
					ease: 'power2.out',
					scrollTrigger: {
						trigger: slide,
						start: 'top 76%',
						toggleActions: 'play none none reverse'
					}
				});
			}

			// Track which stacked card is currently on top
			ScrollTrigger.create({
				trigger: slide,
				start: 'top 48%',
				end: 'bottom 48%',
				onEnter: () => setActiveExperience(i),
				onEnterBack: () => setActiveExperience(i)
			});
		});

		// Progressive buried-stack recession with depth dimming & tuck
		const depthScale = gsap.utils.mapRange(1, Math.max(slides.length - 1, 2), 0.948, 0.915);
		slides.slice(0, -1).forEach((slide, i) => {
			const card = slide.querySelector<HTMLElement>('[data-card]');
			const scrim = slide.querySelector<HTMLElement>('[data-card-scrim]');
			const content = slide.querySelector<HTMLElement>('[data-card-content]');
			if (!card) return;

			const remainingLayers = slides.length - 1 - i;
			const targetScale = depthScale(Math.min(remainingLayers, slides.length - 1));

			const stackTl = gsap.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: {
					trigger: slides[i + 1],
					start: 'top 74%',
					end: 'top 18%',
					scrub: 0.6
				}
			});

			stackTl.to(
				card,
				{
					scale: targetScale,
					y: -10,
					rotationX: 4,
					transformPerspective: 1000
				},
				0
			);
			if (scrim) {
				stackTl.to(scrim, { opacity: 0.16 }, 0);
			}
			if (content) {
				stackTl.to(content, { opacity: 0.66 }, 0);
			}
		});

		// Chapter 04: Soulful Pinned Horizontal Project Reel
		const cards = select<HTMLElement>('.case-card');
		const cardCount = cards.length;
		const schematics = cards.map((card) => card.querySelector<HTMLElement>('.schematic'));
		const schematicLabels = cards.map((card) =>
			card.querySelector<HTMLElement>('.work-art > .mono')
		);

		const distance = () =>
			Math.max(
				0,
				track.scrollWidth +
					track.offsetLeft -
					gallery.clientWidth +
					parseFloat(getComputedStyle(gallery).paddingRight)
			);

		gallery.classList.add('is-pinned');

		// Velocity-driven subtle inertia tilt across the moving rail
		const velocityToSkew = gsap.utils.pipe(
			gsap.utils.clamp(-1800, 1800),
			gsap.utils.mapRange(-1800, 1800, -3.2, 3.2)
		);
		const setTrackSkew = gsap.quickTo(track, 'skewX', {
			duration: 0.35,
			ease: 'power3.out'
		});
		let skewResetCall: gsap.core.Tween | null = null;

		// Per-card quick setters for butter-smooth focal choreography
		const cardSetters = cards.map((card, i) => ({
			card,
			scale: gsap.quickTo(card, 'scale', { duration: 0.35, ease: 'power2.out' }),
			y: gsap.quickTo(card, 'y', { duration: 0.35, ease: 'power2.out' }),
			opacity: gsap.quickTo(card, 'opacity', { duration: 0.35, ease: 'power2.out' }),
			rotY: gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' }),
			schematicX: schematics[i]
				? gsap.quickTo(schematics[i], 'x', { duration: 0.4, ease: 'power2.out' })
				: null,
			labelX: schematicLabels[i]
				? gsap.quickTo(schematicLabels[i], 'x', { duration: 0.4, ease: 'power2.out' })
				: null
		}));

		gsap.set(cards, { transformPerspective: 1100, transformOrigin: 'center center' });

		let lastWorkIndex = -1;
		const updateReelChoreography = (progress: number, velocity = 0) => {
			if (Math.abs(velocity) > 12) {
				setTrackSkew(velocityToSkew(velocity));
				skewResetCall?.kill();
				skewResetCall = gsap.delayedCall(0.11, () => setTrackSkew(0));
			}

			const activeIdx = cardCount > 1 ? Math.round(progress * (cardCount - 1)) : 0;
			if (activeIdx !== lastWorkIndex) {
				lastWorkIndex = activeIdx;
				callbacks.onWorkChange?.(activeIdx);
			}

			cardSetters.forEach((setter, i) => {
				const center = cardCount > 1 ? i / (cardCount - 1) : 0;
				const delta = progress - center;
				const proximity = gsap.utils.clamp(0, 1, 1 - Math.abs(delta) * 2.15);

				setter.scale(gsap.utils.interpolate(0.935, 1, proximity));
				setter.y(gsap.utils.interpolate(16, 0, proximity));
				setter.opacity(gsap.utils.interpolate(0.64, 1, proximity));
				setter.rotY(gsap.utils.clamp(-8.5, 8.5, delta * 18));
				setter.schematicX?.(gsap.utils.clamp(-24, 24, delta * 56));
				setter.labelX?.(gsap.utils.clamp(-11, 11, delta * 24));
				setter.card.classList.toggle('is-active', i === activeIdx);
			});
		};

		const reel = gsap
			.timeline({
				defaults: { ease: 'none' },
				scrollTrigger: {
					trigger: stage,
					start: 'top top',
					end: () => `+=${distance()}`,
					pin: true,
					// Refresh the pin before measuring chapters below its spacer.
					refreshPriority: 1,
					scrub: 0.65,
					invalidateOnRefresh: true,
					onUpdate: (self) => updateReelChoreography(self.progress, self.getVelocity()),
					onScrubComplete: () => setTrackSkew(0)
				}
			})
			.to(track, { x: () => -distance() }, 0)
			.fromTo(find('[data-reel-progress]'), { scaleX: 0.04 }, { scaleX: 1 }, 0);

		activeReelTrigger = reel.scrollTrigger ?? null;
		updateReelChoreography(0, 0);

		function showFocused(event: FocusEvent) {
			const link = event.target;
			const trigger = reel.scrollTrigger;
			if (!(link instanceof HTMLElement) || !trigger) return;
			const bounds = link.getBoundingClientRect();
			const area = gallery.getBoundingClientRect();
			if (
				bounds.left >= area.left + 8 &&
				bounds.right <= area.right - 8 &&
				bounds.top >= 0 &&
				bounds.bottom <= innerHeight
			)
				return;
			const left = link.closest<HTMLElement>('.case-card')?.offsetLeft ?? 0;
			const progress = gsap.utils.clamp(0, 1, left / Math.max(distance(), 1));
			window.scrollTo({
				top: trigger.start + progress * (trigger.end - trigger.start),
				behavior: 'instant'
			});
		}
		gallery.addEventListener('focusin', showFocused);
		return () => {
			skewResetCall?.kill();
			cleanups.forEach((fn) => fn());
			gallery.removeEventListener('focusin', showFocused);
			gallery.classList.remove('is-pinned');
			experiences.classList.remove('is-stacking');
			activeReelTrigger = null;
			activeExperienceSlides = [];
		};
	});

	media.add(
		'(width < 1000px) and (prefers-reduced-motion: no-preference), (height < 720px) and (prefers-reduced-motion: no-preference)',
		() => {
			// Compact layouts use a shallow vertical handoff and keep the project reel in document flow.
			gsap
				.timeline({
					defaults: { ease: 'none' },
					scrollTrigger: {
						trigger: '.hero-scene',
						start: 'center 72%',
						end: 'bottom 22%',
						scrub: 0.5
					}
				})
				.to(select('[data-window]')[0], { xPercent: 10, yPercent: -24, rotationY: -14 }, 0)
				.to(select('[data-window]')[1], { xPercent: -9, yPercent: 17 }, 0)
				.to(portrait, { yPercent: 12, rotation: 0, scale: 0.96 }, 0);

			// Give compact/mobile moving cards soulful scroll arrivals too
			select<HTMLElement>('[data-card]').forEach((card) => {
				gsap.from(card, {
					y: 28,
					scale: 0.97,
					opacity: 0.35,
					ease: 'none',
					scrollTrigger: {
						trigger: card,
						start: 'top 95%',
						end: 'top 62%',
						scrub: 0.45
					}
				});
			});

			select<HTMLElement>('.case-card').forEach((card) => {
				gsap.from(card, {
					y: 26,
					scale: 0.97,
					opacity: 0.38,
					ease: 'none',
					scrollTrigger: {
						trigger: card,
						start: 'top 95%',
						end: 'top 64%',
						scrub: 0.45
					}
				});
			});
		}
	);

	let mounted = true;
	void document.fonts.ready.then(() => {
		if (mounted) ScrollTrigger.refresh();
	});

	return {
		scrollToExperience(index: number) {
			const slides = activeExperienceSlides.length
				? activeExperienceSlides
				: select<HTMLElement>('.experience-slide');
			const target = slides[gsap.utils.clamp(0, slides.length - 1, index)];
			if (!target) return;
			const top = target.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.14;
			window.scrollTo({ top, behavior: 'smooth' });
		},
		scrollToWork(index: number) {
			const cards = select<HTMLElement>('.case-card');
			const clamped = gsap.utils.clamp(0, Math.max(cards.length - 1, 0), index);
			if (activeReelTrigger && cards.length > 1) {
				const progress = clamped / (cards.length - 1);
				const top =
					activeReelTrigger.start + progress * (activeReelTrigger.end - activeReelTrigger.start);
				window.scrollTo({ top, behavior: 'smooth' });
				return;
			}
			cards[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
		},
		destroy() {
			mounted = false;
			media.revert();
		}
	};
}
