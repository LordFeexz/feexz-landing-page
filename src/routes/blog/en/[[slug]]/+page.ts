import type { EntryGenerator, PageLoad } from './$types';
import articles from '#lib/articles.json';

export const prerender = 'auto';

export const entries: EntryGenerator = () => {
	const list: Array<{ slug?: string }> = [{}];
	for (const { slug } of articles) list.push({ slug });
	return list;
};

export const load: PageLoad = ({ params }) => {
	const article = articles.find(({ slug }) => slug === params.slug);
	return { destination: article ? `/blog/${article.slug}` : '/blog' };
};
