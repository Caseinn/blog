/**
 * Formats a date for display in the site locale.
 *
 * @param date - Date to format.
 * @param locale - BCP 47 locale tag.
 * @returns Formatted date string.
 */
export function formatDate(date: Date, locale = 'en-US'): string {
	return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}

/**
 * Formats a short month and day label for timeline rows.
 *
 * @param date - Date to format.
 * @param locale - BCP 47 locale tag.
 * @returns Short month and day string.
 */
export function formatDayLabel(date: Date, locale = 'en-US'): string {
	return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(date);
}

/**
 * Formats a full month name for month-grouped timelines.
 *
 * @param date - Date to format.
 * @param locale - BCP 47 locale tag.
 * @returns Month name string.
 */
export function formatMonthLabel(date: Date, locale = 'en-US'): string {
	return new Intl.DateTimeFormat(locale, { month: 'long' }).format(date);
}

/**
 * Formats a number with locale-aware grouping.
 *
 * @param count - Number to format.
 * @param locale - BCP 47 locale tag.
 * @returns Formatted number string.
 */
export function formatCount(count: number, locale = 'en-US'): string {
	return new Intl.NumberFormat(locale).format(count);
}

/**
 * Formats post tags as a compact hashtag label.
 *
 * @param tags - Post tag names.
 * @returns Tags joined with separators, prefixed with hashtags.
 */
export function formatTags(tags: string[]): string {
	return tags.map((tag) => `#${tag}`).join(' · ');
}
