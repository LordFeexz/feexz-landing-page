import { error } from '@sveltejs/kit';
import { products } from '#lib/content.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => products.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const product = products.find(({ slug }) => slug === params.slug);
	if (!product) error(404, 'Product not found');
	return { product };
};

export const prerender = true;
