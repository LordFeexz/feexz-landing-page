<script lang="ts">
	import { asset } from '$app/paths';
	import { onMount } from 'svelte';
	import type { CharacterFireScene } from '#lib/character-fire.js';

	let canvas: HTMLCanvasElement;
	let ready = $state(false);
	let scene: CharacterFireScene | undefined;

	onMount(() => {
		let active = true;
		void import('#lib/character-fire.js')
			.then(({ createCharacterFireScene }) =>
				createCharacterFireScene(canvas, asset('media/anime-character-v1.png'), (value) => {
					if (active) ready = value;
				})
			)
			.then((created) => {
				if (active) {
					scene = created;
				} else created.destroy();
			})
			.catch(() => {
				// The prerendered portrait remains visible when the GPU or image cannot load.
			});
		return () => {
			active = false;
			scene?.destroy();
		};
	});

</script>

<div class="character-fire-scene" class:is-ready={ready}>
	<img
		class="character-fire-poster"
		src={asset('media/anime-character-v1.png')}
		width="1024"
		height="1536"
		alt="Ananda Fiqri illustrated in cyber-pop anime style wearing a black, violet, and acid-lime jacket"
		loading="eager"
		decoding="async"
	/>
	<canvas class="character-fire-canvas" bind:this={canvas} aria-hidden="true"></canvas>
</div>

<style>
	.character-fire-scene {
		position: relative;
		z-index: 2;
		width: min(100%, 410px);
		aspect-ratio: 2 / 3;
	}
	.character-fire-poster,
	.character-fire-canvas {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	.character-fire-canvas {
		position: absolute;
		inset: 0;
		opacity: 0;
	}
	.is-ready .character-fire-canvas {
		opacity: 1;
	}
	.is-ready .character-fire-poster {
		opacity: 0;
	}
</style>
