import type { APIRoute } from 'astro';
import { getAllPosts } from '@/lib/posts';
import { buildPostsApi } from '@/lib/posts-api';
import { resolveSiteOrigin } from '@/lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	const posts = await getAllPosts();
	const origin = resolveSiteOrigin(site);
	return new Response(JSON.stringify(buildPostsApi(origin, posts)), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Access-Control-Allow-Origin': '*',
		},
	});
};
