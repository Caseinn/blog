import type { PostSummary } from '@/types/post';

/**
 * Builds the markdown document for a post, ready to copy or serve as text/markdown.
 *
 * @param post - Post summary with title and description.
 * @param body - Raw markdown body from the content entry.
 * @returns Title, description, and body as a single markdown document.
 */
export function buildPostMarkdown(post: PostSummary, body: string): string {
	const blocks = [`# ${post.title}`, `> ${post.description}`];
	const trimmedBody = body.trim();

	if (trimmedBody) {
		blocks.push(trimmedBody);
	}

	return `${blocks.join('\n\n')}\n`;
}
