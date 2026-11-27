<script lang="ts">
	let { image = 'story', eager = false }: { image?: 'story' | 'portrait'; eager?: boolean } =
		$props();
	const isStory = $derived(image === 'story');
</script>

<img
	src="/media/{image}.webp"
	srcset="/media/{image}-384.webp 384w, /media/{image}.webp {isStory ? 768 : 400}w"
	sizes="(max-width: 700px) 75vw, 36vw"
	width={isStory ? 768 : 400}
	height={isStory ? 1024 : 400}
	alt="Ananda Fiqri"
	loading={eager ? 'eager' : 'lazy'}
	fetchpriority={eager ? 'high' : 'auto'}
	decoding="async"
/>
