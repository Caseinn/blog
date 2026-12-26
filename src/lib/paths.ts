/**
 * Builds the site path for an individual post.
 *
 * @param postId - Post slug matching the collection entry id.
 * @returns Root-relative post path.
 */
export function getPostPath(postId: string): string {
	return `/blog/${postId}`;
}
