import { redirect } from '@sveltejs/kit';
import { site } from '#lib/content.js';

export const prerender = true;

export function GET() {
	redirect(308, `/${site.resume}`);
}
