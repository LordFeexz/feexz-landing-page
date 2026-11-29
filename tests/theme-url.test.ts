import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	buildRedirectTarget,
	buildThemeUrl,
	logoPathForTheme,
	parseVisualTheme,
	resolveVisualTheme,
	withThemeHref
} from '../src/lib/theme-url.js';

void describe('theme precedence and parsing', () => {
	void it('accepts only exact original and anime values', () => {
		assert.equal(parseVisualTheme('anime'), 'anime');
		assert.equal(parseVisualTheme('original'), 'original');
		assert.equal(parseVisualTheme('ANIME'), null);
		assert.equal(parseVisualTheme(''), null);
		assert.equal(parseVisualTheme('cyberpunk'), null);
		assert.equal(parseVisualTheme(null), null);
	});

	void it('gives explicit URL theme precedence over stored preference', () => {
		assert.equal(resolveVisualTheme('?theme=anime', 'original'), 'anime');
		assert.equal(resolveVisualTheme('?theme=original', 'anime'), 'original');
	});

	void it('falls back to stored preference when URL param is missing or invalid', () => {
		assert.equal(resolveVisualTheme('', 'anime'), 'anime');
		assert.equal(resolveVisualTheme('?theme=invalid', 'anime'), 'anime');
		assert.equal(resolveVisualTheme('?foo=bar', 'original'), 'original');
	});

	void it('defaults to original when both URL and storage are absent or invalid', () => {
		assert.equal(resolveVisualTheme('', null), 'original');
		assert.equal(resolveVisualTheme('?theme=unknown', 'bad-value'), 'original');
		// URL theme still works when storage is blocked (null)
		assert.equal(resolveVisualTheme('?theme=anime', null), 'anime');
	});
});

void describe('shareable URLs and navigation preservation', () => {
	void it('updates only theme query param while preserving pathname, unrelated params, and hash', () => {
		assert.equal(
			buildThemeUrl('https://example.com/work?ref=cv&page=2#top', 'anime'),
			'https://example.com/work?ref=cv&page=2&theme=anime#top'
		);
		assert.equal(
			buildThemeUrl('https://example.com/blog/async-api?theme=anime#code', 'original'),
			'https://example.com/blog/async-api?theme=original#code'
		);
	});

	void it('carries anime theme on same-site rendered routes and skips external/hash/assets', () => {
		assert.equal(withThemeHref('/work', 'anime'), '/work?theme=anime');
		assert.equal(withThemeHref('/work', 'original'), '/work?theme=original');
		assert.equal(withThemeHref('/work', null), '/work');
		assert.equal(withThemeHref('../work?ref=a#top', 'anime'), '../work?ref=a&theme=anime#top');
		assert.equal(
			withThemeHref('/work/kenari?ref=home#outcome', 'anime'),
			'/work/kenari?ref=home&theme=anime#outcome'
		);
		// Preserves explicit valid theme already present on destination
		assert.equal(withThemeHref('/about?theme=original', 'anime'), '/about?theme=original');
		// Leaves hash-only, external, mailto, PDFs, and static assets untouched
		assert.equal(withThemeHref('#journey', 'anime'), '#journey');
		assert.equal(
			withThemeHref('https://github.com/LordFeexz', 'anime'),
			'https://github.com/LordFeexz'
		);
		assert.equal(
			withThemeHref('mailto:anandafiqri1403@gmail.com', 'anime'),
			'mailto:anandafiqri1403@gmail.com'
		);
		assert.equal(withThemeHref('/ananda-fiqri-resume.pdf', 'anime'), '/ananda-fiqri-resume.pdf');
		assert.equal(
			withThemeHref('/assets/Ananda-Fiqri-Resume.pdf', 'anime'),
			'/assets/Ananda-Fiqri-Resume.pdf'
		);
		assert.equal(withThemeHref('/robots.txt', 'anime'), '/robots.txt');
		assert.equal(withThemeHref('/sitemap.xml', 'anime'), '/sitemap.xml');
	});

	void it('carries valid theme intent across same-site compatibility redirects only', () => {
		assert.equal(
			buildRedirectTarget('/work/forum-gamers', '?theme=anime'),
			'/work/forum-gamers?theme=anime'
		);
		assert.equal(
			buildRedirectTarget('/blog/async-api', '?theme=original'),
			'/blog/async-api?theme=original'
		);
		assert.equal(buildRedirectTarget('/work/forum-gamers', '?theme=bogus'), '/work/forum-gamers');
		assert.equal(
			buildRedirectTarget('https://github.com/LordFeexz/mukta-chain', '?theme=anime'),
			'https://github.com/LordFeexz/mukta-chain'
		);
	});

	void it('resolves theme logo paths without /static prefix', () => {
		assert.equal(logoPathForTheme('original'), 'brand/original/logo.svg');
		assert.equal(logoPathForTheme('anime'), 'brand/anime/logo.svg');
	});
});
