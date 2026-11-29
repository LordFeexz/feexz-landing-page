import { error } from '@sveltejs/kit';
import { work } from '#lib/content.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => work.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const project = work.find(({ slug }) => slug === params.slug);
	if (!project) error(404, 'Case study not found');
	return { project };
};

export const prerender = true;
