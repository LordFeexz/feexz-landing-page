import { redirect } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import articles from '#lib/articles.json';

export const prerender = 'auto';
export const entries: EntryGenerator = () => {
	const list: Array<{ slug?: string }> = [{}];
	for (const { slug } of articles) list.push({ slug });
	return list;
};

export const load: PageServerLoad = ({ params }) => {
	const article = articles.find(({ slug }) => slug === params.slug);
	redirect(308, article ? `/blog/${article.slug}` : '/blog');
};
