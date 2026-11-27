import articles from '#lib/articles.json';

export function load() {
	return { articles: articles.map(({ title, slug }) => ({ title, slug })) };
}
