<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { onAnimeCardAccent } from '#lib/anime-motion.js';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { products } from '#lib/content.js';
	import { buildProductsListSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';

	const productsSchema = buildProductsListSchema();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->

<Seo
	title="Independent Products — Ananda Fiqri"
	path="/products"
	image="/og/products.png"
	imageAlt="Independent Products — Role Mate, Digitool, Blog Press, and HorasTech"
	description="Explore Role Mate, Digitool, Blog Press, and HorasTech by Ananda Fiqri."
	schema={productsSchema}
/>

{#if visualTheme.current === 'anime'}
	<section class="anime-page anime-section shell" data-anime-motion>
		<header class="anime-subpage-header">
			<p class="anime-eyeline">
				<span class="anime-issue-tag mono">PRODUCTS</span>
				<span class="mono">Built &amp; shipped</span>
			</p>
			<h1 class="anime-page-title">Independent products.</h1>
			<p class="anime-hero-summary">
				Four ideas I’ve developed into products and services, from career tools to technology
				consulting.
			</p>
		</header>

		<div class="anime-products-grid">
			{#each products as product, i (product.slug)}
				<article
					class="anime-product-card"
					style:--anime-product-tint={product.palette}
					onpointerenter={onAnimeCardAccent}
					onfocusin={onAnimeCardAccent}
				>
					<span class="anime-card-slash" aria-hidden="true"></span>
					<div class="anime-product-media">
						<div class="anime-product-frame">
							<ProductFrame {product} />
						</div>
						<span class="anime-product-host mono">{new URL(product.url).hostname}</span>
					</div>
					<div class="anime-product-copy">
						<p class="mono anime-card-kicker">
							<span>{String(i + 1).padStart(2, '0')}</span>
							<span>{product.category}</span>
						</p>
						<h2>
							<a
								class="anime-card-link"
								href={withThemeHref(
									resolve('/products/[slug]', { slug: product.slug }),
									visualTheme.linkTheme
								)}
							>
								<span>{product.name}</span>
								<ArrowUpRight
									class="anime-card-arrow"
									size={22}
									strokeWidth={2.4}
									aria-hidden="true"
								/>
							</a>
						</h2>
						<p class="anime-card-teaser">{product.tagline}</p>
						<ul class="anime-tags anime-tags-compact" aria-label="Features">
							{#each product.features as feature (feature)}
								<li class="mono">{feature}</li>
							{/each}
						</ul>
					</div>
				</article>
			{/each}
		</div>
	</section>
{:else}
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
							<a
								href={withThemeHref(
									resolve('/products/[slug]', { slug: product.slug }),
									visualTheme.linkTheme
								)}
							>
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
{/if}
