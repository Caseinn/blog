/**
 * Optimized cover image metadata consumed by card, timeline, and post components.
 */
export interface PostCover {
	src: string;
	srcSet: string;
	width: number;
	height: number;
	alt: string;
}

/**
 * Display-ready post summary passed to listing and client components.
 */
export interface PostSummary {
	id: string;
	title: string;
	description: string;
	dateLabel: string;
	dayLabel: string;
	dateTime: string;
	updatedTime?: string;
	year: number;
	month: number;
	tags: string[];
	cover?: PostCover;
}

/**
 * Month bucket containing posts in display order for the archive timeline.
 */
export interface PostMonthGroup {
	key: string;
	year: number;
	month: number;
	monthLabel: string;
	posts: PostSummary[];
}

/**
 * Cover metadata exposed by the posts API.
 */
export interface PostApiCover {
	url: string;
	width: number;
	height: number;
	alt: string;
}

/**
 * Post front matter exposed by the posts API, newest first.
 */
export interface PostApiItem {
	slug: string;
	url: string;
	title: string;
	description: string;
	publishedAt: string;
	updatedAt: string | null;
	tags: string[];
	cover: PostApiCover | null;
}

/**
 * Response body returned by the posts API.
 */
export interface PostsApiResponse {
	posts: PostApiItem[];
}

/**
 * Indexed post entry consumed by the quick search dialog.
 */
export interface SearchItem {
	id: string;
	title: string;
	description: string;
	dateLabel: string;
	tags: string[];
}

/**
 * Links exposed on a post page for markdown export and AI chats.
 */
export interface PostActionLinks {
	markdownPath: string;
	chatgptUrl: string;
	claudeUrl: string;
}
