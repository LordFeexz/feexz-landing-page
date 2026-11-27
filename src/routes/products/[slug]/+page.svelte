<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const product = $derived(data.product);
</script>

<Seo
	title={`${product.name} — Ananda Fiqri`}
	description={product.tagline}
	path="/products/{product.slug}"
	image="/og/product-{product.slug}.png"
	imageAlt={`${product.name} — ${product.tagline}`}
/>
<article class="shell article-page">
	<a class="text-link mb-6" href={resolve('/products')}>
		<ArrowLeft size={18} /> Independent products
	</a>
	<p class="eyeline">{product.category}</p>
	<h1>{product.name}</h1>
	<p class="article-intro">{product.tagline}</p>
	<a class="primary-link" href={product.url} rel="external">
		Visit {product.name}
		<ArrowUpRight size={17} />
	</a>
	<div class="article-media">
		<div class="product-stage" style:--product-paper={product.palette}>
			<ProductFrame {product} eager />
		</div>
	</div>
	<div class="detail-body">
		<h2>What it does</h2>
		<p>{product.body}</p>
		<ul class="tags" aria-label="Features">
			{#each product.features as feature (feature)}<li>{feature}</li>{/each}
		</ul>
	</div>
</article>
