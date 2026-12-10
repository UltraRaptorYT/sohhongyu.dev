# Soh Hong Yu · The Invention Notebook

A personal portfolio for Soh Hong Yu / UltraRaptor. Built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion.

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

- Dark portfolio with a portrait-led, interactive Q&A home, project archive, work history, community, skills and contact
- A searchable, filterable archive of all projects at `/projects`
- Site-wide interactions on the home page: a cursor-reactive portrait, local camera motion tracking, PickMe and Move Together demos, plus a live Cursor Tag multiplayer link
- Original uploaded PDF: preview on `/about`, inline document at `/resume/document`, download at `/resume/download`
- Searchable project archive at `/projects`, with category and year filters
- Responsive layouts and reduced-motion support
- Open Graph image, metadata, sitemap, and robots.txt
- Optional PostHog analytics for page views, project filters, and topic-only portfolio chat events

## Analytics

Cloudflare Web Analytics can be enabled by adding the site's beacon token as `NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` in `.env.local` and the hosting provider's build environment, then rebuilding and deploying. Create or select the site in Cloudflare Web Analytics and use its manual JavaScript snippet to find the token. Leave the variable unset if Cloudflare or the hosting platform already injects the beacon automatically, to avoid loading it twice. The token is public and is embedded in the browser script. Cloudflare's beacon handles client-side navigation automatically.

`NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` is accepted too, matching the current PostHog setup instructions.

PostHog is optional and initializes only when `NEXT_PUBLIC_POSTHOG_KEY` is set. Set that public project key and, if needed, `NEXT_PUBLIC_POSTHOG_HOST` in `.env.local` and your hosting provider. The default host is `https://us.i.posthog.com`. A managed proxy should use a dedicated hostname such as `https://e.sohhongyu.dev`; keep `sohhongyu.dev` and `www.sohhongyu.dev` pointed at the website. The browser config ignores either website host if accidentally entered as the analytics host. The site records page views and selected project filters; autocapture and session recording are disabled, and Do Not Track is respected. No identity is attached to visitors. The site still works without analytics configuration.

The portfolio chat defaults to SoCLaaS (`PORTFOLIO_CHAT_PROVIDER=soclaas`, `SOCLAAS_API_KEY`, optional `SOCLAAS_MODEL`; defaults to `qwen4:35b`). It can also use OpenRouter, local Ollama, or the OpenAI Responses API. Provider keys stay on the server. The assistant receives a snapshot of public portfolio content bundled with the site, the visitor's current question and up to six recent conversation messages; it does not retrieve live external data. Changes to the snapshot require a redeployment. The configured model still generates answers through its API. If inference is unavailable or not configured, the chat reports that it is unavailable. The chat event sent to PostHog records a broad topic category, never the question text.

Interview-supported public facts used by the chatbot are curated in `app/api/portfolio-chat/knowledge.ts`, separate from its behavioral instructions. Confirm uncertain or conflicting material before adding it; do not copy private notes into model context. The interview snapshot is dated December 2026, so current status and availability need periodic review.

Optional chat logging is disabled by default. Create a Cloudflare D1 database and run [the schema](docs/chat-logs-schema.sql) in its dashboard. Create a server-only Cloudflare API token with D1 Write permission, scoped as narrowly as Cloudflare permits, then set `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`, and `CLOUDFLARE_D1_API_TOKEN` in the server environment and set `CHAT_LOGGING_ENABLED=true`. Never prefix credentials with `NEXT_PUBLIC_` or expose them to the browser. Once configured, the chatbot displays a notice and saves chat turns by default. Records are retained until manually deleted. Each request is a row with a random per-page conversation ID and timestamp, not a visitor IP; a blank answer means the request did not complete. Storage failures do not interrupt replies. Disabling logging stops new collection but does not delete existing data. Use the authenticated D1 dashboard and [analysis queries](docs/chat-logs-analysis.sql) to inspect or analyse the data; this site does not provide a log viewer. Restrict Cloudflare account access because transcripts may contain personal information.

The play section has tabs for catching the avatar and the embedded Enchanted Notebook. The camera demo requests permission only after the visitor presses Start, and stops the camera when they leave its tab. MediaPipe tracks your hand locally; move your palm over the avatar and close your hand to grab it. Video frames are never uploaded or saved; the 7.5 MB hand model is served from `public/models` (sourced from Google’s MediaPipe model storage), and the pinned MediaPipe WebAssembly runtime loads from jsDelivr when the demo starts. The notebook is loaded from its own site only when its tab is selected. The former `/playground` URL redirects to the interaction section on the home page.

Use `.env.example` as a reference and add the desired provider's server-side key to your existing `.env.local`, preserving any PostHog settings already there. Add that key and `PORTFOLIO_CHAT_PROVIDER` to your hosting provider's environment settings. OpenRouter's free plan is rate limited; check its current limits before relying on it for production traffic.

For SoCLaaS, obtain an API key from its portal, then set `PORTFOLIO_CHAT_PROVIDER=soclaas` and `SOCLAAS_API_KEY` in `.env.local` and your deployment environment. Optionally set `SOCLAAS_MODEL` to a chat model available to that key. Restart the local server after updating the file. SoCLaaS receives the portfolio notes and recent conversation; its portal lists model access and usage.

## Update content

- `app/data/website-content.json`: identity, current focus, experience, education, community, hackathons, skills, links, and SEO copy.
- `app/data/projects.json`: project names, descriptions, links, images, and bookshelf ordering. See [the project editing guide](docs/editing-projects.md) for a copy-and-paste example.
- `app/data/awards.json`: full award and event results shown on the About page.
- `app/lib/content.ts`: shared links and resume file configuration
- `app/lib/project-archive.ts`: typed access to the project JSON
- `docs/content-sources.md`: sources, verification scope, and remaining gaps
- `app/page.tsx`: page structure; update copy and project entries in the JSON file instead
- `app/about/page.tsx`: profile, resume preview, and download controls for the original PDF
- `app/resume/SohHongYu_Resume_caa20261124.pdf`: the uploaded source document
- `app/components/project-artifact.tsx`: small interactive project diagrams
- `app/components/project-showcase.tsx`: selected project spreads and compact notes
- `app/components/project-artifact.tsx`: the small, interactive project diagrams
- `app/globals.css` and `app/site.css`: visual system and responsive layouts
- `app/layout.tsx`, `app/opengraph-image.tsx`: SEO and social preview

To add a project, follow [the project editing guide](docs/editing-projects.md). To replace the resume, add the new PDF under `app/resume/`, update `resume.sourceFile` and `resume.updated` in `app/lib/content.ts`, and rebuild. Keep the PDF in the repository so deployments can include it.

The archive combines resume/GitHub sources with the visible project links in the Beacons HTML supplied by Hong Yu. Related app, admin-console and video links are grouped under one project; community, social and general video resources appear under “Beyond the code.” Unknown years use “Undated” and undocumented stacks are omitted. See the source notes for the PickMe award wording confirmed by Hong Yu.

## Avatar and icons

The original uploads in `public/` are preserved. The transparent PNG is the source for the optimized WebP avatar. Browser, Apple touch, and Android icons use the uploaded transparent favicon set directly, with metadata in `app/layout.tsx` and `public/site.webmanifest`. Rebuild the avatar after replacing the source image:

```bash
bun run assets:brand
```

The avatar is statically imported so updated images get a new cache-safe URL. The asset script also removes the old generated `app/` icons, which would otherwise override the uploaded set. The Open Graph renderer embeds the original avatar locally, without a third-party image request.

## Deploy

Import the repository into Vercel and select its Next.js preset. The production domain in metadata is `https://sohhongyu.dev`; update metadata, robots, and sitemap if deploying under a different canonical domain.
