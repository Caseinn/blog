import type { APIRoute, GetStaticPaths } from 'astro';
import { buildPostMarkdown } from '@/lib/post-markdown';
import { getPostEntry, getPostStaticPaths, toPostSummary } from '@/lib/posts';

export const prerender = true;

export const getStaticPaths = (async () => {
	return getPostStaticPaths();
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
	const entry = await getPostEntry(params.slug);
	if (!entry) {
		throw new Error('Post not found');
	}

	const post = await toPostSummary(entry);
	const markdown = buildPostMarkdown(post, entry.body ?? '');

	return new Response(markdown, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Access-Control-Allow-Origin': '*',
		},
	});
};
