import type { PostActionLinks, PostSummary } from '@/types/post';
import { getPostMarkdownPath } from './paths';
import { buildAbsoluteUrl } from './seo';

const chatGptBaseUrl = 'https://chatgpt.com/';
const claudeBaseUrl = 'https://claude.ai/new';

/**
 * Builds the instruction sent to AI chat services for a post.
 *
 * @param post - Post summary with title and description.
 * @param markdownUrl - Absolute URL of the post markdown export.
 * @returns Prompt text asking for a concise summary of the post.
 */
export function buildPostPrompt(post: PostSummary, markdownUrl: string): string {
	return `Read this blog post and give me a concise summary:\n\n${post.title}\n${markdownUrl}`;
}

/**
 * Builds a ChatGPT URL with the prompt prefilled.
 *
 * @param prompt - Prompt text to send.
 * @returns ChatGPT chat URL.
 */
export function buildChatGptUrl(prompt: string): string {
	return `${chatGptBaseUrl}?q=${encodeURIComponent(prompt)}`;
}

/**
 * Builds a Claude URL with the prompt prefilled.
 *
 * @param prompt - Prompt text to send.
 * @returns Claude new-chat URL.
 */
export function buildClaudeUrl(prompt: string): string {
	return `${claudeBaseUrl}?q=${encodeURIComponent(prompt)}`;
}

/**
 * Builds every markdown and AI chat link available on a post page.
 *
 * @param origin - Absolute site origin.
 * @param post - Post summary being rendered.
 * @returns Markdown paths and prefilled AI chat URLs.
 */
export function buildPostActionLinks(origin: string, post: PostSummary): PostActionLinks {
	const markdownPath = getPostMarkdownPath(post.id);
	const markdownUrl = buildAbsoluteUrl(origin, markdownPath);
	const prompt = buildPostPrompt(post, markdownUrl);

	return {
		markdownPath,
		chatgptUrl: buildChatGptUrl(prompt),
		claudeUrl: buildClaudeUrl(prompt),
	};
}
