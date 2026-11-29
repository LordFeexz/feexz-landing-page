<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
	import {
		onAnimePrimaryClick,
		onAnimePrimaryDown,
		onAnimePrimaryRelease
	} from '#lib/anime-motion.js';
	import ProductFrame from '#lib/components/ProductFrame.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { buildProductDetailSchema } from '#lib/seo-schema.js';
	import { withThemeHref } from '#lib/theme-url.js';
	import { visualTheme } from '#lib/theme.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const product = $derived(data.product);
	const schema = $derived(buildProductDetailSchema(product));
	const productsIndexHref = $derived(withThemeHref(resolve('/products'), visualTheme.linkTheme));
</script>

<Seo
	title={`${product.name} — Ananda Fiqri`}
	description={product.tagline}
	path="/products/{product.slug}"
	image="/og/product-{product.slug}.png"
	imageAlt={`${product.name} — ${product.tagline}`}
	{schema}
/>

{#if visualTheme.current === 'anime'}
	<article class="anime-page anime-section shell" data-anime-motion>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="anime-back-link" href={productsIndexHref}>
			<ArrowLeft size={17} strokeWidth={2.4} aria-hidden="true" />
			<span>Independent products</span>
		</a>

		<header class="anime-product-hero">
			<div>
				<p class="anime-eyeline">
					<span class="anime-issue-tag mono">PRODUCT</span>
					<span class="mono">{product.category}</span>
				</p>
				<h1 class="anime-page-title">{product.name}</h1>
				<p class="anime-hero-summary">{product.tagline}</p>
				<a
					class="anime-btn anime-btn-primary"
					href={product.url}
					rel="external"
					onpointerdown={onAnimePrimaryDown}
					onpointerup={onAnimePrimaryRelease}
					onpointerleave={onAnimePrimaryRelease}
					onpointercancel={onAnimePrimaryRelease}
					onclick={onAnimePrimaryClick}
				>
					<span class="anime-btn-slash" aria-hidden="true"></span>
					<span>Visit {product.name}</span>
					<ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
				</a>
			</div>

			<div class="anime-product-showcase" style:--anime-product-tint={product.palette}>
				<div class="anime-product-frame">
					<ProductFrame {product} eager />
				</div>
				<span class="anime-product-host mono">{new URL(product.url).hostname}</span>
			</div>
		</header>

		<section class="anime-chapter-panel anime-product-detail-panel">
			<span class="anime-beat-num mono">OVERVIEW</span>
			<h2>What it does</h2>
			<p>{product.body}</p>
			<ul class="anime-tags" aria-label="Features">
				{#each product.features as feature (feature)}<li class="mono">{feature}</li>{/each}
			</ul>
		</section>
	</article>
{:else}
	<article class="shell article-page">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- withThemeHref wraps resolved paths. -->
		<a class="text-link mb-6" href={productsIndexHref}>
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
{/if}
