import { gsap } from 'gsap';

export function prefersAnimeMotion(): boolean {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: no-preference)').matches
	);
}

export function onAnimePrimaryDown(event: PointerEvent & { currentTarget: HTMLElement }) {
	if (!prefersAnimeMotion()) return;
	if (event.button !== 0 && event.pointerType === 'mouse') return;
	gsap.to(event.currentTarget, {
		scaleX: 1.045,
		scaleY: 0.91,
		duration: 0.085,
		ease: 'power2.out',
		overwrite: 'auto'
	});
}

export function onAnimePrimaryRelease(event: PointerEvent & { currentTarget: HTMLElement }) {
	if (!prefersAnimeMotion()) {
		gsap.killTweensOf(event.currentTarget);
		gsap.set(event.currentTarget, { clearProps: 'transform' });
		return;
	}
	gsap.to(event.currentTarget, {
		scaleX: 1,
		scaleY: 1,
		duration: 0.34,
		ease: 'back.out(2.5)',
		clearProps: 'transform',
		overwrite: 'auto'
	});
}

export function triggerAnimeSlash(el: HTMLElement) {
	if (!prefersAnimeMotion()) return;
	const slash = el.querySelector<HTMLElement>('.anime-btn-slash');
	if (!slash) return;
	gsap.killTweensOf(slash);
	gsap.fromTo(
		slash,
		{ xPercent: -135, opacity: 0.95 },
		{
			xPercent: 240,
			opacity: 0,
			duration: 0.34,
			ease: 'power3.out'
		}
	);
}

export function onAnimePrimaryClick(event: MouseEvent & { currentTarget: HTMLElement }) {
	triggerAnimeSlash(event.currentTarget);
}

export function onAnimeCardAccent(event: Event & { currentTarget: HTMLElement }) {
	if (!prefersAnimeMotion()) return;
	const slash = event.currentTarget.querySelector<HTMLElement>('.anime-card-slash');
	if (!slash) return;
	gsap.killTweensOf(slash);
	gsap.fromTo(
		slash,
		{ scaleX: 0, opacity: 0.95, transformOrigin: 'left center' },
		{
			scaleX: 1,
			opacity: 0,
			duration: 0.36,
			ease: 'power2.out'
		}
	);
}

export function animateImpactToast(el: HTMLElement | undefined) {
	if (!el || !prefersAnimeMotion()) return;
	gsap.killTweensOf(el);
	gsap.fromTo(
		el,
		{ y: 18, scale: 0.84, rotation: -2.5, opacity: 0 },
		{
			y: 0,
			scale: 1,
			rotation: 0,
			opacity: 1,
			duration: 0.32,
			ease: 'back.out(2.2)',
			clearProps: 'transform,opacity'
		}
	);
}
