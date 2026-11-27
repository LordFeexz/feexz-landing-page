import articles from '#lib/articles.json';
import { products, site, work } from '#lib/content.js';

export const prerender = true;

export function GET() {
	const pages: string[] = ['/', '/about', '/work', '/products', '/lab', '/blog', '/contact']
		.concat(work.map(({ slug }) => `/work/${slug}`))
		.concat(products.map(({ slug }) => `/products/${slug}`))
		.concat(articles.map(({ slug }) => `/blog/${slug}`));

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((path) => `<url><loc>${site.origin}${path}</loc></url>`).join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml; charset=utf-8' } }
	);
}
