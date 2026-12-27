import type { PostApiItem, PostSummary, PostsApiResponse } from '@/types/post';
import { getPostPath } from './paths';
import { buildAbsoluteUrl } from './seo';

function toPostApiItem(origin: string, post: PostSummary): PostApiItem {
	return {
		slug: post.id,
		url: buildAbsoluteUrl(origin, `${getPostPath(post.id)}/`),
		title: post.title,
		description: post.description,
		publishedAt: post.dateTime,
		updatedAt: post.updatedTime ?? null,
		tags: post.tags,
		cover: post.cover
			? {
					url: buildAbsoluteUrl(origin, post.cover.src),
					width: post.cover.width,
					height: post.cover.height,
					alt: post.cover.alt,
				}
			: null,
	};
}

/**
 * Builds the JSON response exposing post front matter with absolute URLs.
 *
 * @param origin - Absolute site origin.
 * @param posts - Published posts, newest first.
 * @returns Posts payload ready to serialize as JSON.
 */
export function buildPostsApi(origin: string, posts: PostSummary[]): PostsApiResponse {
	return {
		posts: posts.map((post) => toPostApiItem(origin, post)),
	};
}
