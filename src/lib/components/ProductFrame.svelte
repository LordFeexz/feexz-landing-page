<script lang="ts">
	import type { products } from '#lib/content.js';
	let {
		product,
		eager = false,
		decorative = false
	}: {
		product: (typeof products)[number];
		eager?: boolean;
		decorative?: boolean;
	} = $props();
</script>

<div class="window">
	<div class="window-bar" aria-hidden="true">
		<i></i><i></i><i></i><span>{new URL(product.url).hostname}</span>
	</div>
	<img
		src="/media/{product.image}.webp"
		srcset="/media/{product.image}-480.webp 480w, /media/{product.image}.webp 1280w"
		sizes={decorative ? '(max-width: 700px) 40vw, 23vw' : '(max-width: 760px) 89vw, 62vw'}
		width="1280"
		height="800"
		alt={decorative ? '' : `${product.name} homepage`}
		loading={eager ? 'eager' : 'lazy'}
		decoding="async"
	/>
</div>
