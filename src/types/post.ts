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
 * Indexed post entry consumed by the quick search dialog.
 */
export interface SearchItem {
	id: string;
	title: string;
	description: string;
	dateLabel: string;
	tags: string[];
}
