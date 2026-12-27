import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import { formatDate, formatDayLabel, formatMonthLabel } from './format';
import type { PostCover, PostMonthGroup, PostSummary, SearchItem } from '@/types/post';

type PostEntry = CollectionEntry<'posts'>;

const COVER_WIDTHS = [480, 768, 960, 1200];
const COVER_QUALITY = 80;

function byNewest(a: PostEntry, b: PostEntry): number {
	const diff = b.data.pubDate.getTime() - a.data.pubDate.getTime();
	return diff !== 0 ? diff : a.id.localeCompare(b.id);
}

function getPostSlug(entry: PostEntry): string {
	return entry.id.endsWith('/index') ? entry.id.slice(0, -'/index'.length) : entry.id;
}

async function getPublishedEntries(): Promise<PostEntry[]> {
	const entries = await getCollection('posts', ({ data }) => !data.draft);
	return entries.sort(byNewest);
}

async function buildCover(entry: PostEntry): Promise<PostCover | undefined> {
	const cover = entry.data.cover;
	if (!cover) {
		return undefined;
	}

	const image = await getImage({
		src: cover,
		widths: COVER_WIDTHS,
		format: 'webp',
		quality: COVER_QUALITY,
	});

	return {
		src: image.src,
		srcSet: image.srcSet.attribute,
		width: cover.width,
		height: cover.height,
		alt: entry.data.coverAlt ?? entry.data.title,
	};
}

/**
 * Converts a content collection entry into a display-ready post summary.
 *
 * @param entry - Published post entry.
 * @returns Summary used by listing, timeline, and client components.
 */
export async function toPostSummary(entry: PostEntry): Promise<PostSummary> {
	const date = entry.data.pubDate;

	return {
		id: getPostSlug(entry),
		title: entry.data.title,
		description: entry.data.description,
		dateLabel: formatDate(date),
		dayLabel: formatDayLabel(date),
		dateTime: date.toISOString(),
		updatedTime: entry.data.updatedDate?.toISOString(),
		year: date.getFullYear(),
		month: date.getMonth() + 1,
		tags: entry.data.tags,
		cover: await buildCover(entry),
	};
}

/**
 * Loads every published post, newest first.
 *
 * @returns Published post summaries.
 */
export async function getAllPosts(): Promise<PostSummary[]> {
	const entries = await getPublishedEntries();
	return Promise.all(entries.map((entry) => toPostSummary(entry)));
}

/**
 * Loads the most recent published posts.
 *
 * @param limit - Maximum number of posts to return.
 * @returns Recent post summaries, newest first.
 */
export async function getRecentPosts(limit = 5): Promise<PostSummary[]> {
	const posts = await getAllPosts();
	return posts.slice(0, limit);
}

/**
 * Loads a single published post entry by its slug.
 *
 * @param slug - Post slug matching the collection entry id.
 * @returns Post entry when found.
 */
export async function getPostEntry(slug: string | undefined): Promise<PostEntry | undefined> {
	const entries = await getCollection('posts', ({ data }) => !data.draft);
	return entries.find((entry) => getPostSlug(entry) === slug);
}

/**
 * Loads a single published post summary by its slug.
 *
 * @param slug - Post slug matching the collection entry id.
 * @returns Post summary when found.
 */
export async function getPostBySlug(slug: string | undefined): Promise<PostSummary | undefined> {
	const entry = await getPostEntry(slug);
	return entry ? toPostSummary(entry) : undefined;
}

/**
 * Builds static route parameters for every published post.
 *
 * @returns Static path descriptors for post detail pages.
 */
export async function getPostStaticPaths(): Promise<{ params: { slug: string } }[]> {
	const entries = await getPublishedEntries();
	return entries.map((entry) => ({ params: { slug: getPostSlug(entry) } }));
}

/**
 * Counts every published post.
 *
 * @returns Number of published posts.
 */
export async function getPostCount(): Promise<number> {
	const entries = await getPublishedEntries();
	return entries.length;
}

/**
 * Groups posts by month and year for the archive timeline.
 *
 * @param posts - Posts already ordered newest first.
 * @returns Month groups in descending order.
 */
export function groupPostsByMonth(posts: PostSummary[]): PostMonthGroup[] {
	const groups: PostMonthGroup[] = [];

	for (const post of posts) {
		const key = `${post.year}-${String(post.month).padStart(2, '0')}`;
		const existing = groups.find((group) => group.key === key);
		if (existing) {
			existing.posts.push(post);
			continue;
		}

		groups.push({
			key,
			year: post.year,
			month: post.month,
			monthLabel: formatMonthLabel(new Date(post.dateTime)),
			posts: [post],
		});
	}

	return groups;
}

/**
 * Builds the search index used by the quick search dialog.
 *
 * @returns Searchable post entries, newest first.
 */
export async function getSearchItems(): Promise<SearchItem[]> {
	const posts = await getAllPosts();
	return posts.map((post) => ({
		id: post.id,
		title: post.title,
		description: post.description,
		dateLabel: post.dateLabel,
		tags: post.tags,
	}));
}
