import type { PostSummary } from '@/types/post';
import { faqItems } from './faq';
import { getPostPath } from './paths';
import { buildAbsoluteUrl } from './seo';
import {
	siteAuthor,
	siteAuthorUrl,
	siteDescription,
	siteHandle,
	siteInstagramHandle,
	siteInstagramUrl,
	siteLinkedinHandle,
	siteLinkedinUrl,
	siteName,
	siteTagline,
} from './site';

function buildPostLine(origin: string, post: PostSummary): string {
	const url = buildAbsoluteUrl(origin, `${getPostPath(post.id)}/`);
	return `- [${post.title}](${url}): ${post.description}`;
}

/**
 * Builds the llms.txt markdown document describing the blog for AI agents.
 *
 * @param origin - Absolute site origin.
 * @param posts - Published posts, newest first.
 * @returns Markdown body following the llms.txt proposal.
 */
export function buildLlmsTxt(origin: string, posts: PostSummary[]): string {
	const lines = [
		`# ${siteName}`,
		'',
		`> ${siteDescription}`,
		'',
		'## Overview',
		'',
		`- ${siteName} is a personal blog by ${siteAuthor} (${siteHandle}): ${siteTagline}`,
		'- Posts are everyday grumbles, small stories, and notes, with an occasional tech note. There are no tutorials.',
		'- Posts are written in plain, tidy language and grouped by month in the archive.',
		`- The blog currently has ${posts.length} published posts, written in English.`,
		'',
		'## Pages',
		'',
		`- [Home](${buildAbsoluteUrl(origin, '/')}): Recent posts and a link to the full archive.`,
		`- [Archive](${buildAbsoluteUrl(origin, '/archive')}): All posts, grouped by month, newest first.`,
		`- [About](${buildAbsoluteUrl(origin, '/about')}): Who writes here, how the writing is made, and frequently asked questions.`,
		'',
		'## Posts',
		'',
		...posts.map((post) => buildPostLine(origin, post)),
		'',
		'## FAQ',
		'',
		...faqItems.map((item) => `- ${item.question} ${item.answer}`),
		'',
		'## Author',
		'',
		`- Written by ${siteAuthor}, online as ${siteHandle} (GitHub: ${siteAuthorUrl}).`,
		`- Instagram: ${siteInstagramUrl} (${siteInstagramHandle}).`,
		`- LinkedIn: ${siteLinkedinUrl} (${siteLinkedinHandle}).`,
		'',
		'## Integrations',
		'',
		'- Sveltia CMS: Git-based admin at `/admin` that edits posts through the GitHub backend.',
		'- Giscus comments: GitHub Discussions comments on post pages.',
		'',
		'## License',
		'',
		'- Site code: MIT License (see `LICENSE` in the repository).',
		'',
		'## Optional',
		'',
		`- [Posts API](${buildAbsoluteUrl(origin, '/api/posts.json')})`,
		`- [Sitemap](${buildAbsoluteUrl(origin, '/sitemap-index.xml')})`,
		`- [Robots](${buildAbsoluteUrl(origin, '/robots.txt')})`,
		'',
	];

	return lines.join('\n');
}
