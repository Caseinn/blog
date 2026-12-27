import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '@/lib/llms';
import { getAllPosts } from '@/lib/posts';
import { resolveSiteOrigin } from '@/lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const posts = await getAllPosts();
	const origin = resolveSiteOrigin(site);
	return new Response(buildLlmsTxt(origin, posts), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
