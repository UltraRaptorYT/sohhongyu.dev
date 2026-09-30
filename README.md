# Hong Yu Makes

A personal portfolio for Soh Hong Yu / UltraRaptor. Built with Next.js 16, TypeScript, Tailwind CSS 4, Geist, and Framer Motion.

## Run locally

```bash
bun install
bun dev
```

Open http://localhost:3000.

```bash
bun run lint
bun run build
bun start
```

Browser checks (run the production build first):

```bash
bunx playwright install chromium
bun run test:e2e
```

The existing browser suite is in `tests/workshop.spec.ts`. `bun run format` formats source files.

## Site

- Editorial portfolio with a large type-led hero, an illustrated maker portrait, project filters, work history, community, skills, and contact
- Homepage projects can be filtered by focus area; project data also feeds the searchable archive at `/projects`
- Original uploaded PDF: preview at `/resume`, inline document at `/resume/document`, download at `/resume/download`
- Searchable project archive at `/projects`, with category and year filters
- Responsive layouts and reduced-motion support
- Open Graph image, metadata, sitemap, and robots.txt
- Optional PostHog analytics for page views and project filter selections

## Analytics

PostHog is optional and initializes only when `NEXT_PUBLIC_POSTHOG_KEY` is set. Set that public project key and, if needed, `NEXT_PUBLIC_POSTHOG_HOST` in `.env.local` and your hosting provider. The default host is `https://us.i.posthog.com`. PostHog recommends a reverse proxy to improve delivery when tracking blockers filter its usual host. For PostHog Cloud, its managed proxy is the simplest option; set `NEXT_PUBLIC_POSTHOG_HOST` to the proxy host shown in PostHog settings. The site records page views and selected project filters; autocapture and session recording are disabled, and Do Not Track is respected. No identity is attached to visitors. The site still works without analytics configuration.

The site does not call an AI API. Its public-facing content is maintained as data rather than inside the page layout.

## Update content

- `app/data/website-content.json`: homepage identity, current focus, featured projects, experience, education, community, hackathons, skills, links, and SEO copy. Edit this file to update the main page or add a featured project.
- `app/lib/content.ts`: derives the featured-project records and shared links from the JSON file; resume file configuration stays here
- `app/lib/project-archive.ts`: curated archive entries
- `app/lib/beacons-projects.ts`: project and resource links transcribed from the supplied Beacons HTML
- `docs/content-sources.md`: sources, verification scope, and remaining gaps
- `app/page.tsx`: page structure; update copy and project entries in the JSON file instead
- `app/resume/page.tsx`: preview and download controls for the original PDF
- `app/resume/SohHongYu_Resume_caa20260917.pdf`: the uploaded source document
- `app/components/project-art.tsx`: lightweight HTML/SVG project illustrations
- `app/components/project-showcase.tsx`: interactive project filters
- `app/folio.css`: homepage visual system and responsive layouts
- `app/project-art.css`: the four project illustrations
- `app/globals.css`: visual system and responsive layouts
- `app/layout.tsx`, `app/opengraph-image.tsx`: SEO and social preview

To add a featured project, add an object to `featured_projects` in `app/data/website-content.json` with an `id`, `category`, `archive_category`, `name`, `one_liner`, `description`, `tech`, `github`, and `website`. Use `AI + creative` or `Useful systems` for the home filter, and one of the archive categories already listed in the file for `archive_category`. To replace the resume, add the new PDF under `app/resume/`, update `resume.sourceFile` and `resume.updated` in `app/lib/content.ts`, and rebuild. Keep the PDF in the repository so deployments can include it.

The archive combines resume/GitHub sources with the visible project links in the Beacons HTML supplied by Hong Yu. Related app, admin-console and video links are grouped under one project; community, social and general video resources appear under “Beyond the code.” Unknown years use “Undated” and undocumented stacks are omitted. See the source notes for the PickMe award wording confirmed by Hong Yu.

## Avatar and icons

The original uploads in `public/` are preserved. The transparent PNG is the source for the optimized WebP avatar. Browser, Apple touch, and Android icons use the uploaded transparent favicon set directly, with metadata in `app/layout.tsx` and `public/site.webmanifest`. Rebuild the avatar after replacing the source image:

```bash
bun run assets:brand
```

The avatar is statically imported so updated images get a new cache-safe URL. The asset script also removes the old generated `app/` icons, which would otherwise override the uploaded set. The Open Graph renderer embeds the original avatar locally, without a third-party image request.

## Deploy

Import the repository into Vercel and select its Next.js preset. The production domain in metadata is `https://sohhongyu.dev`; update metadata, robots, and sitemap if deploying under a different canonical domain.
