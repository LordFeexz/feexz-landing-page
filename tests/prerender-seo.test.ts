import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import articles from '../src/lib/articles.json';
import { products, work } from '../src/lib/content.js';

const PRERENDER_DIR = path.resolve(process.cwd(), '.vercel/output/static');

const expectedRoutes = [
	'/',
	'/about',
	'/work',
	...work.map((item) => `/work/${item.slug}`),
	'/products',
	...products.map((item) => `/products/${item.slug}`),
	'/blog',
	...articles.map((item) => `/blog/${item.slug}`),
	'/contact',
	'/lab'
];

function htmlPathForRoute(route: string): string {
	if (route === '/') return path.join(PRERENDER_DIR, 'index.html');
	const cleaned = route.replace(/^\//, '');
	const direct = path.join(PRERENDER_DIR, `${cleaned}.html`);
	if (existsSync(direct)) return direct;
	return path.join(PRERENDER_DIR, cleaned, 'index.html');
}

void describe('prerendered HTML and page-specific JSON-LD', () => {
	void it('generates prerendered HTML with valid JSON-LD and visible content for all 25 routes', () => {
		assert.equal(expectedRoutes.length, 25);

		for (const route of expectedRoutes) {
			const filePath = htmlPathForRoute(route);
			assert.ok(existsSync(filePath), `Missing prerendered HTML for ${route} at ${filePath}`);
			const html = readFileSync(filePath, 'utf8');

			// Canonical URL must exist and must not contain theme query params
			const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
			assert.ok(canonicalMatch, `Missing canonical link on ${route}`);
			assert.doesNotMatch(canonicalMatch[1], /theme=/);

			// Exactly one application/ld+json script per content page
			const ldMatches = [
				...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)
			];
			assert.equal(ldMatches.length, 1, `Expected 1 JSON-LD script on ${route}`);

			const parsed = JSON.parse(ldMatches[0][1]) as {
				'@context': string;
				'@graph': Array<Record<string, unknown>>;
			};
			assert.equal(parsed['@context'], 'https://schema.org');
			assert.ok(Array.isArray(parsed['@graph']));
			assert.ok(parsed['@graph'].length >= 3);

			// Every @id and url in graph must be absolute and free of theme params
			for (const node of parsed['@graph']) {
				if (typeof node['@id'] === 'string') {
					assert.match(node['@id'], /^https:\/\//);
					assert.doesNotMatch(node['@id'], /theme=/);
				}
				if (typeof node['url'] === 'string') {
					assert.match(node['url'], /^https:\/\//);
					assert.doesNotMatch(node['url'], /theme=/);
				}
			}

			// Main heading exists in prerendered HTML without JS
			assert.match(html, /<h1\b[^>]*>[\s\S]+?<\/h1>/i);
		}
	});

	void it('emits accurate BlogPosting articleBody matching articles.json on every blog route', () => {
		for (const article of articles) {
			const html = readFileSync(htmlPathForRoute(`/blog/${article.slug}`), 'utf8');
			const match = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
			assert.ok(match);
			const parsed = JSON.parse(match[1]) as { '@graph': Array<Record<string, unknown>> };
			const post = parsed['@graph'].find((node) => node['@type'] === 'BlogPosting');
			assert.ok(post);
			assert.equal(post['headline'], article.title);
			assert.equal(post['articleBody'], article.blocks.map((b) => b.text).join('\n\n'));
		}
	});

	void it('uses WebApplication for Role Mate & Blog Press and WebSite for Digitool & HorasTech', () => {
		const expectedTypes: Record<string, string> = {
			'role-mate': 'WebApplication',
			'blog-press': 'WebApplication',
			digitool: 'WebSite',
			horastech: 'WebSite'
		};

		for (const [slug, expectedType] of Object.entries(expectedTypes)) {
			const html = readFileSync(htmlPathForRoute(`/products/${slug}`), 'utf8');
			const match = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
			assert.ok(match);
			const parsed = JSON.parse(match[1]) as { '@graph': Array<Record<string, unknown>> };
			const productNode = parsed['@graph'].find(
				(node) => typeof node['@id'] === 'string' && node['@id'].endsWith('#product')
			);
			assert.equal(productNode?.['@type'], expectedType);
		}
	});

	void it('prerenders compatibility redirect routes without reading searchParams on server', () => {
		for (const redirectRoute of ['/projects', '/projects/forum-gamers', '/blog/en/async-api']) {
			const filePath = htmlPathForRoute(redirectRoute);
			assert.ok(existsSync(filePath), `Missing prerendered redirect for ${redirectRoute}`);
		}
	});
});
