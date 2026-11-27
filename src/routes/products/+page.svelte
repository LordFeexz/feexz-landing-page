<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { products } from '#lib/content.js';
</script>

<Seo
	title="Independent Products — Ananda Fiqri"
	path="/products"
	image="/og/products.png"
	imageAlt="Independent Products — Role Mate, Digitool, Blog Press, and HorasTech"
	description="Explore Role Mate, Digitool, Blog Press, and HorasTech by Ananda Fiqri."
/>
<section class="shell article-page">
	<h1>Independent products.</h1>
	<p class="article-intro">
		Four ideas I’ve developed into products and services, from career tools to technology
		consulting.
	</p>
	<div class="archive-list case-archive product-archive">
		{#each products as product (product.slug)}
			<article>
				<div style:--product-paper={product.palette} class="catalog-window">
					<ProductFrame {product} />
				</div>
				<div>
					<span class="mono">{product.category}</span>
					<h2>
						<a href={resolve('/products/[slug]', { slug: product.slug })}>
							{product.name}
							<ArrowUpRight size={23} />
						</a>
					</h2>
					<p>{product.tagline}</p>
				</div>
			</article>
		{/each}
	</div>
</section>
