import type { SearchItem } from '@/types/post';

/**
 * Filters search entries by matching every query token against title, description, date, and tags.
 *
 * @param items - Full search index.
 * @param query - Raw user search query.
 * @returns Matching search entries in their original order.
 */
export function filterSearchItems(items: SearchItem[], query: string): SearchItem[] {
	const tokens = query
		.toLowerCase()
		.split(/\s+/)
		.filter((token) => token.length > 0);

	if (tokens.length === 0) {
		return items;
	}

	return items.filter((item) => {
		const haystack = [item.title, item.description, item.dateLabel, ...item.tags]
			.join(' ')
			.toLowerCase();
		return tokens.every((token) => haystack.includes(token));
	});
}
