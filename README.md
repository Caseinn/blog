# Blog

> Everyday grumbles, small stories, and notes.

A personal blog by Dito Rifki Irawan (Caseinn) for short posts about ordinary days: slow mornings, long rides home, cancelled plans, and small things that help. Posts live in Markdown, with covers optimized at build time and a quick search you can open from anywhere.

## In One Minute

Astro reads every Markdown post from a content collection, filters out drafts, and turns the published entries into static pages, a month-grouped archive, a search index, and an `llms.txt` file.

- `src/lib/posts.ts` loads published posts newest first and builds display-ready summaries with optimized cover images in WebP.
- The home page shows the latest 5 posts, the archive groups every post by month, and each post gets its own static route.
- Post frontmatter drives the listing: title, description, date, tags, optional cover, and a draft flag.
- The search dialog loads the search index once and filters it in the browser by title, description, date, and tags.
- A redirect sends `/blog` to `/archive`.

## What You See

- Home: a featured post card, recent post cards, and an archive tile with the total post count.
- Archive: every published post grouped by month and year, newest first, with cover thumbnails and dates.
- Post page: header with date, title, description, and tags, a cover image when present, and a styled Markdown article body.
- Search: press `Ctrl+K` or `Cmd+K`, or click Search in the navigation. Arrow keys move through results and Enter opens the active post.
- Theme toggle: light and dark mode, stored locally, with an animated reveal when supported.
- About page: who writes here, what you will find, why I write, and an FAQ rendered from the same data used in structured markup.
- Footer: navigation links, author link, social links, and a built-with-Astro note.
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
```

Cover images are resolved through Astro assets at build time into WebP variants at 480, 768, 960, and 1200 pixels wide.

## One-Time Setup

You need Bun and Node.js 22.23.4 or newer.

1. Clone the repository and run `bun install`.
2. Optional: set `SITE_URL` to the public origin used for canonical, sitemap, robots, and `llms.txt` URLs. It defaults to `https://blog.ditorifki.my.id`.
3. Start the local dev server with `bun run dev`.
4. Build with `bun run build` and deploy the `./dist/` output to any static host. `vercel.json` adds security headers for Vercel deployments.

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

Add a Markdown file to `src/content/posts/`. The filename becomes the slug at `/blog/<slug>`.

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
- Covers are imported through Astro's image pipeline, so use a local asset path and provide `coverAlt` when the image needs meaningful alt text.
- Posts are sorted by publication date, then by slug, newest first.

## Planned

These integrations are planned, not implemented yet:

- Sveltia CMS: a Git-based admin at `/admin` configured through `/admin/config.yml`, using the GitHub backend so posts are edited as commits to this repository, with media stored in the repo.
- Giscus comments: GitHub Discussions embed on post pages, with the giscus app installed on the repository, comments mapped by pathname, and the widget theme following the site's light or dark mode.

## Discoverability

- Every page includes canonical URL, author metadata, robots directives, Open Graph, Twitter Card, theme colors, icons, web manifest, and JSON-LD.
- Structured data uses `Blog` on the home page, `CollectionPage` on the archive, `BlogPosting` for posts, and `FAQPage` on the about page.
- `/sitemap-index.xml` is generated by `@astrojs/sitemap` and excludes `/404`, `/data/`, and `/blog`.
- `/robots.txt` allows crawlers and points to the sitemap.
- `/llms.txt` describes the blog, pages, published posts, FAQ, and author for AI agents.
- `/404` uses `noindex, follow` robots metadata.
- The head links `rel="me"` to the author's personal site.

## For Developers

- `src/content.config.ts` defines the post collection schema and loads Markdown files from `src/content/posts/`.
- `src/lib/posts.ts` loads posts, filters drafts, sorts, builds summaries, groups the archive by month, and creates the search index.
- `src/lib/search.ts` contains the pure search filter: every query token must match the title, description, date, or tags.
- `src/lib/seo.ts` builds page metadata, JSON-LD, robots.txt content, and absolute URLs.
- `src/lib/llms.ts` builds the `llms.txt` markdown document.
- `src/lib/site.ts` holds site branding, author, social, and URL constants.
- `src/lib/navigation.ts` defines primary and footer navigation.
- `src/lib/format.ts` formats dates, counts, and tag labels.
- `src/hooks/use-theme.ts` manages theme persistence and the reveal animation.
- `src/components/base-layout.astro` and `src/components/seo-head.astro` render the document head.
- `src/components/page-shell.astro` composes the navbar, main content, and footer.
- `src/components/navbar.tsx` handles desktop and mobile navigation plus the `Ctrl+K` search shortcut.
- `src/components/search-dialog.tsx` renders and filters the client-side search.
- `src/components/post-timeline.tsx` renders month-grouped archive rows.
- `src/pages/index.astro`, `src/pages/archive.astro`, `src/pages/about.astro`, and `src/pages/blog/[slug].astro` stay thin.
- `src/pages/llms.txt.ts` and `src/pages/robots.txt.ts` prerender plain-text endpoints.
- `vercel.json` sets CSP, HSTS, frame, referrer, permissions, and cross-origin headers.

## Author

Built by Dito Rifki Irawan, online as Caseinn (GitHub: https://github.com/Caseinn, Instagram: https://instagram.com/ditorifkii, LinkedIn: https://linkedin.com/in/ditorifki).

## License

MIT — see [LICENSE](LICENSE).
