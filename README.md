# Blog

> Everyday grumbles, small stories, and notes.

A personal blog by Dito Rifki Irawan (Caseinn) for short posts about ordinary days: slow mornings, long rides home, cancelled plans, and small things that help. Posts live in Markdown, with covers optimized at build time and a quick search you can open from anywhere.

## In One Minute

Astro reads every Markdown post from a content collection, filters out drafts, and turns the published entries into static pages, a month-grouped archive, a search index, and an `llms.txt` file. Post pages embed GitHub Discussions comments through Giscus, and `/admin` serves a Git-based CMS for editing posts.

- `src/lib/posts.ts` loads published posts newest first and builds display-ready summaries with optimized cover images in WebP.
- The home page shows the latest 5 posts, the archive groups every post by month, and each post gets its own static route.
- Post frontmatter drives the listing: title, description, date, tags, optional cover, and a draft flag. Posts can be flat files (`src/content/posts/<slug>.md`) or folder bundles (`src/content/posts/<slug>/index.md`).
- The search dialog receives the post index at build time and filters it in the browser by title, description, date, and tags.
- The CMS at `/admin` edits posts through the GitHub backend and commits them to the repository.
- A redirect sends `/blog` to `/archive`.

## What You See

- Home: heading with post count, a featured post card, recent post cards, and an archive tile with the total post count, plus loading, empty, and error states.
- Archive: every published post grouped by month and year, newest first, with cover thumbnails and dates, plus loading, empty, and error states.
- Post page: header with date, title, description, and tags, a cover image when present, a styled Markdown article body, and a comments section.
- Search: press `Ctrl+K` or `Cmd+K`, or click Search in the navigation. Arrow keys move through results and Enter opens the active post.
- Theme toggle: light and dark mode, stored locally, with an animated reveal when supported. Giscus comments follow the active theme.
- About page: who writes here, what you will find, why I write, and an FAQ rendered from the same data used in structured markup.
- Footer: navigation links, author link, social links, and a built-with-Astro note.
- Admin: `/admin` hosts Sveltia CMS for editing posts through GitHub. It is marked `noindex` and is not linked from the site navigation.
- 404 page: custom not-found layout with links back to home and the archive.
- Draft posts: hidden from home, archive, search, post routes, sitemap, and `llms.txt`.

## How the Data Flows

```mermaid
flowchart TD
    A["Markdown posts in src/content/posts"] --> B["Content collection schema validates frontmatter"]
    B --> C["posts.ts drops drafts, sorts newest first, builds summaries"]
    C --> D["Static routes render home, archive, and post pages"]
    C --> E["Search items passed to the client search dialog"]
    C --> F["llms.txt lists pages and published posts"]
    C --> G["sitemap-index.xml lists public routes"]
    D --> H["Post pages embed Giscus comments from GitHub Discussions"]
```

Cover images are resolved through Astro assets at build time into WebP variants at 480, 768, 960, and 1200 pixels wide.

The deployed site also serves `public/admin/`: a static Sveltia CMS shell and its GitHub backend config.

## One-Time Setup

You need Bun and Node.js 22.23.4 or newer.

1. Clone the repository and run `bun install`.
2. Optional: set `SITE_URL` to the public origin used for canonical, sitemap, robots, and `llms.txt` URLs. It defaults to `https://blog.ditorifki.my.id`.
3. Start the local dev server with `bun run dev`.
4. Build with `bun run build` and deploy the `./dist/` output to any static host. `vercel.json` adds security headers for Vercel deployments, including CSP allowances for Giscus and the CMS.

## Commands

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `bun run dev`          | Start the local dev server.                   |
| `bun run build`        | Build the static site to `./dist/`.           |
| `bun run preview`      | Preview the production build locally.         |
| `bun run astro ...`    | Run Astro CLI commands such as `astro check`. |
| `bun run lint`         | Lint the repository.                          |
| `bun run lint:fix`     | Lint and apply safe fixes.                    |
| `bun run format`       | Format the repository.                        |
| `bun run format:check` | Verify formatting.                            |
| `bun test`             | Run tests with Bun's test runner.             |

The pre-commit hook runs `lint-staged`, applying ESLint and Prettier to staged source files and Prettier to JSON, CSS, Markdown, and YAML.

## Writing a Post

Add a Markdown file to `src/content/posts/` as a flat `<slug>.md` file, or as a folder bundle `<slug>/index.md`. Either way, `<slug>` becomes the route `/blog/<slug>`.

```md
---
title: A short title
description: One line shown on cards, search, and previews.
pubDate: 2026-01-15
tags:
  - notes
cover: ../../assets/covers/example.png
coverAlt: What the cover shows
draft: false
---

Body text goes here.
```

- `title` and `description` are required.
- `pubDate` accepts any value that coerces to a date.
- `updatedDate`, `tags`, `cover`, `coverAlt`, and `draft` are optional. Tags default to an empty list and drafts default to `false`.
- Covers are imported through Astro's image pipeline, so use a local asset path and provide `coverAlt` when the image needs meaningful alt text. Flat posts reference shared assets such as `../../assets/covers/example.png`; folder bundles can reference a file next to `index.md`, such as `./cover.png`.
- Posts are sorted by publication date, then by slug, newest first.

## Editing in the Browser

- Open `/admin` (locally, `http://localhost:4321/admin/`) to edit posts with Sveltia CMS.
- `public/admin/index.html` loads Sveltia CMS from unpkg, and `public/admin/config.yml` points the GitHub backend at `Caseinn/blog` on `main`.
- Authentication uses the token method: sign in with a GitHub token that has access to the repository.
- New posts are saved as folder bundles at `src/content/posts/<slug>/index.md`. A post cover is uploaded next to the entry; other uploads go to `public/images` and are served from `/images`.
- The CMS fields mirror the content schema: title, description, publish date, updated date, tags, cover, cover alt, draft, and body. Saving commits to the repository and triggers a rebuild.

## Comments

- Post pages render Giscus below the article through `src/components/blog/giscus-comments.tsx`, loaded when it scrolls into view.
- `src/lib/giscus.ts` holds the repository settings: `Caseinn/blog`, category `Announcements`, mapping by pathname, strict matching, and reactions enabled.
- The repository needs the Giscus app installed and GitHub Discussions enabled with the configured category. Update the IDs in `src/lib/giscus.ts` if the repository or category changes.
- Comment themes live in `src/styles/giscus/light.css` and `src/styles/giscus/dark.css`. Both are inlined as compact data URLs and swapped whenever the site theme toggles.
- Giscus needs `https://giscus.app` in `script-src` and `frame-src`, plus GitHub origins for images and connections; `vercel.json` already allows them.

## Discoverability

- Every page includes canonical URL, author metadata, robots directives, Open Graph, Twitter Card, theme colors, icons, web manifest, and JSON-LD.
- Structured data uses `Blog` on the home page, `CollectionPage` on the archive, `BlogPosting` for posts, and `FAQPage` on the about page.
- `/sitemap-index.xml` is generated by `@astrojs/sitemap` and excludes `/404`, `/data/`, and `/blog`.
- `/robots.txt` allows crawlers and points to the sitemap.
- `/llms.txt` describes the blog, pages, published posts, FAQ, author, integrations, and license for AI agents.
- `/404` uses `noindex, follow` robots metadata.
- `/admin` is marked `noindex` and excluded from navigation and the sitemap.
- The head links `rel="me"` to the author's personal site.

## For Developers

- `src/content.config.ts` defines the post collection schema and loads Markdown files from `src/content/posts/`.
- `src/lib/posts.ts` loads posts, filters drafts, sorts, builds summaries, groups the archive by month, and creates the search index.
- `src/lib/search.ts` contains the pure search filter: every query token must match the title, description, date, or tags.
- `src/lib/seo.ts` builds page metadata, JSON-LD, robots.txt content, and absolute URLs.
- `src/lib/llms.ts` builds the `llms.txt` markdown document.
- `src/lib/giscus.ts` stores the Giscus configuration and turns the theme stylesheets into data URLs.
- `src/lib/faq.ts` holds FAQ content shared by the about page, `FAQPage` structured data, and `llms.txt`.
- `src/lib/site.ts` holds site branding, author, social, and URL constants.
- `src/lib/navigation.ts` defines primary and footer navigation.
- `src/lib/format.ts` formats dates, counts, and tag labels.
- `src/lib/paths.ts` builds post routes, and `src/lib/layout.ts` shares container and bento grid classes.
- `src/lib/theme.ts` holds theme constants, the pre-paint bootstrap script, and reveal math; `src/lib/social.ts` lists social profiles with icons.
- `src/hooks/use-theme.ts` manages theme persistence and the reveal animation.
- `src/types/` holds shared interfaces used across components, hooks, and lib.
- `src/components/layout/` renders the document head, page shell, navbar, search dialog, footer, theme toggle, social links, and logo.
- `src/components/home/`, `archive/`, `about/`, `blog/`, `not-found/`, and `shared/` hold page sections; `src/components/blog/giscus-comments.tsx` renders the comments widget.
- `src/components/ui/` holds shadcn/ui primitives.
- `src/pages/index.astro`, `src/pages/archive.astro`, `src/pages/about.astro`, `src/pages/404.astro`, and `src/pages/blog/[slug].astro` stay thin.
- `src/pages/llms.txt.ts` and `src/pages/robots.txt.ts` prerender plain-text endpoints.
- `public/admin/` holds the Sveltia CMS shell and config; `public/images/` holds CMS uploads.
- `vercel.json` sets CSP, HSTS, frame, referrer, permissions, and cross-origin headers, allowing Giscus and the CMS origins.

## Author

Built by Dito Rifki Irawan, online as Caseinn (GitHub: https://github.com/Caseinn, Instagram: https://instagram.com/ditorifkii, LinkedIn: https://linkedin.com/in/ditorifki).

## License

MIT — see [LICENSE](LICENSE).
