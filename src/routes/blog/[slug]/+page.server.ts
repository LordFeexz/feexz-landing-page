import { error } from '@sveltejs/kit';
import articles from '#lib/articles.json';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => articles.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const article = articles.find(({ slug }) => slug === params.slug);
	if (!article) error(404, 'Article not found');
	return { article };
};
