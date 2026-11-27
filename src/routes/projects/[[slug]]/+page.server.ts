import { redirect } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';

const projects: Record<string, string> = {
	'forum-gamers': '/work/forum-gamers',
	'serene-apps': '/work/serene',
	hackpark: '/work',
	'cv-score': 'https://www.skor-cv-mu.my.id/?lang=id',
	'personal-website': '/',
	'portfolio-website-old': 'https://ananda-fiqri.vercel.app/',
	'mukta-chain': 'https://github.com/LordFeexz/mukta-chain',
	'face-recognition-ai': 'https://github.com/LordFeexz/simple-face-reconigtion'
};

export const prerender = 'auto';
export const entries: EntryGenerator = () => {
	const list: Array<{ slug?: string }> = [{}];
	for (const slug of Object.keys(projects)) list.push({ slug });
	return list;
};

export const load: PageServerLoad = ({ params }) => {
	const slug = params.slug ?? '';
	const destination = Object.hasOwn(projects, slug) ? projects[slug] : '/work';
	redirect(308, destination, {
		external: [
			'https://www.skor-cv-mu.my.id',
			'https://ananda-fiqri.vercel.app',
			'https://github.com'
		]
	});
};
