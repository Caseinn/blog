import { faqItems } from './faq';
import {
	defaultSiteUrl,
	ogImageAlt,
	ogImageHeight,
	ogImagePath,
	ogImageWidth,
	siteAuthor,
	siteAuthorSite,
	siteAuthorUrl,
	siteDescription,
	siteHandle,
	siteInstagramUrl,
	siteLanguage,
	siteLinkedinUrl,
	siteName,
	siteTitle,
} from './site';
import type { PostSummary } from '@/types/post';
import type { SeoData } from '@/types/seo';

interface SeoImage {
	url: string;
	width: number;
	height: number;
	alt: string;
}

/**
 * Resolves the absolute site origin from Astro config, falling back to the production default.
 *
 * @param site - Site URL configured through Astro, if any.
 * @returns Site origin with no trailing slash.
 */
export function resolveSiteOrigin(site: URL | undefined): string {
	return (site ?? new URL(defaultSiteUrl)).origin;
}

/**
 * Builds an absolute URL for a root-relative path on the site.
 *
 * @param origin - Absolute site origin.
 * @param pathname - Root-relative path on the site.
 * @returns Absolute URL without query string or hash.
 */
export function buildAbsoluteUrl(origin: string, pathname: string): string {
	const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
	return new URL(normalizedPath, origin).href;
}

function serializeJsonLd(value: unknown): string {
	return JSON.stringify(value).replace(/</g, '\\u003c');
}

function createAuthorJsonLd(): Record<string, unknown> {
	return {
		'@type': 'Person',
		name: siteAuthor,
		alternateName: siteHandle,
		url: siteAuthorUrl,
		sameAs: [siteAuthorUrl, siteAuthorSite, siteInstagramUrl, siteLinkedinUrl],
	};
}

function buildSeoData(
	site: URL | undefined,
	pathname: string,
	title: string,
	description: string,
	jsonLdValue: unknown,
	image?: SeoImage,
	robots?: string,
): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const resolvedImage = image ?? {
		url: buildAbsoluteUrl(origin, ogImagePath),
		width: ogImageWidth,
		height: ogImageHeight,
		alt: ogImageAlt,
	};

	return {
		title,
		description,
		siteName,
		canonicalUrl,
		imageUrl: resolvedImage.url,
		imageWidth: resolvedImage.width,
		imageHeight: resolvedImage.height,
		imageAlt: resolvedImage.alt,
		jsonLd: serializeJsonLd(jsonLdValue),
		author: siteAuthor,
		robots,
	};
}

/**
 * Creates head metadata for the home page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createHomeSeoData(site: URL | undefined, pathname = '/'): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: siteName,
		url: canonicalUrl,
		description: siteDescription,
		inLanguage: siteLanguage,
		author: createAuthorJsonLd(),
	};

	return buildSeoData(site, pathname, siteTitle, siteDescription, jsonLd);
}

/**
 * Creates head metadata for the archive page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createArchiveSeoData(site: URL | undefined, pathname = '/archive'): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const description = 'All posts, grouped by month, newest first.';
	const title = `Archive — ${siteName}`;
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: title,
		url: canonicalUrl,
		description,
		inLanguage: siteLanguage,
		author: createAuthorJsonLd(),
	};

	return buildSeoData(site, pathname, title, description, jsonLd);
}

/**
 * Creates head metadata for an individual post page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param post - Post summary being rendered.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createPostSeoData(
	site: URL | undefined,
	post: PostSummary,
	pathname: string,
): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const title = `${post.title} — ${siteName}`;
	const image = post.cover
		? {
				url: buildAbsoluteUrl(origin, post.cover.src),
				width: post.cover.width,
				height: post.cover.height,
				alt: post.cover.alt,
			}
		: undefined;
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.description,
		datePublished: post.dateTime,
		inLanguage: siteLanguage,
		url: canonicalUrl,
		mainEntityOfPage: canonicalUrl,
		author: createAuthorJsonLd(),
		keywords: post.tags.join(', '),
	};

	return buildSeoData(site, pathname, title, post.description, jsonLd, image);
}

/**
 * Creates head metadata for the about page, including FAQ structured data.
 *
 * @param site - Site URL configured through Astro, if any.
 * @param pathname - Root-relative path used for the canonical URL.
 * @returns SEO values consumed by the head component.
 */
export function createAboutSeoData(site: URL | undefined, pathname = '/about'): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, pathname);
	const title = `About — ${siteName}`;
	const description = `A simple personal blog by ${siteAuthor} for everyday grumbles, small stories, and notes.`;
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer,
			},
		})),
		url: canonicalUrl,
		inLanguage: siteLanguage,
	};

	return buildSeoData(site, pathname, title, description, jsonLd);
}

/**
 * Creates head metadata for the custom 404 page.
 *
 * @param site - Site URL configured through Astro, if any.
 * @returns SEO values with noindex robots metadata.
 */
export function createNotFoundSeoData(site: URL | undefined): SeoData {
	const origin = resolveSiteOrigin(site);
	const canonicalUrl = buildAbsoluteUrl(origin, '/404');
	const title = `Page not found — ${siteName}`;
	const description = 'The page you requested does not exist or has moved.';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: title,
		url: canonicalUrl,
		description,
		inLanguage: siteLanguage,
	};

	return buildSeoData(site, '/404', title, description, jsonLd, undefined, 'noindex, follow');
}

/**
 * Builds robots.txt content that points crawlers to the sitemap index.
 *
 * @param sitemapUrl - Absolute URL of the sitemap index.
 * @returns robots.txt body.
 */
export function buildRobotsTxt(sitemapUrl: string): string {
	return ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');
}
