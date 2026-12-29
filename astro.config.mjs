import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const site = 'https://blog.ditorifki.my.id';

export default defineConfig({
	site,

	redirects: {
		'/blog': '/archive',
	},

	integrations: [
		react(),
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				return (
					!pathname.startsWith('/404') &&
					!pathname.startsWith('/api/') &&
					!pathname.startsWith('/data/') &&
					pathname !== '/blog' &&
					pathname !== '/blog/'
				);
			},
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
