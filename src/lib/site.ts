import type { SiteId } from '@/types/navigation';

/**
 * Site-wide branding, author, and metadata defaults.
 */
export const siteName = 'Blog';

/**
 * Identifier for this site in the shared sites menu.
 */
export const siteId: SiteId = 'blog';

/**
 * Default meta description used across the site.
 */
export const siteDescription = 'Everyday grumbles, small stories, and notes.';

/**
 * Short tagline used in metadata, previews, and documentation.
 */
export const siteTagline = 'Everyday grumbles, small stories, and notes.';

/**
 * Page title shown in browser tabs and search results.
 */
export const siteTitle = `${siteName} — ${siteTagline}`;

/**
 * Author credited in site metadata and structured data.
 */
export const siteAuthor = 'Dito Rifki Irawan';

/**
 * Online handle credited alongside the author name.
 */
export const siteHandle = 'Caseinn';

/**
 * GitHub profile URL for the author.
 */
export const siteAuthorUrl = 'https://github.com/Caseinn';

/**
 * Instagram profile URL for the author.
 */
export const siteInstagramUrl = 'https://instagram.com/ditorifkii';

/**
 * Instagram handle for the author.
 */
export const siteInstagramHandle = 'ditorifkii';

/**
 * LinkedIn profile URL for the author.
 */
export const siteLinkedinUrl = 'https://linkedin.com/in/ditorifki';

/**
 * LinkedIn handle for the author.
 */
export const siteLinkedinHandle = 'ditorifki';

/**
 * Personal site URL for the author.
 */
export const siteAuthorSite = 'https://ditorifki.my.id';

/**
 * Fallback production origin used when no site URL is configured.
 */
export const defaultSiteUrl = 'https://blog.ditorifki.my.id';

/**
 * Public host name shown in the footer.
 */
export const siteDomain = 'blog.ditorifki.my.id';

/**
 * Social preview image path relative to the site root.
 */
export const ogImagePath = '/og-image.png';

/**
 * Social preview image width in pixels.
 */
export const ogImageWidth = 1200;

/**
 * Social preview image height in pixels.
 */
export const ogImageHeight = 630;

/**
 * Social preview image alt text.
 */
export const ogImageAlt = `${siteName} — ${siteTagline}`;

/**
 * Site language used in structured data.
 */
export const siteLanguage = 'en';
