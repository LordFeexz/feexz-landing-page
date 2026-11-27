export const site = {
	name: 'Ananda Fiqri',
	origin: 'https://ananda-fiqri-personal-website.vercel.app',
	description:
		'Ananda Fiqri is a full-stack software engineer and technical lead in Indonesia working across backend systems, AI-enabled products, and independent software.',
	location: 'Tebing Tinggi, North Sumatra, Indonesia',
	email: 'anandafiqri1403@gmail.com',
	github: 'https://github.com/LordFeexz',
	linkedin: 'https://www.linkedin.com/in/ananda-fiqri/',
	instagram: 'https://www.instagram.com/anandafiqri1403',
	discord: 'https://discord.com/users/330341010926206976',
	resume: 'ananda-fiqri-resume.pdf'
} as const;

export const socials = [
	{
		id: 'linkedin',
		name: 'LinkedIn',
		handle: 'in/ananda-fiqri',
		href: site.linkedin,
		note: 'Work inquiries, engineering roles, and direct messages.'
	},
	{
		id: 'github',
		name: 'GitHub',
		handle: '@LordFeexz',
		href: site.github,
		note: 'Public repositories, backend services, and experiments.'
	},
	{
		id: 'instagram',
		name: 'Instagram',
		handle: '@anandafiqri1403',
		href: site.instagram,
		note: 'Personal updates and life outside the editor.'
	},
	{
		id: 'discord',
		name: 'Discord',
		handle: '330341010926206976',
		href: site.discord,
		note: 'Quick developer chats and community conversations.'
	}
] as const;

export const journey = [
	{
		time: 'June–November 2022',
		title: 'Learning to build',
		body: 'I studied Full Stack JavaScript at Hacktiv8 Indonesia. That gave me a foundation for building across the stack, from user interfaces to the backend services and databases underneath.'
	},
	{
		time: '2023–2025',
		title: 'Looking under the hood',
		body: 'At Indofund I grew from Backend Developer to Senior Backend Developer, modernizing Go and TypeScript services, designing the Kenari ERP multi-company data model, and building hierarchical authorization. Alongside work, I founded Forum Gamers and contributed to a confidential hospital ERP.'
	},
	{
		time: '2025–2026',
		title: 'Owning the platform end to end',
		body: 'At Migrantimes I stepped into Head of IT, leading a three-person engineering team, consolidating multi-app platforms into a Turborepo, and migrating to SvelteKit—cutting peak server memory from ~5 GB to ~200 MB under rising daily traffic.'
	},
	{
		time: '2025–Present',
		title: 'Taking ownership of the whole product',
		body: 'Through PT Ruang Cipta Digital I build and ship independent products like Role Mate and Digitool—owning product discovery, PostgreSQL and pgvector AI workflows, deployment, and growth from sketch to production.'
	}
];

export interface ExperienceEntry {
	name: string;
	period: string;
	role: string;
	body: string;
	stack: readonly string[];
}

export const experience: readonly ExperienceEntry[] = [
	{
		name: 'Migran Indonesia Intelligence',
		period: 'Nov 2025 – Oct 2026',
		role: 'Head of IT / Fullstack Engineer · Migrantimes',
		body: 'Led a three-person engineering team and owned architecture, development, and VPS operations across publishing, forum, education, and data platforms. Consolidated apps into a Turborepo and migrated to SvelteKit, reducing peak memory from ~5 GB to ~200 MB (~96%) while supporting 3,000–7,000 daily users.',
		stack: ['SvelteKit', 'Turborepo', 'MongoDB', 'Redis', 'Docker', 'Nginx']
	},
	{
		name: 'Indofund',
		period: 'Jan 2023 – Dec 2025',
		role: 'Senior Backend Developer / Backend Developer',
		body: 'Modernized Go and TypeScript backend services with ~60% lower average API response times in Postman comparisons and added Jest coverage reporting. Designed the Kenari ERP multi-company data model, procurement and approval workflows, JWT hierarchical RBAC, and message-broker processing.',
		stack: ['Go', 'TypeScript', 'NestJS', 'PostgreSQL', 'Docker Compose']
	},
	{
		name: 'Solusi Energy Nusantara',
		period: 'Apr 2025 – Jul 2025',
		role: 'Fullstack Engineer',
		body: 'Built and maintained Ruby on Rails applications from initial development through deployment, delivering new product features and stability improvements for existing systems.',
		stack: ['Ruby', 'Ruby on Rails']
	},
	{
		name: 'Dealls',
		period: 'Aug 2024 – Dec 2024',
		role: 'Education Mentor (Part-time)',
		body: 'Mentored learners in skill development and goal-setting through practical guidance, feedback, curated resources, and structured development plans.',
		stack: []
	}
];

export const additionalExperience: readonly ExperienceEntry[] = [
	{
		name: 'PT Ruang Cipta Digital',
		period: 'Sep 2025 – Present',
		role: 'Founder & Senior Full-Stack Engineer',
		body: 'Own product discovery, architecture, full-stack implementation, AI integration, deployment, and maintenance for independent products including Role Mate and Digitool.',
		stack: ['SvelteKit', 'PostgreSQL', 'pgvector', 'OpenAI API', 'TypeScript']
	},
	{
		name: 'AI MRC',
		period: '2026 – Present',
		role: 'Information Technology Consultant',
		body: 'Designed web-application architecture and implemented end-to-end systems with SvelteKit and Hono, guiding technical decisions, runtime monitoring, and operational troubleshooting.',
		stack: ['SvelteKit', 'Hono', 'TypeScript']
	},
	{
		name: 'Balkan Dreams',
		period: 'Mar 2024 – Jun 2024',
		role: 'Full Stack Developer · Client work under NDA',
		body: 'Built frontend and backend modules for a confidential hospital ERP using Go, MongoDB, and React, plus asynchronous RabbitMQ notifications with retry handling. Also developed a developer-focused social app with Next.js, Tailwind CSS, and Mongoose.',
		stack: ['Go', 'MongoDB', 'React', 'RabbitMQ', 'Next.js']
	}
];

export const fullExperience: readonly ExperienceEntry[] = additionalExperience
	.slice(0, 2)
	.concat(experience, additionalExperience.slice(2));

export const education = [
	{
		name: 'Hacktiv8 Indonesia',
		detail: 'Full Stack JavaScript Immersive Bootcamp',
		period: 'Jun–Nov 2022'
	},
	{
		name: 'SMA Negeri 1 Tebing Tinggi',
		detail: 'Science track',
		period: '2018–2021'
	},
	{
		name: 'Google — Prompt Design in Vertex AI',
		detail: 'Skill Badge',
		period: '2025'
	},
	{
		name: 'EF SET English Certificate',
		detail: 'B2 Upper Intermediate (59/100)',
		period: '2025'
	},
	{
		name: 'Google Play Academy',
		detail: 'Google Play Store Listing Certificate',
		period: '2024'
	}
];

export const work = [
	{
		slug: 'migrant-times',
		name: 'Migrant Times',
		category: 'Digital publishing',
		role: 'Head of IT / Fullstack Engineer',
		motif: 'publishing',
		teaser: 'A multi-app publishing portfolio unified in a Turborepo and migrated to SvelteKit.',
		problem:
			'The public platform and internal editorial applications suffered out-of-memory failures around 1,000 daily users, while duplicated Next.js and SvelteKit implementations slowed down landing-page delivery.',
		contribution:
			'Led a three-person engineering team, built forum, education, and data subdomains, consolidated the portfolio into a Turborepo, and owned backend APIs, privacy/consent features, and VPS operations.',
		decisions:
			'Migrated core.migrantimes.com and the public site to SvelteKit so previews and published pages share the exact same components, paired with Redis caching, rate limiting, Docker, PM2, and Nginx.',
		outcome:
			'Reduced peak server memory from ~5 GB to ~200 MB (~96%) and sustained traffic growth to roughly 3,000–7,000 daily visitors without recurring OOM failures.',
		stack: ['SvelteKit', 'Turborepo', 'MongoDB', 'Redis', 'Docker', 'Nginx'],
		external: site.linkedin
	},
	{
		slug: 'kenari',
		name: 'Kenari ERP',
		category: 'Enterprise procurement',
		role: 'Senior Backend Developer · Indofund',
		motif: 'finance',
		teaser:
			'Multi-company procurement workflows and hierarchical access control designed for launch.',
		problem:
			'An enterprise multi-company group needed end-to-end procurement workflows—purchase requests, purchase orders, approvals, inventory, vendor management, and financing—with strict company-boundary isolation.',
		contribution:
			'Designed the PostgreSQL data model, built core procurement and approval workflows, implemented JWT-based hierarchical RBAC, introduced Jest test coverage reporting, and supported Docker Compose and CI/CD.',
		decisions:
			'Modeled parent-child business group authorization so parent organizations can oversee their own child companies without crossing unrelated boundaries, and moved selected cron workloads onto a message broker.',
		outcome:
			'Delivered a tested, multi-level procurement architecture ready for launch alongside ~60% faster average API response times across modernized Indofund Go/TypeScript backend services.',
		stack: ['Go', 'TypeScript', 'NestJS', 'PostgreSQL', 'JWT/RBAC', 'Jest']
	},
	{
		slug: 'hospital-erp',
		name: 'Hospital ERP',
		category: 'Healthcare systems · NDA',
		role: 'Full Stack Developer · Balkan Dreams',
		motif: 'health',
		teaser:
			'Inventory batches, patient workflows, appointments, billing, and resilient async notifications.',
		problem:
			'A confidential clinical operation required unified modules spanning medication batch/expiry inventory, patient workflows, scheduling, billing, and reliable notification delivery.',
		contribution:
			'Built full-stack modules in Go, MongoDB, and React, and implemented asynchronous notification processing with retry handling. Details remain intentionally high level to respect NDA.',
		decisions:
			'Decoupled notification dispatch from request lifecycles using RabbitMQ queues with bounded retry handling so transient failures did not block clinical workflows.',
		outcome:
			'Delivered core operational modules and fault-tolerant asynchronous notifications under confidentiality constraints.',
		stack: ['Go', 'MongoDB', 'React', 'RabbitMQ']
	},
	{
		slug: 'serene',
		name: 'Serene Apps',
		category: 'Mental wellbeing',
		role: 'Full Stack / Backend Developer',
		motif: 'health',
		teaser: 'A mobile health and wellbeing app with nearby care discovery and mood tracking.',
		problem:
			'Users needed a lightweight mobile companion for locating nearby pharmacies and hospitals alongside daily mood tracking and stress self-assessments.',
		contribution:
			'Developed React Native mobile features and designed a compact Go and PostgreSQL backend deployed on AWS EC2.',
		decisions:
			'Kept the relational schema focused and dependencies minimal to keep application footprint and deployment overhead low.',
		outcome:
			'Shipped nearby pharmacy/hospital lookup, mood tracking, and stress self-assessment backed by a lightweight AWS EC2 deployment.',
		stack: ['React Native', 'Go', 'PostgreSQL', 'AWS EC2']
	},
	{
		slug: 'forum-gamers',
		name: 'Forum Gamers',
		category: 'Social platform',
		role: 'Founder & Full-Stack Developer',
		motif: 'social',
		teaser: 'A gaming community and trading platform built on polyglot storage and microservices.',
		problem:
			'A gaming community and trading platform needed real-time messaging, fast search, and scalable data storage suited to distinct access patterns.',
		contribution:
			'Architected and built the platform end to end, combining real-time chat, distributed services, and server-rendered web delivery.',
		decisions:
			'Paired PostgreSQL, MongoDB, Cassandra, Redis, and Elasticsearch for their respective workloads, coordinated via RabbitMQ microservices with Astro SSR for fast page delivery.',
		outcome:
			'Built a working polyglot microservices architecture documented across public repositories.',
		stack: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'RabbitMQ', 'Astro'],
		external: 'https://github.com/forum-gamers'
	}
];

export const products = [
	{
		slug: 'role-mate',
		name: 'Role Mate',
		category: 'AI career platform',
		url: 'https://role-mate.com',
		tagline: 'From a first CV to AI-assisted job matching and applications.',
		body: 'Built under PT Ruang Cipta Digital using SvelteKit, PostgreSQL, pgvector, and LLM APIs. Role Mate offers CV building, scoring and optimization, cover-letter generation, job discovery, relevance-oriented job matching, and online portfolios—powered by PostgreSQL full-text search, OpenAI embeddings, and a schema-validated streaming agent harness. Reached hundreds of registered users.',
		features: [
			'CV builder & scoring',
			'pgvector & full-text matching',
			'Streaming AI agent harness',
			'Online portfolios'
		],
		palette: '#d7e5fc',
		image: 'role-mate'
	},
	{
		slug: 'digitool',
		name: 'Digitool',
		category: 'Digital marketplace',
		url: 'https://dgtool.my.id',
		tagline: 'A storefront for practical digital resources and affiliate workflows.',
		body: 'Architected and built under PT Ruang Cipta Digital, Digitool is an Indonesian digital marketplace featuring editable CV templates, presentation assets, practical guides, and affiliate-oriented workflows.',
		features: ['Product catalog', 'Editable templates', 'Digital downloads', 'Affiliate workflows'],
		palette: '#ecdfcb',
		image: 'digitool'
	},
	{
		slug: 'blog-press',
		name: 'Blog Press',
		category: 'Publishing',
		url: 'https://www.blog-press.site',
		tagline: 'A place to write and publish on the web.',
		body: 'Blog Press is a publishing platform built around creating a blog and publishing articles, with AI-assisted drafting and SEO features. Its interface supports English and Indonesian.',
		features: ['AI-assisted drafting', 'Article publishing', 'English and Indonesian'],
		palette: '#e4dcf6',
		image: 'blog-press'
	},
	{
		slug: 'horastech',
		name: 'HorasTech',
		category: 'Technology services',
		url: 'https://horastech.com',
		tagline: 'A technology partner for North Sumatra.',
		body: 'HorasTech helps businesses plan, build, and maintain operational systems. Its site offers a guided consultation for software development, IT support, and infrastructure needs.',
		features: ['Software development', 'IT support', 'Infrastructure'],
		palette: '#dcead3',
		image: 'horastech'
	}
];

export const principles = [
	{
		name: 'Architecture',
		body: 'Make boundaries explicit. Separate services when the problem, ownership, or deployment needs call for it.'
	},
	{
		name: 'Maintainability',
		body: 'Keep code readable and put tests around decisions that are expensive to get wrong.'
	},
	{
		name: 'Scalability',
		body: 'Measure where the system slows down. Tune queries, caching, or background work where the evidence points.'
	},
	{
		name: 'Product thinking',
		body: 'Start with the workflow people need to finish. Use that to decide what deserves complexity.'
	},
	{
		name: 'Continuous learning',
		body: 'Try ideas in small projects, then bring what holds up back into production work.'
	}
];

export const lab = [
	{
		name: 'traffic-tracker',
		body: 'An open-source JavaScript npm package published to the ecosystem.',
		url: 'https://www.npmjs.com/package/traffic-tracker'
	},
	{
		name: 'DAPS Official',
		body: 'Led a three-person team building a web platform with Next.js, Tailwind CSS, shadcn/ui, and Strapi.',
		url: 'https://daps-official.com'
	},
	{
		name: 'Mukta Chain',
		body: 'A Rust experiment combining a to-do app with a blockchain.',
		url: 'https://github.com/LordFeexz/mukta-chain'
	},
	{
		name: 'Face Recognition AI',
		body: 'A small face-recognition experiment using Python and OpenCV.',
		url: 'https://github.com/LordFeexz/simple-face-reconigtion'
	},
	{
		name: 'Early portfolio',
		body: 'An earlier version of my portfolio built with Astro.',
		url: 'https://ananda-fiqri.vercel.app/'
	}
];
