import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const site = 'https://blog.ditorifki.my.id';

function rehypeExternalLinks() {
	return (tree) => {
		const visit = (node) => {
			if (
				node.type === 'element' &&
				node.tagName === 'a' &&
				typeof node.properties?.href === 'string' &&
				/^https?:\/\//.test(node.properties.href) &&
				!node.properties.href.startsWith(site)
			) {
				node.properties.target = '_blank';
				node.properties.rel = ['noopener', 'noreferrer'];
			}
			node.children?.forEach(visit);
		};
		visit(tree);
	};
}

export default defineConfig({
	site,

	markdown: {
		processor: unified({
			rehypePlugins: [rehypeExternalLinks],
		}),
	},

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
