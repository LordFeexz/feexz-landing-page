import {
	education,
	fullExperience,
	journey,
	lab,
	products,
	site,
	socials,
	work
} from '#lib/content.js';

export type JsonLdNode = Record<string, unknown>;

export interface JsonLdGraph {
	'@context': 'https://schema.org';
	'@graph': JsonLdNode[];
}

export interface ArticleBlock {
	tag: string;
	text: string;
}

export interface ArticleSummary {
	slug: string;
	title: string;
}

export interface ArticleDetail extends ArticleSummary {
	blocks: readonly ArticleBlock[];
}

const ORIGIN = site.origin.replace(/\/$/, '');
const HOME_URL = `${ORIGIN}/`;
const PERSON_ID = `${ORIGIN}/#person`;
const WEBSITE_ID = `${ORIGIN}/#website`;

const WEB_APP_PRODUCT_SLUGS = new Set(['role-mate', 'blog-press']);

function absUrl(path: string): string {
	return new URL(path, ORIGIN).href;
}

function pageId(path: string, fragment = 'webpage'): string {
	return path === '/' ? `${ORIGIN}/#${fragment}` : `${absUrl(path)}#${fragment}`;
}

function basePerson(extra: JsonLdNode = {}): JsonLdNode {
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: site.name,
		url: HOME_URL,
		...extra
	};
}

function baseWebsite(): JsonLdNode {
	return {
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		name: site.name,
		url: HOME_URL,
		publisher: { '@id': PERSON_ID }
	};
}

function breadcrumbList(
	path: string,
	items: ReadonlyArray<{ name: string; url: string }>
): JsonLdNode {
	return {
		'@type': 'BreadcrumbList',
		'@id': pageId(path, 'breadcrumb'),
		itemListElement: items.map((item, idx) => ({
			'@type': 'ListItem',
			position: idx + 1,
			name: item.name,
			item: item.url
		}))
	};
}

export function serializeJsonLd(graph: JsonLdGraph): string {
	return JSON.stringify(graph)
		.replaceAll('<', '\\u003c')
		.replaceAll('>', '\\u003e')
		.replaceAll('&', '\\u0026')
		.replaceAll('\u2028', '\\u2028')
		.replaceAll('\u2029', '\\u2029');
}

export function buildHomeSchema(): JsonLdGraph {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson({
				jobTitle: 'Software Engineer',
				image: absUrl('/media/portrait.webp'),
				sameAs: [site.linkedin, site.github, site.instagram]
			}),
			baseWebsite(),
			{
				'@type': 'ProfilePage',
				'@id': pageId('/'),
				url: HOME_URL,
				name: 'Ananda Fiqri — Software Engineer & Product Builder',
				description: site.description,
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/home.png')
				},
				mainEntity: { '@id': PERSON_ID },
				hasPart: journey.map((beat) => ({
					'@type': 'WebPageElement',
					name: beat.title,
					text: beat.body
				}))
			}
		]
	};
}

export function buildAboutSchema(): JsonLdGraph {
	const path = '/about';
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson({
				jobTitle: 'Software Engineer',
				image: absUrl('/media/portrait.webp')
			}),
			baseWebsite(),
			{
				'@type': 'ProfilePage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'About Ananda Fiqri',
				description:
					'Ananda Fiqri’s path from full-stack JavaScript training to backend engineering, technical leadership, and independent products.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/about.png')
				},
				mainEntity: { '@id': PERSON_ID },
				hasPart: [
					...journey.map((beat) => ({
						'@type': 'WebPageElement',
						name: beat.title,
						text: `${beat.time}\n${beat.body}`
					})),
					...fullExperience.map((item) => ({
						'@type': 'WebPageElement',
						name: item.name,
						text: `${item.period}\n${item.role}\n${item.body}`
					})),
					...education.map((item) => ({
						'@type': 'WebPageElement',
						name: item.name,
						text: `${item.period}\n${item.detail}`
					}))
				]
			}
		]
	};
}

export function buildWorkListSchema(): JsonLdGraph {
	const path = '/work';
	const itemsId = pageId(path, 'items');
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'CollectionPage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'Selected Work — Ananda Fiqri',
				description:
					'Engineering case studies across digital publishing, enterprise procurement, healthcare systems, and real-time social platforms.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/work.png')
				},
				mainEntity: { '@id': itemsId }
			},
			{
				'@type': 'ItemList',
				'@id': itemsId,
				name: 'Selected Work — Ananda Fiqri',
				numberOfItems: work.length,
				itemListElement: work.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'CreativeWork',
						name: project.name,
						url: absUrl(`/work/${project.slug}`),
						description: project.teaser
					}
				}))
			}
		]
	};
}

export function buildWorkDetailSchema(project: (typeof work)[number]): JsonLdGraph {
	const path = `/work/${project.slug}`;
	const canonical = absUrl(path);
	const webPageId = pageId(path);
	const caseStudyId = pageId(path, 'case-study');
	const imageUrl = absUrl(`/og/work-${project.slug}.png`);
	const articleBody = [
		`The problem\n${project.problem}`,
		`My contribution\n${project.contribution}`,
		`Engineering decisions\n${project.decisions}`,
		`Outcome\n${project.outcome}`
	].join('\n\n');

	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'WebPage',
				'@id': webPageId,
				url: canonical,
				name: `${project.name} Case Study — Ananda Fiqri`,
				description: project.teaser,
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: imageUrl
				},
				breadcrumb: { '@id': pageId(path, 'breadcrumb') },
				mainEntity: { '@id': caseStudyId }
			},
			breadcrumbList(path, [
				{ name: 'Selected work', url: absUrl('/work') },
				{ name: project.name, url: canonical }
			]),
			{
				'@type': 'Article',
				'@id': caseStudyId,
				url: canonical,
				headline: `${project.name} Case Study`,
				description: project.teaser,
				author: { '@id': PERSON_ID },
				mainEntityOfPage: { '@id': webPageId },
				image: imageUrl,
				articleSection: project.category,
				keywords: [...project.stack],
				articleBody
			}
		]
	};
}

export function buildProductsListSchema(): JsonLdGraph {
	const path = '/products';
	const itemsId = pageId(path, 'items');
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'CollectionPage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'Independent Products — Ananda Fiqri',
				description: 'Explore Role Mate, Digitool, Blog Press, and HorasTech by Ananda Fiqri.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/products.png')
				},
				mainEntity: { '@id': itemsId }
			},
			{
				'@type': 'ItemList',
				'@id': itemsId,
				name: 'Independent Products — Ananda Fiqri',
				numberOfItems: products.length,
				itemListElement: products.map((product, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'WebPage',
						name: product.name,
						url: absUrl(`/products/${product.slug}`),
						description: product.tagline
					}
				}))
			}
		]
	};
}

export function buildProductDetailSchema(product: (typeof products)[number]): JsonLdGraph {
	const path = `/products/${product.slug}`;
	const canonical = absUrl(path);
	const webPageId = pageId(path);
	const productId = pageId(path, 'product');
	const imageUrl = absUrl(`/og/product-${product.slug}.png`);
	const isWebApp = WEB_APP_PRODUCT_SLUGS.has(product.slug);

	const productEntity: JsonLdNode = isWebApp
		? {
				'@type': 'WebApplication',
				'@id': productId,
				name: product.name,
				url: product.url,
				description: product.body,
				mainEntityOfPage: { '@id': webPageId },
				applicationCategory: product.category,
				featureList: [...product.features]
			}
		: {
				'@type': 'WebSite',
				'@id': productId,
				name: product.name,
				url: product.url,
				description: product.body,
				mainEntityOfPage: { '@id': webPageId }
			};

	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'WebPage',
				'@id': webPageId,
				url: canonical,
				name: `${product.name} — Ananda Fiqri`,
				description: product.tagline,
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: imageUrl
				},
				breadcrumb: { '@id': pageId(path, 'breadcrumb') },
				mainEntity: { '@id': productId }
			},
			breadcrumbList(path, [
				{ name: 'Independent products', url: absUrl('/products') },
				{ name: product.name, url: canonical }
			]),
			productEntity
		]
	};
}

export function buildBlogListSchema(articles: readonly ArticleSummary[]): JsonLdGraph {
	const path = '/blog';
	const itemsId = pageId(path, 'items');
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'CollectionPage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'Writing — Ananda Fiqri',
				description: 'Ananda Fiqri’s engineering notes on APIs, database behavior, and JavaScript.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/blog.png')
				},
				mainEntity: { '@id': itemsId }
			},
			{
				'@type': 'ItemList',
				'@id': itemsId,
				name: 'Writing — Ananda Fiqri',
				numberOfItems: articles.length,
				itemListElement: articles.map((article, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'BlogPosting',
						headline: article.title,
						url: absUrl(`/blog/${article.slug}`),
						author: { '@id': PERSON_ID }
					}
				}))
			}
		]
	};
}

export function buildBlogPostSchema(article: ArticleDetail, description?: string): JsonLdGraph {
	const path = `/blog/${article.slug}`;
	const canonical = absUrl(path);
	const webPageId = pageId(path);
	const articleId = pageId(path, 'article');
	const imageUrl = absUrl(`/og/blog-${article.slug}.png`);
	const resolvedDescription =
		description ??
		article.blocks.find(({ tag }) => tag === 'p')?.text.slice(0, 152) ??
		article.title;
	const articleBody = article.blocks.map(({ text }) => text).join('\n\n');

	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'WebPage',
				'@id': webPageId,
				url: canonical,
				name: `${article.title} — Ananda Fiqri`,
				description: resolvedDescription,
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: imageUrl
				},
				breadcrumb: { '@id': pageId(path, 'breadcrumb') },
				mainEntity: { '@id': articleId }
			},
			breadcrumbList(path, [
				{ name: 'Writing', url: absUrl('/blog') },
				{ name: article.title, url: canonical }
			]),
			{
				'@type': 'BlogPosting',
				'@id': articleId,
				url: canonical,
				headline: article.title,
				description: resolvedDescription,
				author: { '@id': PERSON_ID },
				mainEntityOfPage: { '@id': webPageId },
				articleSection: 'Engineering',
				image: imageUrl,
				articleBody
			}
		]
	};
}

export function buildContactSchema(): JsonLdGraph {
	const path = '/contact';
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson({
				email: site.email,
				sameAs: socials.map((item) => item.href)
			}),
			baseWebsite(),
			{
				'@type': 'ContactPage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'Contact — Ananda Fiqri',
				description: 'Connect with Ananda Fiqri on LinkedIn, GitHub, Instagram, Discord, or email.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/contact.png')
				},
				mainEntity: { '@id': PERSON_ID }
			}
		]
	};
}

export function buildLabSchema(): JsonLdGraph {
	const path = '/lab';
	const itemsId = pageId(path, 'items');
	return {
		'@context': 'https://schema.org',
		'@graph': [
			basePerson(),
			baseWebsite(),
			{
				'@type': 'CollectionPage',
				'@id': pageId(path),
				url: absUrl(path),
				name: 'Lab — Ananda Fiqri',
				description:
					'Small programming experiments by Ananda Fiqri including traffic-tracker, DAPS Official, Rust, Python, and OpenCV.',
				isPartOf: { '@id': WEBSITE_ID },
				about: { '@id': PERSON_ID },
				primaryImageOfPage: {
					'@type': 'ImageObject',
					url: absUrl('/og/lab.png')
				},
				mainEntity: { '@id': itemsId }
			},
			{
				'@type': 'ItemList',
				'@id': itemsId,
				name: 'Lab — Ananda Fiqri',
				numberOfItems: lab.length,
				itemListElement: lab.map((experiment, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'CreativeWork',
						name: experiment.name,
						description: experiment.body,
						url: experiment.url
					}
				}))
			}
		]
	};
}
