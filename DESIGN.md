# Soh Hong Yu — The Paper Workshop

## Theme parity and visual checks

Every visual change must be designed and verified in both the light Paper Workshop and dark Midnight Sketchbook themes, including desktop, mobile, long text, and browser zoom. New light-mode paper textures and decorative imagery need a corresponding dark-mode treatment or dedicated asset, using the Midnight Sketchbook palette and materials below; do not simply darken or invert the light image. Keep content readable and unclipped, allow cards to grow with their text, and preserve focus and reduced-motion behaviour. Retain the natural colours of photos, screenshots, the mascot, and tape.

The Midnight Sketchbook uses warm charcoal paper (#1C1B19), raised charcoal (#2B2926), warm ivory ink (#F2E5CF), muted parchment (#B5AC9F), saturated marker red (#FF3030), kraft (#D6B98C), tape (#B89A6D), paper edges (#46413A), and soft deep-ink shadows (#11100F). Use the same marker red for dark-mode headings, underlines and doodles on dark paper; use darker red ink on light kraft and a higher-contrast ink for small text where needed for readability. Its paper should feel tactile and layered, with visible torn edges, not like inverted light mode or a glowing dashboard.

**Status:** approved visual direction; implementation pending.
**Updated:** December 2026 (Singapore).
**Scope:** homepage-first visual redesign, with a shared system for all existing and planned routes. Preserve content, URLs and technical contracts.
**Direction change:** supersedes Signal & Structure, graphite/cobalt/lime and earlier engineering-first hero proposals. The November audit below is historical evidence, not a fresh inspection or a visual mandate.

## Reading guide

Use §§1, 4-8, 10-11 and 17 as the current visual implementation contract. Preserve the audit, technical requirements and appendices as migration evidence. Current CSS may still implement the previous design; migrate it deliberately.

### Visual references

- [Approved homepage concept](design-assets/homepage-reference.png)
- [Graphic design guide](design-assets/design-guide.png)
- [Original transparent UltraRaptor avatar](design-assets/avatar.webp)

The references establish composition and texture, not literal page text or actual product screenshots. Never render the mockup as a single webpage image. Build semantic responsive HTML; replace illustrative project captures with genuine evidence. No phone mockup or institutional branding in the hero.

## 1. Design thesis

A personal creative workshop expressed as an editorial scrapbook: warm uncoated paper, black brush lettering, red ink annotations, cut-out illustrations, lightly taped project specimens and restrained photocopied textures. The UltraRaptor red cube with black headphones, sunglasses and smile is the central visual identity. The site should feel authored by a real person, not a generic SaaS template or corporate portfolio.

**Identity order:** Hong Yu → what he builds → entrepreneurial work → engineering evidence → people and community → institutional credentials.

**Audience:** recruiters and potential clients/business partners equally. Give selected work and ventures clear paths. Use credentials as supporting proof, never the primary brand.

**Composition balance:** clean editorial reading structure underneath expressive graphic layers. Concentrate the richest collage in the hero; allow later sections to breathe. Paper effects should look crafted, not like a distressed vintage theme on every component.

**Signature feature:** the original red UltraRaptor mascot, adapted as a white-bordered die-cut sticker, optionally illustrated using a laptop. Retain the exact recognizable face, red color, headphones and sunglasses. No replacement mascot, university building or AI Singapore logo in hero art.

## 2. Design principles

1. **Make the work legible.** A project must explain its problem, what was built, and one mechanism before listing its stack.
2. **Let evidence determine the visual.** Diagrams describe documented behaviour. Screenshots depict the actual application. Unknown outcomes stay unknown.
3. **Compose pages with rhythm.** Use a strong opening, quiet document surfaces, and image-led project spreads. Reuse alignment and type rules without repeating a card template.
4. **Keep the human voice.** Preserve the specific motivations and occasional odd projects. Keep navigation literal and jokes secondary to the work.
5. **Reward curiosity without requiring it.** Click, hover, and keyboard inspection add depth. No essential information depends on animation or a pointer trick.
6. **Give every fact a home.** Keep project, award, resume, and personal content accessible through intentional routes.
7. **Design the phone edition deliberately.** Recompose diagrams and metadata for touch and narrow screens. Preserve strong type and useful annotations.
8. **Make maintenance ordinary.** Content changes should require a data edit and preview, with stable IDs and explicit provenance.
## 3. Current site audit

### 3.1 What was inspected (historical November audit)

- All four page implementations: `app/page.tsx`, `app/projects/page.tsx`, `app/resume/page.tsx`, `app/booth/page.tsx`.
- Shared layout, metadata, sitemap, robots, Open Graph renderer, manifests, and both resume route handlers.
- All current content modules: `website-content.json`, `site-content.ts`, `content.ts`, `project-archive.ts`, `beacons-projects.ts`, and `docs/content-sources.md`.
- Active project components, SVG/HTML artwork, icon/avatar helpers, and dormant command palette, dialog, project detail, build sequence, reveal, hero-motion, and dock components.
- `folio.css`, archive and booth styles, global tokens and responsive rules, project artwork and workshop motion styles.
- Public asset filenames/sizes, brand-generation script, analytics initialization and event wrapper, package scripts, existing browser test source, and repository instructions.
- Local browser views at 1440 × 1000 and 390 × 844 for all four pages; a 768 × 1024 homepage view; full-page desktop/mobile homepage captures.
- Local archive interactions: searching “Whisper” returned Live WebGPU Transcription; Undated returned DR Go, RoboTech Chatbot, and RUBI Chatbot; a nonmatching query exposed the empty state. The rendered archive contained 65 records. The current homepage had zero command-palette triggers.

This was a source and browser inspection, not a Lighthouse, assistive-technology, production build, or full automated test run. The resume iframe was blank in the headless captures; that does not establish that the PDF fails in a normal browser. The handlers read and return the original PDF bytes by design. Generated audit screenshots are local, ignored files under `test-results/design-*.png` and are not deployment assets.

Production `https://sohhongyu.dev/` was inaccessible through the web fetch during this audit. The preceding DNS investigation observed a PostHog 404 after the apex was configured as an analytics proxy. Local rendering is therefore the visual baseline; production recovery remains a separate operational task. No DNS or SDK settings are changed by this document.

### 3.2 Reference study

[Anselm Long's portfolio](https://anselmlong.com/) was inspected as a quality reference, including its opening viewport, expanded personal section, and page content. Its memorable qualities are strong typographic scale, a clear individual voice, visible project demonstrations, and distinct rhythms between work and personal material. These support adopting deliberate composition and concrete evidence here.

Do not adopt its dark video-filled name, condensed display treatment, conversational AI entry point, project reel, or experience dial. Hong Yu's distinct material is the range between AI pipelines, cloud tooling, community installations, and slightly absurd multiplayer builds. The proposed notebook uses causal diagrams, case records, and margin observations to express that material.

### 3.3 Strengths to retain

- The central voice is specific: annoyance, curiosity, and making real things.
- Nine featured projects span AI, public-sector engineering, and physical-digital games.
- The archive retains 65 unique projects, including early learning work, extra demo links, and undated records.
- Existing project artwork is lightweight HTML/SVG; its concepts can seed clearer, truthful diagrams.
- The original resume is preserved independently of the website's presentation.
- Data already drives much of the homepage. Source notes record important award corrections and uncertainty.
- Reduced-motion CSS, semantic sections, native dialog plumbing, and archive form labels provide reusable foundations.
- `/booth` preserves a distinct strand of the work, including six experiences and two real event reels.

### 3.4 Weaknesses and concrete consequences

| Finding | Evidence | Design / migration consequence |
| --- | --- | --- |
| The opening is still a familiar split hero with a large mascot and two links | `app/page.tsx`; desktop/mobile captures | Retain a large mascot as the distinctive hero focal point; replace generic split-hero styling with editorial type and layered paper collage |
| Repeated project framing hides differences between builds | Nine cards; only four have bespoke art; five use initials | Feature four concise project clippings on home; preserve nine major artefacts in case pages and a curated archive collection |
| There are two competing page systems | `.folio` paper `#f3f0e6` versus global `#f7f7f5`; different headers and type scales | One token set and shared navigation/footer across routes |
| Some old green tints remain | Quick-fact labels use `#b9c89d` / `#bbc3b5` | Replace scattered colour literals with semantic tokens |
| Body/supporting copy is often too small | Project copy 11px, tags 8px, several mobile annotations 7-9px | Set readable floors; remove low-value annotations instead of shrinking them |
| The archive is lengthy even before reading details | Two-column cards; count panel pushes first project below the initial mobile viewport | Use compact catalogue rows, a small inline count, and expandable descriptions |
| State and award text are mixed | Archive `status` holds awards, event names, categories, and maintenance descriptions | Separate lifecycle, event, award, and editorial highlight |
| Whole-object deduplication can discard richer fields | Last record wins in `Map`; Singen's archive stack replaces fuller featured stack | Merge fields deliberately into one canonical record; reject future duplicate IDs |
| Command palette and build sequence exist but are unmounted | No page/layout imports them | Restore their useful concepts with corrected destinations |
| Old links no longer match homepage anchors | Palette `#projects`, `#about`, `#now`, `#hackathons`; featured articles have no project `id` | Publish a compatibility map and stable targets |
| Some useful content exists only in data | Homepage slices hackathons to five and leadership by array index; fuller experience/education in `content.ts` | Surface complete records on `/about`; stop selecting people/roles by array index |
| Current art can imply functionality that is not documented | FilmGram illustration resembles a full GUI; graph uses example counts/MAS label | Label concepts visibly and use neutral example data; obtain real evidence before showing actual UI |
| Disclosure has drifted | Source notes say illustrations are labelled; active showcase has no visible illustration caption | Make asset kind a required field rendered by the media component |
| Important technical stories have no internal destination | L.A.R.P. and CloudSCAPE have no public app/source link; active cards offer no detail action | Give them factual case records and a contextual contact link |
| Test source describes an earlier site | “Enter workshop”, old anchors, four-project assumptions, obsolete counts | Rewrite expectations during implementation; do not claim the old suite covers the current site |
| Brand/support files have drifted | Empty-name `app/site.webmanifest`, populated public manifest, duplicated icon filenames; OG palette differs | Audit actual served assets before removing redundant files; keep stable URLs |

### 3.5 Route and current section inventory

| Existing route / resource | Current contents | Decision and reason |
| --- | --- | --- |
| `/` | Header; split hero; current-focus strip; nine filtered projects; three roles; community metrics/awards; story/skills/education; contact; footer | **REDESIGN** all sections; preserve facts and redistribute depth |
| `/projects` | Search; four categories; year/Undated filters; count/reset; 65 project cards; six “Beyond the code” links; contact/GitHub footer | **REDESIGN** as a dense catalogue; retain every record, description, stack and link |
| `/resume` | September 2026 label; inline PDF preview; open/download fallback | **REDESIGN** the wrapper; **KEEP** original document |
| `/resume/document` | PDF with inline disposition | **KEEP** endpoint, MIME type, filename and byte identity |
| `/resume/download` | Same PDF with attachment disposition | **KEEP** URL and `Soh-Hong-Yu-Resume.pdf` download name |
| `/booth` | Six event experiences; two Instagram reels; demo/source links; build note | **REDESIGN** as an event field report; retain existing noindex/nofollow intent |
| `/opengraph-image` | 1200 × 630 generated image; local mascot; identity/tagline | **REDESIGN** with new typography/palette; preserve local generation |
| `/sitemap.xml` | Home, projects, resume | **KEEP + EXTEND** with approved indexable new pages |
| `/robots.txt` | Allows crawl; points to sitemap | **KEEP**; page noindex handles booth exclusion |
| `/site.webmanifest` and icon URLs | Public brand assets; overlapping app files | **MERGE** declarations after checking served output; keep URLs |
| Unknown routes | Framework fallback; no custom not-found page | **REDESIGN** fallback with useful home/archive links; preserve HTTP 404 |

Current home targets: `#main`, `#content`, `#top`, `#work`, `#experience`, `#community`, `#story`, `#contact`. Dormant process target: `#build-loop`. Existing archive anchors are the 65 stable IDs in Appendix A. Booth targets `#booth-content`, `#in-action`, and `#experiences` remain available.

### 3.6 Content decisions beyond projects

| Content | Facts to preserve | Decision / destination |
| --- | --- | --- |
| Identity and voice | Soh Hong Yu; UltraRaptorYT / UltraRaptor; Singapore; software, AI, automation, unusual experiments | **KEEP / REDESIGN** cover, About, metadata; make the name the headline; retain “no one asked for” as optional voice copy |
| Current activities | NUS CS; Entrepreneurship minor; C-Innovators; FilmGram; AI Singapore role; Summer 2027 software/AI internship interest | **MERGE** into dated `/now` data and homepage excerpt |
| AI Singapore | Programmes and Partnerships Associate; Oct 2026-Present (title confirmed by owner; original source recorded planned end Sep 2027); talent development, outreach, curriculum/gamified learning | **UPDATE** title and stale starting language; do not infer individual completed work |
| GovTech | Software Engineer, Cybersecurity Group; Apr 2023-Jun 2024; React/Elasticsearch; AWS/Azure findings; IM8/CloudSCAPE; Terraformer reverse-IaC | **MERGE** fuller record into homepage summary and `/about#experience`; connect `cloudscape` case file |
| Ministry of Education | Sep 2021-Nov 2022; Relief Corporate Support Officer; web development; HR automation; about 3h to under 1h; source notes report 67%+; PDF/web tools | **MERGE** into one record; show measured time change once, retain source wording without inventing precision |
| NUS education | Aug 2026-May 2030 expected; Bachelor of Computing, CS; minor/programme above | **MERGE** current shorthand with detailed dates; `/about#education` |
| Singapore Polytechnic | Apr 2021-Apr 2024; Applied AI and Analytics; CGPA 3.97/4.00; 15 Distinctions; 7 As; Singapore Digital Scholarship; Director's Honour Roll | **KEEP / MOVE** full education record to About; concise home excerpt |
| Singapore Youth AI | Advisor, previously VP; 2024-present; 700+ members | **KEEP** community record; distinguish community size from personal impact |
| SP School of Computing Club | President; 2022-2023 | **KEEP** community/leadership collection |
| SEED Community | President; 2022-2024; 250+ members; 26 workshops | **KEEP** both measures and role, including currently hidden member count |
| BW Monastery | Volunteer / youth and children's programmes; 2017-present | **KEEP** human context and booth connection; don't imply sole authorship of every installation |
| About paragraphs | Manual-work frustration, end-to-end building, watching real people use it | **KEEP / EDIT** lightly for voice, never replace with generic professional bio |
| Skills | 20 strong skills and six interests in JSON | **KEEP / MOVE** full toolbox to About; selected relevant technologies alongside projects; no invented proficiency meters |
| Four-step build process | “This is annoying.” → “What if I just…” → “Okay, it works.” → “Oops. A real product.” | **REDESIGN** dormant sequence as an unpinned annotated path |
| Personal details only in source notes | Volunteering since 13; occasional tank technician | **ARCHIVE** in source notes until context/copy is confirmed; no new public claim or illustration inferred |
| Private content boundary | JSON `do_not_publish` exclusions | **KEEP** editorial constraint; exclude from client content exports and public pages |

Awards must remain distinct records. Full inventory and proposed mapping:

| Existing achievement | Project mapping | Destination / treatment |
| --- | --- | --- |
| LifeHack 2026, Rezolve AI Consumerism Challenge winner | PickMe | Homepage pass, project case, About; use user-confirmed challenge wording, never overall LifeHack winner |
| SMU Legal-Tech Hackathon 2026, 2nd place / highly endorsed by judges | L.A.R.P. | Project case and pass; retain attribution as user-supplied |
| OpenAI GPT-6 Astra Hackathon 2026, People's Choice Award · Top 6 | Atelier | Preserve current JSON claim; attach source reference before expanded story; do not invent judging details |
| NUS Hack&Roll 2026, Most Entertaining Hack | Shape Up! | Event pass and archive/case link |
| NUS Hack&Roll 2025, Best Pre-University Hack | Art-ificial Failure | Event pass and archive/case link |
| NUS Hack&Roll 2024, Best Pre-University Hack | A Brilliant Cobra Duel | Event pass and archive/case link |
| PolyFinTech API 100 / API Hackathon 2023, Generative AI category champion | Singen | One award record; reconcile event naming, preserve category qualifier |
| Singapore FinTech Festival 2023, 1st Runner-Up | Singen | Separate award linked to the same project |
| Batey Hackathon 2022, Gold Winner | Shiok! | Restore from beyond homepage's five-entry slice |
| NUS ReWired 2024, 1st runner-up | ReRemote | Extract existing archive fact into awards collection |
| EduLearn / Innovate2Educate, champion (2023 archive year) | ARcademy | Preserve naming uncertainty in editorial source; do not invent official title |
| IdeateCOMM 2023, champion | SilverLink | Keep linked award |
| DSAC Makerspace, 1st place (2021 archive year) | Give Me a Brieck | Keep linked award |
| FIT Hackathon 2021, finalist | StoryAge | Keep finalist status, not a win |
| DeepTech Mover, 1st runner-up, year unknown | RUBI Chatbot | Keep undated award; do not assign RoboTech's or another event's year |

The archive also contains participation captions. Preserve those as event context, without promoting them to awards.

### 3.7 Media, assets and outbound links

| Asset / group | Existing use and proposed decision |
| --- | --- |
| `public/Profile Photo without Background.png` (85,354 bytes) | Original red mascot upload; **KEEP** original and OG input; use as the hero signature and sparingly in About/footer |
| `public/avatar.webp` (16,556 bytes) | Optimized, statically imported mascot; **KEEP** image helper and explicit dimensions |
| `public/Profile Pic White Cube Background.jpg` (31,110 bytes) | Original alternate upload; **ARCHIVE** as source asset; no current active reference found |
| `public/favicon.ico`, 16/32px PNGs, Apple 180px, Android 192/512px PNGs | **KEEP** recognisable mascot icons and stable URLs; palette change does not require recolouring the mascot |
| Duplicated `app/` Apple/Android/favicon PNG files | **MERGE / REMOVE redundant copies only after output inspection**; avoid silently changing icon precedence |
| Both `site.webmanifest` files | **MERGE** into one served manifest with real name and new theme colour; no new PWA/offline feature implied |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Starter graphics, no active usage found; **REMOVE** only after final reference search |
| `app/resume/SohHongYu_Resume_caa20260917.pdf` (49,025 bytes) | **KEEP byte-for-byte**; new visuals do not rewrite the source resume |
| `FilmArt`, `NotebookArt`, `GraphArt`, `PickMeArt` | **REDESIGN / REUSE concepts** as visibly labelled diagrams; these are not product screenshots |
| `icons.tsx` | **KEEP / STANDARDISE** shared line icons; no mixed icon family |
| Instagram reels `DJk4E4DT5CR`, `DKOyaWfpNL3` | **KEEP** on `/booth`; replace immediately loaded embeds with user-activated players and external fallback |
| ReRemote and Unicorn's Adventure YouTube demos | **KEEP** exact links in project records; optional click-to-load video only after media review |
| Local product screenshots and videos | **NONE found** in the current public directory; real captures must be sourced later, never represented as already available |

Keep the email and every social destination in `siteContent.links`: GitHub, LinkedIn, Instagram, TikTok and YouTube. Keep `https://beacons.ai/UltraRaptor` as the external collection. Keep all six `elsewhereLinks`, including Singapore Youth AI, EAE Tips & Tricks, alternate YouTube channel URL, Instagram, TikTok, and Tellonym. The social aliases may be consolidated visually only after confirming the same destination; retain the source URLs in the content manifest. Appendix A records project descriptions and every project/demo/source/extra link.

### 3.8 Interaction and component disposition

| Existing capability | Decision |
| --- | --- |
| Homepage Everything / AI + creative / Useful systems filters | **MOVE / MERGE** discovery into archive facets; preserve equivalent collections via links/query aliases; selected homepage becomes curated |
| Archive search, category, year, Undated, count/reset/empty state | **KEEP / IMPROVE** with URL state, compact presentation, status announcements and deep-link visibility |
| Native `Dialog` escape/backdrop/focus plumbing | **KEEP / AUDIT** as palette foundation; verify focus restoration and all focusable element types later |
| `ProjectDetails` modal | **MERGE** content and contact fallback into real `/projects/[slug]` pages; no modal-only project stories |
| `CommandPalette` | **RESTORE / REDESIGN** globally; all 11 current commands remain available with corrected destinations |
| `BuildSequence` | **REDESIGN** content/path; replace long pinned scroll mechanism |
| `HeroScene` / `Reveal` | **REMOVE obsolete wrappers** after new static-first rendering is complete; preserve reduced-motion intent |
| `StudioDock` | **MERGE** useful links into shared header and mobile menu; remove duplicate floating dock |
| Avatar orbits, arbitrary coordinates, rotating cards | **REMOVE decorative composition** from hero; retain original mascot as a static die-cut hero collage, use meaningful project annotations elsewhere |
| PostHog page views / leaves and home-filter event | **KEEP** optional analytics; migrate filter event deliberately, preserve DNT, disabled autocapture and disabled recording |

### 3.9 Existing SEO and support metadata

| Field | Current value / behaviour | Proposed handling |
| --- | --- | --- |
| Home/default title | `Soh Hong Yu — AI & Software Engineer` | Keep factual identity and discipline; each new page gets its own title |
| Home/default description | `Soh Hong Yu is a Computer Science student at NUS building software, AI systems, experiments and things nobody asked for.` | Preserve meaning; editorial changes must remain accurate |
| Metadata base / home canonical | `https://sohhongyu.dev` / `/` | Retain production domain; never replace with analytics hostname |
| Projects metadata | `Projects | Soh Hong Yu`; description covers software, AI systems, multiplayer event experiences and experiments; canonical `/projects` | Keep purpose; update social fields per route |
| Resume metadata | `Resume | Soh Hong Yu`; description covers reading/downloading education, experience, projects and awards; canonical `/resume` | Keep document discovery and download intent |
| Booth metadata | `Interactive Booths | Soh Hong Yu`; six physical-digital experiences; canonical and OG URL `/booth`; `index: false, follow: false` | Preserve explicit exclusion and route-specific OG fields |
| Global Open Graph | Site name `Hong Yu Makes`; locale `en_SG`; type `website`; root URL | Unify displayed brand name after review; avoid inheriting the home URL for new case pages |
| Global Twitter | `summary_large_image` | Keep large preview card |
| Generated OG image | PNG 1200 × 630; alt `Soh Hong Yu. Building things no one asked for.` | Keep dimensions/accessible intent; redesign visual composition |
| Document language / browser theme | `en`; viewport theme `#f3f0e6` | Keep language; update theme to shared paper token |
| Icon declarations | 16/32px icons, shortcut ICO and Apple touch icon with `?v=transparent` | Preserve cache-safe asset references until intentional version change |
| Sitemap / robots | Three indexable page entries, monthly change frequency; robots allows `/` and references sitemap | Extend from actual published routes; exclude unready content and `/booth` |

## 4. Information architecture

```text
/
  #work            four selected project clippings
  #ventures        entrepreneurial work / commercial case studies
  #now             dated current-focus excerpt
  #build-loop      thought process
  #experience      three concise professional records
  #hackathons      small selection with link to full collection
  #community       people / event building
  #about           short human introduction
  #contact         email + social + resume
/ventures          verified ventures and entrepreneurial work
/projects          complete searchable catalogue (65 existing records)
/projects/[slug]   one factual case record per canonical project
/about             story + full experience + education + community + awards + toolbox
/now               manually maintained current activities and availability
/resume            readable wrapper around the existing original PDF
/resume/document   inline original PDF
/resume/download   original PDF attachment
/booth             existing event collection, remains noindex/nofollow
```

Do not add an empty blog, fake notebook entries, or a separate “experiments” route with duplicate project data. Experiments and hackathon builds are archive views, backed by explicit curated facets. A full case study is a richer presentation of a project record, not a second project.

**Global navigation:** `sohhongyu.dev    Home    Projects    Ventures    About    Now    Resume ↗`. Use a thin ink rule or subtle paper strip; active route uses a red hand-drawn underline. Search remains a labelled action and mobile menu item. Contact links lead to `/#contact`. No empty Writing route unless actual writing exists.

**Route contracts:** retain `/projects`, `/resume`, both PDF endpoints, `/booth`, and all archive fragment IDs. New case slugs reuse existing project IDs, including `notebook`, `mrd-2026`, and `cloudscape`. Display names can change without changing URLs.

## 5. Homepage structure

### 00 — Personal scrapbook cover

Desktop: 12-column grid, left six columns for live HTML text, right six for the mascot collage. At 1440px use a 1280px maximum inner width, 64-80px gutters, approximately 480-560px hero height. The title is two lines of black brush lettering, **Soh / Hong Yu**, with a red brush underline. Provide an accessible text H1 even if a custom SVG wordmark is used. Left-align the proposition and keep it to two or three lines.

Suggested copy (editorial proposal):

> builds things at the intersection of technology, people and impact.
>
> I build useful software, explore business ideas and create interactive experiences that bring people together.

Primary action: **View my work →** (black ink-filled button). Secondary: **Get in touch** (ink outline). Resume stays in navigation. Do not put NUS, AI Singapore, institutional logos, university photos, or a prominent student/job label in the hero. Move current role and studies to Experience/About/Now. Do not render a decorative phone mockup.

Right: original UltraRaptor avatar as a sticker, optionally with laptop, layered over torn grid paper, monochrome abstract photocopy fragments and one or two handwritten notes. Use red starbursts, an arrow and limited masking tape. Keep the mascot dominant, not the background. No fabricated personal/event photographs. Use a static responsive image or layered static assets; no animation needed for first paint.

### 01 — Selected work

Show four project clippings: **Overcooked IRL, PickMe, Terraformer / CloudSCAPE, HouseCut (existing FilmGram ID; public naming pending verification)**. This is the proposed editorial selection from the approved design discussion, not a deletion of other featured records. Each uses genuine media or a labelled diagram, title, one-sentence purpose, one verified proof point where available, and a case link. Desktop four columns or an asymmetric 2+2 spread; tablet two columns; mobile single column. Paper edges and tape are decorative only, not on every card. Link to the complete archive; keep all nine previously featured projects available as a curated collection and preserve every case route. Do not replace real work with a generic “Various Hackathons” card.

### 02 — Building beyond code / Ventures

Prominent wide paper strip or yellow note with handwritten heading, one sentence and a black ink action to `/ventures`. If approved venture records exist, feature one or two with customer problem, contribution, status and evidence. No invented company ownership, clients, revenue or traction. Until confirmed, present the entrepreneurial focus and link only to meaningful existing content; do not publish an empty route.

### 03 — Work in the real world

Three concise editorial records, newest first: AI Singapore (Programmes and Partnerships Associate), GovTech and MOE. Use dates in the margin and role/contribution in the reading column. NUS education is supporting context here or in About, not hero identity. Preserve all detailed evidence in About. Add scholarship context there.

### 04 — People and recognition

One compact community spread: Singapore Youth AI Advisor (former VP), community size 700+; SEED 250+ members and 26 workshops where useful. Link to complete roles and awards in About. Show selected event passes only if they add evidence beyond project captions. Use verified photos, not generated event imagery.

### 05 — Personal notes / optional experiments

A short dated current-focus note links to `/now`. Optional four-step build sequence or playful demo may appear lower on the page; never require interaction to understand the site. The four identity pillars from the reference are optional visual motifs, not four mandatory repetitive content blocks. Preserve historical anchors using meaningful targets or compatibility anchors.

### 06 — Contact

A generous closing paper spread: “Got an interesting problem?” or “Let's build something interesting.” Selectable email, Copy email, GitHub, LinkedIn, resume and secondary social links. No fake terminal or forced chat. End with a small mascot stamp and simple footer.

**Homepage pacing:** the hero and beginning of selected work should be visible at a typical desktop viewport. Mobile prioritises name, proposition, actions, then compact mascot art and selected work. Do not compress the entire reference collage into one screen.

## 6. Page-by-page design

### `/ventures` — entrepreneurial portfolio

Use the same paper system with a more restrained editorial case-study composition: problem, intended audience, solution, personal contribution, validated status and evidence. Show only owner-approved public projects; distinguish concept, prototype, validation, launched and operating. Do not imply revenue or customers without evidence. Reuse canonical project IDs where appropriate rather than duplicating data. If no publishable entries are available, defer the route and retain a concise homepage note.

### `/projects` — catalogue

Use a large `PROJECT INDEX` heading, a one-line introduction and a small record count. Bring the first records high in the page. Desktop column structure: stable ID, year, title/one-line purpose, category, lifecycle if known, expand control. Use continuous rules and aligned columns; no individual card backgrounds, decorative monograms, or hero count panel.

The title is a real case-page link. A separate button expands the existing description, full stack, award/event context, source/demo/extra links and contextual contact fallback. Several entries may remain expanded. Hover/focus on the title can reveal a preview in a reserved desktop side region only where genuine media or a labelled diagram exists. No blank preview or default initials image is required for sparse records.

Filters: retain the four existing categories, year and Undated. Add multi-valued facets `AI`, `Web`, `Automation`, `Hackathon`, `Experiment` only when records are explicitly tagged. `Weird` is an optional editorial collection, never inferred from names. Search includes title, description, stack, category and event. State is shareable in `?q=&category=&year=&tag=`; back/forward restores it. Legacy home categories map to explicit collections retaining their current membership.

Default sort: documented/source year descending, undated last; deterministic title tie-breaker. A date derived from repository creation remains labelled as an archive year in the data, not silently upgraded to a launch date. Visible IDs never renumber when filtering. Use the current slugs as IDs in version one; do not claim fictional build sequence numbers.

Direct `/projects#singen` and every existing fragment must reveal the relevant row even if restored filters would hide it, then position/focus it appropriately. Announce a cleared conflicting filter. Keep records server-rendered; hydration adds filtering. Empty state retains “Nothing in this drawer” with Clear filters. Keep Beyond the code below the catalogue.

### `/projects/[slug]` — case file

One canonical record for every archived project. Header: back to catalogue, stable project ID, large title, short purpose; definition list for year, category, lifecycle, event/award, stack and links. Unknown fields are omitted or shown as “Not recorded” where the distinction helps; never default to Shipped. Show the existing known description even if no long narrative exists.

For the nine major projects, add approved sections as evidence becomes available:

1. **The annoyance** — actual problem and intended users.
2. **The idea** — approach and why it was worth trying.
3. **The build** — Hong Yu's role, constraints, collaborators where known.
4. **How it works** — accessible diagram, real interface captures or a clearly labelled reconstruction.
5. **What broke** — concrete failures only when supplied; don't invent a debugging anecdote.
6. **The result** — shipped artefact, event use or documented recognition, with scope.
7. **What I'd change** — owner-authored reflection, optional.

Do not display empty section headings or “coming soon” filler. Sparse archive records get a concise case file containing their known description and links. The richer story is an editorial readiness task, not a reason to fabricate text. No client secrets, private work screenshots, attendee records or proprietary GovTech internals in the artefacts.

Desktop: title across full width, 3-column metadata rail and 7-column reading area, up to 2 columns for margin commentary. Mobile: short metadata definition list and a condensed step diagram with labelled controls. Footer: archive return and two manually related builds; deterministic relevance, no external recommendation service. Each published page receives its own canonical, description and social image.

### `/about` — person and complete record

Opening “Hey, I'm Hong Yu” is appropriate here. Use the three current About paragraphs with a compact portrait/mascot and a small personal annotation. Follow with anchors `#experience`, `#education`, `#community`, `#hackathons`, `#toolbox`. Preserve all content in §3.6, including fuller contribution bullets and all achievements. Experience rows can reveal fuller technical detail through native disclosure; key outcome/date/role always remain visible. Awards read as a chronological collection of event passes with expand-to-story and project links. Keep institutional dates and award qualifiers readable.

No fictional hobbies, invented photos, skill percentages, contribution counters, or AI chat about the person. Social and Beacons links connect to existing public material.

### `/now` — dated workbench note

Use `NOW / last edited <date>` and a short definition list. Maintain the exact current project, programme, role status and opportunity interest from one content source. Add experiments only when Hong Yu supplies them. Never render “likely another hackathon” as a confirmed activity. A past entry may be retained later if deliberately authored, but no fabricated activity history. Link FilmGram by ID and reuse this data in the homepage excerpt.

### `/resume` and PDF endpoints

Shared site shell; document title, September 2026 update label, Open PDF and Download actions above any preview. The PDF is a document artefact with a restrained border and explicit size/aspect space. On mobile, make opening/downloading primary; preview is user-expandable to avoid a tall blank viewer. Provide an HTML summary from the same canonical experience/education records for visitors who cannot use the embedded PDF. Do not imply that changing site data rewrites the uploaded PDF; record their dates separately. Preserve the existing two route-handler contracts.

### `/booth` — field report

Keep the “Beyond the screen / Into the booth” idea. Present six numbered installation records with input → system → participant response sketches and captions grounded in current descriptions. Retain the three projects already linked to archive entries: VR Buddha, Whack The Poisons!, Overcooked IRL. Retain NFC Lantern Booths, Walking Lotus and Blow the Fire Away as installation records even without archive IDs; don't fabricate repos or create duplicates to satisfy a visual template.

Keep both Instagram reels and their exact external fallback links. Load an embed only after a labelled “Load event reel from Instagram” action. A poster is optional only if sourced with permission; a typographic reel cover is the honest fallback. Existing per-experience demo and source controls remain. Preserve `noindex, nofollow` and exclusion from sitemap; noindex does not mean private access.

### Utility presentation

Give unknown project slugs a real 404 with archive search/link. Loading and error states use plain readable status text in the shared grid. Regenerate OG images from the same tokens with a small wordmark, clear title and project diagram fragment; social rendering must not depend on browser-only code. Keep sitemap, robots, manifest and icon output consistent with the approved routes and branding.

## 7. Visual system — authoritative graphic specification

### 7.1 Palette and material

| Token | Light | Optional dark edition | Purpose |
| --- | --- | --- | --- |
| `--paper` | `#F7F5ED` | `#211E1B` | Warm paper canvas |
| `--paper-raised` | `#FFFCF5` | `#302B25` | Reading surfaces |
| `--ink` | `#111111` | `#F7F5ED` | Type, primary button |
| `--ink-muted` | `#59534C` | `#C9C1B5` | Secondary text |
| `--accent` | `#D51C26` | `#FF7272` | Accessible red links and focus candidate |
| `--marker-red` | `#FF3B3B` | `#FF3B3B` | Decorative brush marks |
| `--highlight` | `#FFE85C` | `#FFE85C` | Marker swipe behind dark text |
| `--lavender` | `#E8E6FF` | `#40384E` | Optional category paper |
| `--rule` | `#C7C4BB` | `#5B554D` | Decorative rules; stronger borders for controls |
| `--tape` | `#E5D2A6` | `#796745` | Masking tape accent |

Light edition is the reference. Dark edition is optional and must be independently reviewed; not a generic blue-black theme. Test actual contrast combinations. Keep mascot colors unchanged. No cobalt/lime as brand colors, glass panels, gradient blobs or glossy SaaS aesthetics.

### 7.2 Typography

| Use | Proposed face | Desktop | Mobile |
| --- | --- | --- | --- |
| Name/hero | Custom brush wordmark or Caveat Brush | 96-132px | 58-80px |
| Section headings | Caveat Brush | 42-56px | 32-40px |
| Body | Inter | 16-18px | 16px |
| Notes/captions | Caveat or IBM Plex Mono | 14-18px | 14-16px |
| Metadata / tags | IBM Plex Mono | 12-14px | 12-14px |

Use handwritten lettering for expressive hierarchy, not long paragraphs. Body line height 1.55-1.7. Use real text for all substantive content. Font choices are implementation candidates; the generated brush lettering is a visual reference, not an exact font sample. Self-host licensed fonts/subsets and use stable fallbacks.

### 7.3 Paper and collage asset recipes

| Graphic | Implementation | Constraints |
| --- | --- | --- |
| Base paper | Seamless subtle WebP grain or small SVG texture | One shared layer, low contrast, no heavy repeated photograph |
| Torn edge | Small reusable SVG mask or edge asset | Apply to decorative layer; never clip text, focus rings or controls |
| Tape | Translucent beige irregular strip with slight rotation | One per major clipping at most; decorative pointer-events none |
| Brush underline | Red SVG stroke with irregular ends | Behind or below text; no impact on layout |
| Margin doodles | Hand-drawn SVG arrow, star, rays, check mark | Limited marks per composition; aria-hidden when decorative |
| Mascot sticker | Original avatar or approved laptop variation; white die-cut border | Keep source asset; reserve intrinsic dimensions; no NUS/AI Singapore graphics |
| Photocopy fragments | Abstract monochrome textures, halftone, grid paper | Low contrast; no invented documentary images |
| Project clipping | Real screenshot/diagram, paper mat, concise live text | Flat reading area; optional slight tilt of image only; visible media disclosure |
| Stamp | Ink outline or red label | Actual status/award only; no fictitious certification |

Layer order: base paper → texture → torn scraps → photo/mascot → decorative tape/ink. Keep text and interactive elements on a separate top layer. Use shallow shadows (e.g. 0 2px 5px rgba(30,20,10,.10)); do not turn each section into a floating card. Decorative rotations generally ±2-5 degrees; never rotate body text. Use `pointer-events:none` for decorative overlays. Hide expendable layers on narrow screens.

### 7.4 Grid, spacing and controls

Max content width 1280px; 12 desktop, 6 tablet, 4 mobile columns. Gutters 24px desktop / 16px mobile; page padding 64-80px desktop, 20-24px mobile (16px at narrow widths). Section gaps 80-112px desktop, 48-64px mobile. Spacing scale 4/8/12/16/24/32/48/64/96px. Primary controls black fill with cream text, secondary ink outline, 4-8px soft irregular corners, minimum 44px target. Tags use restrained outline or pale paper fills, not ubiquitous pills. Links have visible underline/focus.

### 7.5 CSS starter (proposed, not implemented)

```css
:root {
  --paper: #F7F5ED;
  --paper-raised: #FFFCF5;
  --ink: #111111;
  --ink-muted: #59534C;
  --accent: #D51C26;
  --marker-red: #FF3B3B;
  --highlight: #FFE85C;
  --rule: #C7C4BB;
  --tape: #E5D2A6;
  --content-max: 1280px;
  --gutter: clamp(16px, 4vw, 64px);
  --section-gap: clamp(48px, 8vw, 112px);
  --font-display: 'Caveat Brush', cursive;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-note: 'Caveat', cursive;
  --font-mono: 'IBM Plex Mono', monospace;
}
body { background: var(--paper); color: var(--ink); font-family: var(--font-body); line-height: 1.6; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
```

### 7.6 Do / don't

Do: layered paper concentrated at hero, distinctive brush name, red original mascot, calm reading sections, real screenshots, clear venture path. Don't: phone mockup, institutional hero branding, all-handwritten body text, busy corkboard on every page, generic SaaS cards, fake screenshots, tiny annotations, decorative motion that delays content.

## 8. Component system

| Component | Responsibility and content contract |
| --- | --- |
| `SiteShell` / `SiteHeader` / `SiteFooter` | Shared grid, skip link, nav, menu, contact; route-aware links and one palette instance |
| `PaperSurface` / `TapeAccent` / `BrushUnderline` | Reusable decorative paper treatment; never clips text or focus, static fallback |
| `MascotCollage` | Original avatar plus optional approved sticker variant; static-first, no institutional art |
| `ProjectClipping` / `VentureNote` | Genuine media, readable text, verified evidence, clear case link |
| `SectionLabel` | Section ID, number and heading association; numbering is page order, not an accomplishment |
| `ProjectIndex` | Semantic project list, query/facet state, count and URL restoration; all records in initial HTML |
| `ArchiveRow` | Stable project ID, title link, short description, metadata, separate expansion control and preserved links |
| `ProjectArtifact` | Chooses a named artefact variant by project ID; shared caption/actions, bespoke internal composition |
| `TechnicalDiagram` | Small typed node/edge model; ordered text alternative, selected-step control, no general graph-editor runtime |
| `Annotation` | Short factual note linked to a figure or text; optional decorative leader line is hidden from accessibility tree |
| `StatusStamp` | Lifecycle label and symbol; separate `AwardStamp`/event label; never infer shipped from repo presence |
| `CommandPalette` | Dialog, combobox, grouped navigation/project results, keyboard handling and deterministic aliases |
| `ExperienceEntry` | Organisation, role, dates, summary, contribution bullets and relevant tech; optional details disclosure |
| `HackathonBadge` | Event, year/undated, qualified result, project reference and expandable sourced story |
| `CaseFileHeader` | Project metadata definition list, title, evidence state and direct source/demo actions |
| `NowNote` | Owner-maintained fields and last-updated date; shared between home and Now page |
| `MediaFigure` | Media kind, dimensions, alt/caption, source, optional click-to-load third-party embed |
| `ResumeDocument` | Open/download controls, dated document info and optional viewer; uses existing endpoints |
| `CopyEmail` | Clipboard action with success/failure text and selectable email fallback |

Use server components for content and structure. Client components are small islands around search, palette, disclosures when needed, and diagram selection. Layout decisions must not require duplicating project descriptions in JSX. Native links and disclosures should carry the simple cases.

## 9. Interaction system

### 9.1 Core interaction rules

| Input | Behaviour |
| --- | --- |
| Hover | Underline/colour change and ≤3px arrow movement; optional diagram preview duplicates a focus/tap action |
| Click / tap | Select a labelled artefact step, expand a row, open a case file or activate a media player; no ambiguous clickable containers |
| Scroll | Normal document scroll; one-time diagram line reveal where useful; no scroll-jacking, forced horizontal scroll, or pinned story progress |
| Keyboard | Logical DOM order; visible focus; Enter/Space controls; native link behaviour; Escape closes palette/menu; focus returns predictably |
| Cursor | Native cursor by default; pointer for controls; no global follower, magnetic displacement, or precision-only target |
| Navigation | Fast standard page navigation; no route transition that conceals content or delays links |

Optional paper hover lift ≤2px and one-time underline draw are allowed. Only one actively changing diagram per visible exhibit. No camera, microphone, motion sensor, model call, account sign-in or device permission for portfolio demonstrations. Use small deterministic illustrations of documented behaviour; “Try the actual project” opens the existing external app.

### 9.2 Command palette

Restore `Cmd+K` and `Ctrl+K`; mobile has a labelled Search button. Group results as Pages, Projects, Elsewhere. Search the canonical 65 project names and aliases as well as navigation commands. Display platform-appropriate shortcut hints. Maintain query and selection safely through empty results; arrow keys move, Enter activates, Escape closes. Focus the input on open and return to the invoking control on close. Outside click may dismiss; don't allow the background to remain focusable.

| Existing / proposed command | Destination or action |
| --- | --- |
| Projects / work | `/#work` |
| Experience | `/about#experience` |
| Project archive / archive | `/projects` |
| About | `/about` |
| Now / what is Hong Yu building? | `/now` |
| Hackathons | `/about#hackathons` |
| Resume | `/resume` |
| Contact | `/#contact` |
| GitHub / LinkedIn | Existing canonical external URLs |
| Random project / surprise me | Select a canonical internal case route; never launch an arbitrary external app |
| Experiments / questionable ideas | `/projects?tag=experiment` using curated tags |
| Ship something | Open `/#build-loop`; a playful alias, no fake action or sound |
| A project name | `/projects/<stable-id>` |

Keep normal navigation complete. No AI answering service is needed. Do not capture search text into analytics.

### 9.3 Analytics intent

Retain optional PostHog, `respect_dnt`, disabled autocapture and disabled session replay. Preserve current pageview/pageleave behaviour until evaluated in implementation; avoid double-capturing through a second provider. Track useful outcomes with bounded properties: project ID for case/demo/source clicks, controlled filter names, resume download intent, contact action and palette use. Clipboard success and network availability have explicit UI feedback independent of telemetry. A browser click event is download intent, not proof the PDF downloaded.

Current code uses `NEXT_PUBLIC_POSTHOG_KEY`; the pasted setup used `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`. Implementation must standardise/document this or support the old name as a fallback in both initializer and capture wrapper. No environment values belong in this document.

The production website hostname continues to serve the website. Configure the managed analytics proxy on a separate hostname such as `e.sohhongyu.dev`, only after that hostname is live. Use PostHog's generated target and appropriate regional `ui_host`; keep the project usable if analytics is blocked. A proxy improves delivery but is not a guarantee against blocking and must not bypass explicit opt-out. DNS repair is not coupled to publishing the redesign. [PostHog managed proxy guidance](https://github.com/PostHog/posthog.com/blob/master/contents/docs/advanced/proxy/_snippets/managed-reverse-proxy.mdx)

## 10. Motion system

Motion expresses selection, construction, and direction. Prefer CSS opacity/transform for small feedback and inline SVG stroke drawing for diagrams. Reuse Framer Motion only when it earns its bundle cost; the current dormant components do not justify loading their animation system everywhere.

| Token / purpose | Duration | Easing / behaviour |
| --- | --- | --- |
| Immediate state | 0ms | Selection, focus, reduced-motion state |
| Control feedback | 100-140ms | `ease-out`; colour/underline |
| Diagram selection / disclosure | 160-220ms | `cubic-bezier(.2,.8,.2,1)`; max 8px movement |
| Figure reveal | 240-320ms | Same curve; optional once per entry, content visible by default |
| Diagram assembly | 360-480ms total | Sequential strokes, ≤60ms stagger; once, never a continuous loop |
| Stamp | 120ms | Short 2px translation/opacity change; no bounce |

No constant blinking cursor, ambient rotating objects, autoplay reel, kinetic hero cycle, parallax background or mandatory typewriter paragraph. SVG drawing must stay small enough to avoid expensive full-page repaints. Pause anything offscreen. With `prefers-reduced-motion: reduce`, render final diagram paths immediately, eliminate movement/smooth scrolling and keep controls functional. Content must not start hidden while waiting for JS or an intersection observer.

## 11. Responsive system

| Area | Desktop ≥1100px | Tablet 700-1099px | Mobile <700px |
| --- | --- | --- | --- |
| Header | Wordmark + three destinations + Search shortcut | Same if it fits; otherwise mobile menu pattern | Wordmark, Search, Menu; 44px targets |
| Cover | 6/6 name and mascot collage | Balanced split or stacked, reduce scraps | Name, proposition, actions, compact mascot; no phone mockup or institutional callouts |
| Selected clippings | Four columns or 2+2 | Two columns | Single column, genuine media and live text; fewer decorations |
| L.A.R.P. graph | Branch diagram with side commentary | Fewer displayed branches with full text list | Indented dependency list with selected branch highlight; no scaled-down unreadable graph |
| FilmGram pipeline | Six-step rail with output panel | Three-by-two or vertical step rail | Named step buttons plus one output panel; all steps in text; no swipe-only control |
| PickMe report | Offset product/report columns | Two readable panels | Product specimen above missing-info report; same explanatory labels |
| Notebook | Wide ruled page with marginal response | Narrow page, fixed text areas | Compact page; tap “Show response”; no finger-drawing requirement |
| Archive | Aligned rows, optional reserved preview | Remove nonessential columns into details | Two-line record: title + year/category; expansion has full text/links; no horizontal table scrolling |
| Experience | Date/company/outcome columns | Date rail + body | Date above role; outcome below; retain metrics |
| Awards | Varied pass widths within a grid | Two columns | Compact stacked passes; all names visible, no tiny rotated text |
| Case files | Margin metadata + reading column | Metadata above body | Short metadata definition list; figures simplified; full reading width |
| Resume / booth | Document preview / side-by-side media | Reduce figure columns | Optional PDF preview, on-demand reels, explicit fallback links |

At 320px, wrap long project names and email addresses; remove ornamental marks first. At 200% zoom, switch naturally to narrower layouts. At 400% zoom, provide readable reflow without page-wide horizontal scrolling. Do not use `overflow: clip` to conceal layout bugs. Support landscape devices and virtual keyboards in the palette with dynamic viewport sizing, bounded scroll area and safe-area padding.

## 12. Project visual concepts

All nine existing featured projects receive an individual concept. No diagram below is a claim that new product functionality already exists. Text alternatives, captions and recorded facts are mandatory.

| Project | Distinctive artefact | Optional interaction | Evidence / content needed |
| --- | --- | --- | --- |
| **FilmGram** | Assembly strip: brief → script → storyboard → composition/frames → narration → render. A selected stage shows its input/output as a labelled specimen | Click or keyboard-select a stage; a simple range control may scrub the same six states with named buttons as an alternative | Existing description/README provenance supports pipeline. Need real intermediate outputs; current GUI illustration is a concept, not verified application UI |
| **PickMe** | Oversized `PICK / ME.` title alongside a product-content specimen and an audit report. Connector tracks product → AI shopper → interpretation → missing information → feedback | Select one supplied ambiguous detail to expose its consequence; labelled illustrative example until a real anonymised output is available | Use React/FastAPI/OpenAI and confirmed Rezolve challenge award. No fabricated conversion lift, agent accuracy or overall LifeHack win |
| **L.A.R.P.** | Regulation-to-document dependency graph, with human-review checkpoint as a visibly separate stage | Select a node to highlight related documents and reveal a supplied explanation | Existing source supports dependencies, review, comparisons and AI diffs. Confirm actual node types before asserting contracts/teams; remove invented MAS/count labels |
| **Enchanted Notebook** | Ruled page, a handwriting input specimen, and a contrasting response drawn onto the page | “Show response” reveals a prewritten example; optional brief line draw; pointer ink trail excluded from first release | Existing canvas/Gemini description; real capture or clearly labelled illustration. No live Gemini requests on portfolio |
| **Move Together** | A 3×3 answer grid with up to three labelled participant positions; hand-raise join cue | Select a sample movement to light an answer cell; no camera access | Preserve bilingual, one-to-three players, browser-local pose processing. Source real language/UI labels before reproducing them |
| **Overcooked IRL** | Six station tickets connected to one shared order/scoring state; clear physical/digital boundary | Select a station to inspect order/timer/judging flow using synthetic example data | 80+ participants, six stations, voice orders, Supabase Realtime/Kokoro; don't expose participant data or invent latency |
| **The Greed Game** | A six-crew decision sheet and one branching choice, with credit ledger beside it | Step through a documented sample choice; no fake probability model | Existing chance/cooperation/facilitator context. Need actual rule thresholds before showing numeric simulation |
| **Singen** | A dated pipeline strip and two event stamps; a small relation points to FilmGram as later related work | Toggle between the two documented event contexts; optional demo link | Keep Generative AI category champion and SFF runner-up distinct. Merge known technologies and existing website/source links |
| **Terraformer / CloudSCAPE** | Existing cloud resources → Terraform representation → policy scanning; separate security-findings dashboard diagram | Toggle conceptual input/output views with explanatory text | Source supports reverse-IaC and compliance work. Use public conceptual diagrams only, no fabricated government screens or metrics |

Secondary case art can use the shared diagram primitives: Atelier's specialist-agent collaboration, TaskGoblin's update-to-task flow, AirMouse/Cursor Tag's phone-to-host relationship, and WebGPU Transcription's microphone-to-local-worker path. These remain lower priority and must use their own recorded facts. Sparse legacy projects use strong typography and honest description/link records instead of invented screenshots.

**Media acquisition order:** FilmGram specimen outputs → PickMe actual report → Notebook canvas capture → L.A.R.P. approved public diagram → event-game UI captures → remaining major figures. Keep creator/source/date/usage permission with each asset. This is a later content task; generated visual references and mascot variants are design assets only, not evidence of product functionality.

## 13. Accessibility

- Target WCAG 2.2 AA. Use at least 4.5:1 contrast for normal text, 3:1 for large text and meaningful non-text controls. Treat proposed palette values as candidates until measured in actual combinations.
- Every page gets one clear H1, sensible heading order, landmarks, descriptive document title, skip link and meaningful focus placement after navigation.
- Use native links for destinations, buttons for actions, labelled form controls, definition lists for metadata, and list/table semantics appropriate to archive layout. Avoid putting interactive controls inside a link.
- Primary controls and touch targets aim for at least 44 × 44px; dense controls still meet applicable target-size/spacing requirements.
- No hover-only explanation. Diagram selection is keyboard and touch accessible; static text provides the same causal information.
- Announce result counts, copy success/failure and meaningful loading/errors. Do not announce every decorative stroke or the entire project grid on a minor change.
- Palette: named dialog, combobox/listbox relationships, clear active descendant, visible option state, focus containment, Escape/backdrop dismissal, focus restoration. Keep typing shortcuts from hijacking editable controls unnecessarily.
- Reduced motion exposes final content with no mandatory reveal. Selection differs by text/shape as well as colour. Native cursor remains available.
- Images have purposeful alt text or empty alt when redundant; diagrams have a description/list; source code samples remain selectable. Videos require useful captions/transcript context when available; retain external access if an embed is inaccessible.
- Site navigation, project facts, source links and PDF access remain available when JS, third-party embeds or analytics fail. Printing case files preserves readable text and captions, with motion and ornamental controls removed.

## 14. Performance

These are implementation targets, not measured results of this audit.

| Target | Acceptance measurement |
| --- | --- |
| LCP ≤2.5s, CLS ≤0.1, INP ≤200ms | Field p75 where enough traffic exists; otherwise clearly labelled lab/proxy measurements |
| Mobile Lighthouse Performance ≥95 on principal routes | Median of three production-build runs with recorded version, throttling and route; isolate third-party media until activated |
| No invisible initial content | Home title, selected descriptions, archive records and links in server HTML |
| Zero autoplay media in initial load | No hero video, no background footage and no eagerly loaded Instagram players |
| No media-induced layout shifts | Intrinsic image dimensions/aspect ratios; reserved player/diagram space |
| Project images | Prefer ≤150KB thumbnails, ≤300KB principal responsive images where legibility permits; AVIF/WebP with appropriate sizes |
| App-owned interaction code | Provisional ≤60KB gzip per route excluding framework/fonts/optional analytics; measure separately and document trade-offs |
| Analytics overhead | Record separately; no user interaction blocked on SDK load or delivery; no new replay/autocapture payload |
| Fonts | Proposed display/body/note/mono families, minimal subsets/weights; omit unused variants, local serving through framework tooling, stable fallbacks |

Server-render static content; hydrate only the controls. Avoid a canvas/WebGL scene, a large graph library or a full animation bundle for a few nodes. The archive's 65 records do not require virtualisation; preserve find-in-page and fragment navigation. Lazy-load below-fold media and on-demand players, never the LCP heading/image. Do not add an AI API, realtime database or CMS service for features that are local content.

Before implementation, read the relevant guides in the installed `node_modules/next/dist/docs/` as required by `AGENTS.md`; this proposal does not assume older Next.js APIs for metadata, route params, fonts or client instrumentation.

## 15. Migration plan and content maintenance

### 15.1 Proposed data ownership

Keep the current repository-based workflow; consolidate it so a routine update doesn't require layout changes. Proposed files (not created in this design-only change):

| Data | Proposed owner | Editing task |
| --- | --- | --- |
| Identity, links, About copy, SEO | `app/data/website-content.json` | Edit public text/links |
| Canonical projects and optional story blocks | `app/data/projects.json` | Add/update one project; preserve `id`; use paragraph/list/figure blocks rather than JSX |
| Work history, education, community, awards | `app/data/profile.json` | Update dates/outcomes; awards reference project IDs |
| Current activity and last-edited date | `app/data/now.json` | One small edit updates home and Now |
| Selected order and artefact variants | Explicit ID lists / presentation fields | Change homepage selection without copying records |
| Resume file config | Existing `resume` config or dedicated manifest | Replace PDF intentionally, update document date; preserve URLs |
| Provenance and private editorial notes | `docs/content-sources.md` / server-only editorial manifest | Record source, conflicts and review state; never pass wholesale to client components |

Project schema should separate: stable ID, display name, short description, full existing description, year and year source, category, facets, lifecycle (nullable), event/award references, full stack, typed links, selected placement, artefact variant, optional story sections, media captions/alt and source references. Retain both short/long wording during migration until intentionally edited. A published record can have no public demo and no source repo.

Use lightweight build-time data validation for duplicate IDs, invalid internal references, required descriptions, invalid link schemes and missing media captions. Derived counts and filter options must never be manually edited. This validation is planned for implementation, not added or run as part of this document.

The editor workflow is: edit JSON → preview → inspect the affected record/page → deploy. Provide copyable examples in README for adding a project, promoting selected work, changing Now, replacing a screenshot, updating an award and replacing the PDF. No new paid CMS, login screen or database required. A future editor UI is a separate decision if file editing proves insufficient.

### 15.2 Migration sequence

1. Preserve a content baseline from current inputs, including all 65 project IDs, descriptions, stacks, links, extra links, four leadership roles, education detail and all awards. Appendix A is this review's project baseline.
2. Merge Singen and Overcooked once each at field level. Keep Singen's fuller featured technology list and archive website/award detail; retain Overcooked's participant/station facts and richer archive flow. Resolve category/status/award fields explicitly.
3. Consolidate experience/education/awards from both current sources. Keep unknown dates/years unknown. Preserve user-confirmed PickMe wording from source notes. Request owner corrections only for unresolved factual conflicts; don't block layout design on missing anecdotes.
4. Introduce the shared token/component layer and migrate every route before removing old CSS. Remove unused global rules only after import/selector searches and visual inspection.
5. Build canonical project routes and route-safe navigation; then replace the home project grid with the selected exhibits. Existing links continue to resolve throughout.
6. Restore palette and process, then add restrained interactions and media with their static fallbacks.
7. Update metadata, OG, manifest, sitemap, README and the stale browser tests to the new contract. Keep booth indexing behaviour and original PDF untouched.
8. Compare content counts and link sets against the baseline, inspect every route at target sizes, then review a concrete preview before production publishing.

### 15.3 Anchor compatibility

| Current / historical link | Planned handling |
| --- | --- |
| `/#work` | Keep selected-work target |
| `/#projects`, `/#workshop` | Small compatibility anchors at selected-work start |
| `/#story`, `/#about` | Same homepage About excerpt; clear link to full `/about` |
| `/#experience`, `/#community`, `/#contact`, `/#now`, `/#hackathons`, `/#build-loop` | Preserve/create the matching home section |
| `/#filmgram`, `/#notebook`, `/#pickme`, etc. for nine featured projects | Give corresponding exhibit its stable ID; direct case link inside |
| `/projects#<any existing ID>` | Keep row ID; reveal expanded record and resolve conflicting filters |
| `/booth#in-action`, `/booth#experiences` | Preserve field-report section targets |
| `/resume/document`, `/resume/download` | No route change |

URL fragments never reach server redirects, so compatibility must be implemented with real DOM targets or a small client fragment handler; do not promise an HTTP redirect for a hash.

### 15.4 Editorial gates and limits

Known review items: AI Singapore title and current status now owner-confirmed; verify planned end date before publishing it; venture ownership/status and HouseCut display naming; full attribution/collaborators for case studies; official ARcademy event naming; supporting source for Atelier's additional award wording; real project imagery; owner-authored failure/reflection sections; continued availability of legacy demos. These affect factual depth, not preservation of existing records. Historical links stay documented if unavailable, with an honest availability label and other working destinations. An inaccessible deployment is not grounds to erase the project.

## 16. Implementation phases

| Phase | Deliverable | Exit condition |
| --- | --- | --- |
| **0 — this proposal** | `DESIGN.md`, complete audit and content decisions | Owner reviews direction before any redesign code changes |
| **1 — content foundation** | Canonical records, source references, stable IDs, anchor map, documented editing workflow | All baseline facts/links accounted for; duplicate input IDs cannot silently override fields |
| **2 — static whole-site composition** | Shared system; home, archive, About, Now, case template, resume, booth and 404 | Every route readable without animation; mobile and desktop compositions reviewed |
| **3 — project evidence** | Nine distinct artefacts; fuller selected cases from approved sources; all remaining concise records | Captures/diagrams labelled; no fabricated functionality, metrics or stories |
| **4 — discovery and interaction** | Restored palette, URL filters, row expansion, diagram selection, process path and on-demand media | Keyboard/touch/reduced-motion equivalents work; no hidden essential content |
| **5 — quality and analytics** | Updated browser checks, accessibility/performance audit, SEO/social/manifest consistency, optional proxy configuration | Acceptance criteria below met with recorded evidence and documented exceptions |
| **6 — release** | Reviewable deployment preview and production readiness summary | Explicit publishing instruction, correct website DNS and separate analytics hostname, rollback point available |

No phase requires autoplay video, a new backend, or a wholesale framework migration. Static approved mascot/collage assets are sufficient. Preserve Next.js/React and the existing hosting arrangement.

## 17. Acceptance criteria

### Identity and design

- [ ] First viewport communicates Hong Yu's identity through brush-lettered name, proposition, red mascot and clear actions; no phone mockup or NUS/AI Singapore hero branding.
- [ ] Warm paper/ink/red tokens govern every page; the original red mascot is the hero signature. Decorative layers never obstruct reading or controls.
- [ ] Homepage has four selected clippings and a prominent entrepreneurial section; all nine major projects remain available in the curated archive and case routes.
- [ ] Removing the name still leaves recognisable engineering thinking: real inputs, transformations, constraints and results.
- [ ] No generic SaaS card grid, cinematic hero, copied reference interaction, decorative dashboard or global cursor gimmick. Paper effects are purposeful and restrained outside hero.
- [ ] The archive is compact and scannable; first records appear in the initial typical phone viewport below usable filters.

### Content and navigation

- [ ] All 65 baseline IDs occur exactly once in canonical data; Singen and Overcooked never duplicate in a rendered list.
- [ ] Every baseline description, known stack, source/demo/extra URL and project fact is preserved or has an explicit editorial replacement recorded.
- [ ] All three professional roles, two education records, four community roles, full skill lists and achievements in §3.6 remain accessible.
- [ ] All six booth experiences, both reel links, original PDF bytes and both PDF disposition contracts survive.
- [ ] New case pages use known facts; missing stories/metrics are omitted, not guessed. Short archive cases do not pretend to be full case studies.
- [ ] All route/fragment contracts in §15.3 work from direct navigation, including filtered archive deep links.
- [ ] Palette exposes every original command, all project names and mobile Search; no dead anchors.
- [ ] All pages share navigation, colour/type rules, contact access and coherent footer treatment.
- [ ] `/booth` remains noindex/nofollow and outside the sitemap; indexable routes have correct canonical/OG metadata.
- [ ] Page, manifest, icons and social preview identify the same site; no stale empty manifest name is served.

### Usability, accessibility and performance

- [ ] Review widths 320, 390, 768, 1024 and 1440px plus landscape, 200% text/zoom and 400% reflow; no hidden horizontal overflow.
- [ ] Search, filters, row expansion, palette, diagrams, menus and media controls work by keyboard and touch with visible focus.
- [ ] Text/controls meet stated contrast and target-size requirements; project media is labelled and has equivalent text.
- [ ] Reduced motion renders completed artefacts without pinning/reveals; JS-disabled visitors can read content and follow links.
- [ ] Empty, missing-media, clipboard-failure, invalid-slug and third-party-blocked states offer useful recovery.
- [ ] No browser errors, hydration errors or duplicate-key warnings in inspected flows.
- [ ] Performance meets §14's production measurements, or a specific exception is recorded and reviewed; no invented Lighthouse score.
- [ ] Analytics remains optional and respects opt-out; blocked ingestion never interrupts navigation. Raw search text and private data are not collected.

### Maintainability and release

- [ ] A content editor can add a project, change Now and update an award without modifying component code.
- [ ] Counts, selected membership, award-to-project links and filters derive from canonical data.
- [ ] Existing stale test expectations are migrated during implementation and results documented; screenshots alone are not reported as passing tests.
- [ ] All removed components/assets have an explicit replacement or documented reason; no deletion of source media or resume as incidental cleanup.
- [ ] A full preview is reviewed before production release; website DNS and analytics DNS serve their intended destinations.

---

## Appendix A — complete project preservation ledger

This snapshot records the **65 currently rendered canonical archive records**. All receive **KEEP content / REDESIGN presentation** and retain `/projects#<id>`, plus a proposed `/projects/<id>` case record. Existing source status text is preserved here verbatim for migration; it must not automatically become lifecycle status. Years are current archive values and may originate from repository creation dates; they are not independently verified launch years.

The nine existing featured entries also have longer descriptions in `website-content.json`; those are preserved separately below where different. For Singen and Overcooked, retain both sources' useful fields through deliberate merging. Empty stacks and absent links mean no fact is recorded, not that no technology or deployment exists. Archive-only records get concise case pages until substantive owner-approved stories are available.


### FilmGram — `filmgram`

- **Year / category:** 2026 / AI & automation.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** An AI video editor for people who would rather build than edit.
- **Additional featured description to retain:** A code-first AI video pipeline: turn a brief into a script, storyboard, editable composition, narration and final render.
- **Current source status/highlight:** On the workbench now
- **Recorded stack:** TypeScript / HyperFrames / FFmpeg.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/FilmGram)

### Enchanted Notebook — `notebook`

- **Year / category:** 2026 / AI & automation.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** Write a question. The notebook answers back.
- **Additional featured description to retain:** A full-screen canvas where handwriting and doodles get an AI reply, traced back onto the page like ink.
- **Current source status/highlight:** An experiment in a more human AI interface
- **Recorded stack:** Next.js / Gemini / Canvas.
- **Existing links:** [Project](https://enchanted-notebook.vercel.app); [Source](https://github.com/UltraRaptorYT/EnchantedNotebook)

### PickMe — `pickme`

- **Year / category:** 2026 / AI & automation.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** Stress-test your product content before AI shoppers do.
- **Additional featured description to retain:** A shopping-agent stress test that spots missing or ambiguous product details before AI shoppers do.
- **Current source status/highlight:** LifeHack 2026 · track winner
- **Recorded stack:** React / FastAPI / OpenAI API.
- **Existing links:** [Project](https://pickme-lifehack.vercel.app/)

### Move Together — `mrd-2026`

- **Year / category:** 2026 / Games & events.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** A bilingual, camera-controlled quiz where people answer with their movement.
- **Additional featured description to retain:** A shared browser quiz for one to three players. Raise a hand to join, then move within a 3x3 grid to answer. Pose processing runs locally in the browser.
- **Current source status/highlight:** MRD 2026 - Move Together
- **Recorded stack:** Next.js / TypeScript / Pose detection.
- **Existing links:** [Project](https://mrd2026.vercel.app); [Source](https://github.com/UltraRaptorYT/MRD-2026)

### The Greed Game — `greed-game`

- **Year / category:** 2026 / Games & events.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** A classroom game about chance, choices and cooperation.
- **Additional featured description to retain:** Six crews travel a shared galaxy, manage credits and make choices in a facilitator-led classroom game. Aim for wealth while staying below the limit and avoiding bankruptcy.
- **Current source status/highlight:** Zest Programme - classroom game
- **Recorded stack:** Next.js / TypeScript.
- **Existing links:** [Project](https://zest-greed-game.vercel.app/); [Source](https://github.com/UltraRaptorYT/GreedGame)

### L.A.R.P. — `larp`

- **Year / category:** 2026 / Tools.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** A platform for understanding how regulatory amendments ripple through an organisation.
- **Additional featured description to retain:** Trace a regulatory amendment through its documents, find what changes, and give people a clear place to review the impact.
- **Current source status/highlight:** SMU LegalTech 2026 · judge-endorsed 2nd place
- **Recorded stack:** Next.js / Cloudflare R2 / LLMs.
- **Existing links:** No public URL recorded; retain contextual email enquiry.

### Overcooked IRL — `overcooked`

- **Year / category:** 2026 / Games & events.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** A real-time platform for 80+ youth participants across six physical game stations. Voice-only orders, timers, judging and live scoring for ZO Camp June 2026.
- **Additional featured description to retain:** A shared live platform for six physical game stations, built for a youth camp and used by 80+ participants.
- **Current source status/highlight:** Used at a live event
- **Recorded stack:** Next.js / TypeScript / Supabase Realtime / Kokoro.
- **Additional featured stack to reconcile:** Next.js / Supabase / Kokoro.js.
- **Existing links:** [Project](https://zo-overcooked.vercel.app/); [Source](https://github.com/UltraRaptorYT/Overcooked)

### Atelier — `atelier`

- **Year / category:** 2026 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An AI architecture studio where a principal, architect, interior designer and critic collaborate on versioned designs you can explore in 3D.
- **Current source status/highlight:** GPT-6 Astra Hackathon
- **Recorded stack:** TypeScript / Three.js / OpenAI / E2B / Blender.
- **Existing links:** [Project](https://atelier-architecture-studio.z3e0.chatgpt.site/); [Source](https://github.com/UltraRaptorYT/Atelier)

### TaskGoblin — `taskgoblin`

- **Year / category:** 2026 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Telegram-native AI project manager that turns group updates into project events, task suggestions, reminders and reports.
- **Current source status/highlight:** Acacia Launchpad Challenge
- **Recorded stack:** Next.js / Supabase / OpenAI / Telegram.
- **Existing links:** [Project](https://taskgoblin.vercel.app); [Source](https://github.com/UltraRaptorYT/TaskGoblin); [Telegram bot](https://t.me/taskgoblin_launch_bot)

### AirMouse — `airmouse`

- **Year / category:** 2026 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A multiplayer drag-and-drop quiz. Tilt your phone to control a cursor on a shared host screen.
- **Current source status/highlight:** Public build
- **Recorded stack:** Next.js / WebSockets / Cloudflare Durable Objects.
- **Existing links:** [Project](https://bwm-air-mouse.vercel.app); [Source](https://github.com/UltraRaptorYT/AirMouse)

### Cursor Tag — `cursortag`

- **Year / category:** 2026 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A browser party game where phones become motion controllers. Chase the other cursors, collect power-ups and try not to get tagged.
- **Current source status/highlight:** Public build
- **Recorded stack:** Next.js / WebSockets / Cloudflare Durable Objects.
- **Existing links:** [Project](https://cursortag.vercel.app); [Source](https://github.com/UltraRaptorYT/CursorTag)

### Path of Xuanzang — `path-of-xuanzang`

- **Year / category:** 2026 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A camera-controlled event experience. The room moves left or right to choose its answers while pose processing stays in the browser.
- **Current source status/highlight:** Event experience
- **Recorded stack:** Next.js / Browser pose detection.
- **Existing links:** [Project](https://path-of-xuanzang.vercel.app); [Source](https://github.com/UltraRaptorYT/Path-of-Xuanzang)

### Live WebGPU Transcription — `webgpu-transcription`

- **Year / category:** 2026 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A local speech-to-text proof of concept using Whisper in a browser worker. Microphone audio stays on the device; the repository is named Parakeet-WebGPU.
- **Current source status/highlight:** Proof of concept
- **Recorded stack:** Next.js / Transformers.js / Whisper / WebGPU.
- **Existing links:** [Project](https://parakeet-web-gpu.vercel.app); [Source](https://github.com/UltraRaptorYT/Parakeet-WebGPU)

### Agent Launchpad — `agent-launchpad`

- **Year / category:** 2026 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Self-healing middleware for agent runs: detect a failure, repair it and continue.
- **Current source status/highlight:** Experiment
- **Recorded stack:** Fastify / React / LLM agents / Observability.
- **Existing links:** No public URL recorded; retain contextual email enquiry.

### ZestQuest 2026 — `zestquest-2026`

- **Year / category:** 2026 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An event scoring dashboard for group names, score updates, selfies and remarks.
- **Current source status/highlight:** Event game site
- **Recorded stack:** Next.js / TypeScript.
- **Existing links:** [Project](https://zestquest-2026.vercel.app); [Source](https://github.com/UltraRaptorYT/ZestQuest2026)

### Shape Up! — `shape-up`

- **Year / category:** 2026 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Most Entertaining Hack at NUS Hack&Roll 2026.
- **Current source status/highlight:** Most Entertaining Hack
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://shape-up-beta.vercel.app/)

### SYAI MerMurs — `mermurs`

- **Year / category:** 2025 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Singapore Youth AI project for the AIMM July 2025 SG60 edition.
- **Current source status/highlight:** Event project
- **Recorded stack:** TypeScript.
- **Existing links:** [Project](https://mermurs.vercel.app/); [Source](https://github.com/UltraRaptorYT/MerMurs)

### SYAI AI Photobooth — `ai-photobooth`

- **Year / category:** 2025 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An AI photobooth project for ATx Summit 2025.
- **Current source status/highlight:** Event project
- **Recorded stack:** Next.js / TypeScript.
- **Existing links:** [Project](https://syai-ai-photobooth.vercel.app/); [Source](https://github.com/UltraRaptorYT/AI-Photobooth)

### Whack The Poisons! — `whack-the-poisons`

- **Year / category:** 2025 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A game for Vesak Day 2025.
- **Current source status/highlight:** Event game
- **Recorded stack:** TypeScript.
- **Existing links:** [Project](https://bwm-vesak2025.vercel.app/); [Source](https://github.com/UltraRaptorYT/BWMVesak2025)

### Art-ificial Failure — `artificial-failure`

- **Year / category:** 2025 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Best Pre-University Hack at NUS Hack&Roll 2025.
- **Current source status/highlight:** Best Pre-University Hack
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://art-ificial-failure.vercel.app/)

### Terraformer / CloudSCAPE — `cloudscape`

- **Year / category:** 2024 / Tools.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** Cloud compliance tooling built during my GovTech software engineering stint.
- **Additional featured description to retain:** Cloud compliance dashboards and reverse-IaC tooling built with GovTech's Cybersecurity Group.
- **Current source status/highlight:** GovTech · CloudSCAPE
- **Recorded stack:** React / Elasticsearch / Kibana / Terraform / AWS / Azure.
- **Existing links:** No public URL recorded; retain contextual email enquiry.

### ReRemote — `reremote`

- **Year / category:** 2024 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** The Arduino side of ReRemote, first runner-up at NUS ReWired 2024.
- **Current source status/highlight:** 1st runner-up · NUS ReWired 2024
- **Recorded stack:** Arduino / C++.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/ReRemote); [Watch demo](https://youtu.be/tRnZwsKi9yM)

### BW Monastery Puzzle Hunt Bot — `puzzle-hunt-bot`

- **Year / category:** 2024 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Telegram puzzle-hunt bot for Mid-Autumn Festival 2024.
- **Current source status/highlight:** Event project
- **Recorded stack:** Telegram.
- **Existing links:** [Project](https://t.me/bwmonastery_bot)

### AiVY — `aivy`

- **Year / category:** 2024 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A build for NUS LifeHack 2024.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** TypeScript.
- **Existing links:** [Project](https://aivy.vercel.app/); [Source](https://github.com/UltraRaptorYT/AiVY)

### VR Buddha — `vr-buddha`

- **Year / category:** 2024 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A VR experience for Vesak Day 2024.
- **Current source status/highlight:** Event experience
- **Recorded stack:** TypeScript.
- **Existing links:** [Project](https://vr-buddha.vercel.app/); [Source](https://github.com/UltraRaptorYT/VR-Buddha)

### GovGuide — `govguide`

- **Year / category:** 2024 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for HackOMania 2024.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://gov-guide.vercel.app/)

### A Brilliant Cobra Duel — `cobra-duel`

- **Year / category:** 2024 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Best Pre-University Hack at NUS Hack&Roll 2024.
- **Current source status/highlight:** Best Pre-University Hack
- **Recorded stack:** Next.js / TypeScript.
- **Existing links:** [Project](https://a-brilliant-cobra-duel.vercel.app/); [Source](https://github.com/UltraRaptorYT/A-Brilliant-Cobra-Duel_NUS-Hack-Roll-2024)

### Singen — `singen`

- **Year / category:** 2023 / AI & automation.
- **Placement:** REDESIGN existing selected exhibit + retain archive record.
- **Current archive description:** Everyone built a chatbot. We built an AI video pipeline. Generative AI champion at PolyFinTech API 100 and first runner-up at Singapore FinTech Festival in 2023.
- **Additional featured description to retain:** An AI video pipeline built at a hackathon. Everyone built a chatbot. We built something you could watch.
- **Current source status/highlight:** The project that started it
- **Recorded stack:** AI video.
- **Additional featured stack to reconcile:** LLM / ElevenLabs / FFmpeg.
- **Existing links:** [Project](https://ultraraptoryt.github.io/Singen/); [Source](https://github.com/UltraRaptorYT/Singen)

### AI Platformer — `ai-platformer`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early platformer experiment built with TypeScript and Webpack.
- **Current source status/highlight:** Experiment
- **Recorded stack:** TypeScript / Webpack.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/AI-Platformer)

### unspoken. — `unspoken`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A parent-child OMAK activity.
- **Current source status/highlight:** Event activity
- **Recorded stack:** TypeScript.
- **Existing links:** [Project](https://unspoken-bwm.vercel.app/); [Source](https://github.com/UltraRaptorYT/unspoken)

### HexaSum — `hexasum`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A browser-based game experiment.
- **Current source status/highlight:** Experiment
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/HexaSum/); [Source](https://github.com/UltraRaptorYT/HexaSum)

### ARcademy — `arcademy`

- **Year / category:** 2023 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An education hackathon project, listed as champion under EduLearn / Innovate2Educate.
- **Current source status/highlight:** Hackathon champion
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://ultraraptoryt.github.io/ARcademy/); [Source](https://github.com/UltraRaptorYT/ARcademy)

### JournaLink — `journalink`

- **Year / category:** 2023 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for MindfulHacks 2023.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Source](https://github.com/Thaddeusleewj/MindfulHacks_23/tree/main)

### SilverLink — `silverlink`

- **Year / category:** 2023 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Champion at IdeateCOMM 2023.
- **Current source status/highlight:** Hackathon champion
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://ultraraptoryt.github.io/IdeateCOMM2023/login.html); [Source](https://github.com/UltraRaptorYT/IdeateCOMM2023)

### SustainaBite — `sustainabite`

- **Year / category:** 2023 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for SUTD What The Hack 2023.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://sustainabite.onrender.com)

### Summy — `summy`

- **Year / category:** 2023 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for CloudHacks 2023.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Source](https://github.com/lightningsnorlax/CloudHacks-Summy)

### EduPlay — `eduplay`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for NUS LifeHack 2023.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Python.
- **Existing links:** [Project](https://devpost.com/software/cotton-pickers-eduplay); [Source](https://github.com/UltraRaptorYT/EduPlay)

### Who's That Pokémon? — `whos-that-pokemon`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A small Pokémon guessing-game project.
- **Current source status/highlight:** Browser game
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/Who-s-That-Pokemon/); [Source](https://github.com/UltraRaptorYT/Who-s-That-Pokemon)

### Night Walk App — `night-walk`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An app for The Singularity Freshman Orientation Camp 2022/23.
- **Current source status/highlight:** Event app
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://focnightwalk.onrender.com/); [Source](https://github.com/UltraRaptorYT/SOCC-Night-Walk)

### Are You Smarter Than AI? — `are-you-smarter-than-ai`

- **Year / category:** 2023 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early browser experiment built around that question.
- **Current source status/highlight:** Experiment
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://areyousmarterthanai.onrender.com/); [Source](https://github.com/UltraRaptorYT/Are-You-Smarter-Than-AI)

### Immune — `immune`

- **Year / category:** 2023 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early web project from the collection.
- **Current source status/highlight:** Public build
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://immune.onrender.com/); [Source](https://github.com/UltraRaptorYT/Immune)

### Machine Failure Classification — `machine-failure`

- **Year / category:** 2022 / Data & ML.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early supervised-learning project for detecting machine failure.
- **Current source status/highlight:** Learning project
- **Recorded stack:** Supervised learning / Classification.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/Machine-Failure-Classification)

### Credit Card Fraud Detection — `credit-card-fraud`

- **Year / category:** 2022 / Data & ML.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early notebook project exploring credit-card fraud detection.
- **Current source status/highlight:** Learning project
- **Recorded stack:** Jupyter Notebook.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/Credit-Card-Fraud-Detection)

### Air Pollution Forecasting — `air-pollution`

- **Year / category:** 2022 / Data & ML.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A notebook project exploring air-pollution forecasting.
- **Current source status/highlight:** Learning project
- **Recorded stack:** Jupyter Notebook.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/Air-Pollution-Forecasting)

### Tether — `tether`

- **Year / category:** 2022 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early Appetizer Hackathon project.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/Tether/); [Source](https://github.com/UltraRaptorYT/Tether)

### Express Call — `express-call`

- **Year / category:** 2022 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Tech4Good project featured on Channel 8.
- **Current source status/highlight:** Tech4Good project
- **Recorded stack:** Python.
- **Existing links:** [Project](https://express-call.onrender.com/); [Source](https://github.com/UltraRaptorYT/SUTDWTH22)

### SOCC Augmented Reality Game — `socc-ar`

- **Year / category:** 2022 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An augmented-reality game adventure for the School of Computing Club.
- **Current source status/highlight:** Event game
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://socc-arg.web.app/); [Source](https://github.com/UltraRaptorYT/ARG)

### Picture Hunt — `picture-hunt`

- **Year / category:** 2022 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** An early picture-hunt web project.
- **Current source status/highlight:** Browser game
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://picturehunt.onrender.com/); [Source](https://github.com/UltraRaptorYT/picture-hunt)

### DBSCAN Visualiser — `dbscan`

- **Year / category:** 2022 / Data & ML.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A browser visualisation of DBSCAN clustering.
- **Current source status/highlight:** Learning tool
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/DBSCAN-Clustering/); [Source](https://github.com/UltraRaptorYT/DBSCAN-Clustering)

### Shiok! — `shiok`

- **Year / category:** 2022 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** Gold winner at the Batey Hackathon.
- **Current source status/highlight:** Gold winner
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://shiok.web.app)

### MediPill — `medipill`

- **Year / category:** 2022 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A medication app with a companion administration console.
- **Current source status/highlight:** App + admin console
- **Recorded stack:** HTML.
- **Existing links:** [Project](https://bit.ly/NorthCaresSIP); [Source](https://github.com/UltraRaptorYT/SIP-Medication); [Admin console](https://ultraraptoryt.github.io/SIP-Medication/)

### A Unicorn's Adventure — `unicorn-adventure`

- **Year / category:** 2022 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for NUS LifeHack 2022, with an app and video walkthrough.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://lifehack-nus-2022.vercel.app/); [Watch demo](https://youtu.be/1NT2MHYKP7Q)

### Flip the Card Game — `flip-the-card`

- **Year / category:** 2022 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A game for the Circus Extravaganza Freshman Orientation Camp 2021/22.
- **Current source status/highlight:** Event game
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/Flip-The-Card-FOC-Game/); [Source](https://github.com/UltraRaptorYT/Flip-The-Card-FOC-Game)

### Job Eduperience — `job-eduperience`

- **Year / category:** 2022 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for the NUS Digital Futurist Challenge.
- **Current source status/highlight:** Challenge project
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://ultraraptoryt.github.io/NUS-DFC/); [Source](https://github.com/UltraRaptorYT/NUS-DFC)

### Give Me a Brieck — `give-me-a-brieck`

- **Year / category:** 2021 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** First place at DSAC Makerspace.
- **Current source status/highlight:** 1st place
- **Recorded stack:** Python.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/Give-me-a-brieck)

### Grammar Garden — `grammar-garden`

- **Year / category:** 2021 / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for the AISG Student Hackathon 2021.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Python.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/Grammar-Garden)

### StoryAge — `storyage`

- **Year / category:** 2021 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A finalist at FIT Hackathon 2021.
- **Current source status/highlight:** Hackathon finalist
- **Recorded stack:** HTML.
- **Existing links:** [Source](https://github.com/UltraRaptorYT/FITHackathon)

### SoEnviroFri — `soenvirofri`

- **Year / category:** 2021 / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for SUTD What The Hack 2021.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://devpost.com/software/sofri); [Source](https://github.com/UltraRaptorYT/SoEnviroFri)

### Cosmic Chaos — `cosmic-chaos`

- **Year / category:** 2021 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A game for Brackeys Game Jam 2021.
- **Current source status/highlight:** Game jam build
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://itch.io/jam/brackeys-6/rate/1177618)

### Sofri: Jurassic Rush — `jurassic-rush`

- **Year / category:** 2021 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A dungeon-and-boss game where answering questions helps defeat the bosses. Built for NUS LifeHack 2021.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** JavaScript.
- **Existing links:** [Project](https://devpost.com/software/sofri-025); [Source](https://github.com/UltraRaptorYT/Sofri-025-JurassicRush)

### Freezing Frost — `freezing-frost`

- **Year / category:** 2020 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Core game for Global Game Jam Holiday Jam 2020.
- **Current source status/highlight:** Game jam build
- **Recorded stack:** Core.
- **Existing links:** [Project](https://www.coregames.com/games/127932/frosty-snowball)

### Blazing Inferno — `blazing-inferno`

- **Year / category:** 2020 / Games & events.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Core game for Students Game Jam 2020.
- **Current source status/highlight:** Game jam build
- **Recorded stack:** Core.
- **Existing links:** [Project](https://www.coregames.com/games/777c6c/blazing-inferno)

### DR Go — `dr-go`

- **Year / category:** Undated / Tools.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A project for NTU iNTUition v9.0.
- **Current source status/highlight:** Hackathon build
- **Recorded stack:** Not recorded.
- **Existing links:** [Project](https://drgo.onrender.com/)

### RoboTech Chatbot — `robotech`

- **Year / category:** Undated / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Smojo chatbot for DeepTech Mover.
- **Current source status/highlight:** Chatbot project
- **Recorded stack:** Smojo.
- **Existing links:** [Project](https://app.smojo.org/ultraraptor/bot)

### RUBI Chatbot — `rubi`

- **Year / category:** Undated / AI & automation.
- **Placement:** KEEP in full archive + concise case record; no invented long-form story.
- **Current archive description:** A Smojo chatbot, first runner-up at DeepTech Mover.
- **Current source status/highlight:** 1st runner-up
- **Recorded stack:** Smojo.
- **Existing links:** [Project](https://app.smojo.org/eldensim/RUBI)

## Appendix B — shared link and toolbox inventory

These are the current recorded destinations and strings, preserved independently of their future display placement. Project-specific destinations are in Appendix A.

### Identity and social destinations

- website: [website](https://sohhongyu.dev).
- github: [github](https://github.com/UltraRaptorYT).
- linkedin: [linkedin](https://www.linkedin.com/in/soh-hong-yu-ultraraptor).
- instagram: [instagram](https://www.instagram.com/therealultraraptor).
- tiktok: [tiktok](https://www.tiktok.com/@sohhongyu).
- youtube: [youtube](https://www.youtube.com/@sohhongyu).
- email: [sohhongyu@gmail.com](mailto:sohhongyu@gmail.com).
- Beacons: [UltraRaptor](https://beacons.ai/UltraRaptor).

### Existing Beyond the code destinations

- [Singapore Youth AI](https://sgyouthai.org/).
- [EAE Tips & Tricks](https://www.youtube.com/watch?v=fVuu6RoTlRE&t=4s).
- [YouTube](https://www.youtube.com/channel/UCM4zdqvxMmRbaBNMs-kcAdA).
- [Instagram](https://instagram.com/therealultraraptor).
- [TikTok](https://tiktok.com/@sohhongyu).
- [Tellonym](https://tellonym.me/UltraRaptor).

### Existing event footage

- [Instagram reel DJk4E4DT5CR](https://www.instagram.com/reel/DJk4E4DT5CR/); existing embed path: `https://www.instagram.com/reel/DJk4E4DT5CR/embed/`.
- [Instagram reel DKOyaWfpNL3](https://www.instagram.com/reel/DKOyaWfpNL3/); existing embed path: `https://www.instagram.com/reel/DKOyaWfpNL3/embed/`.

### Skills and interests

- **Strong (20):** Python; JavaScript; TypeScript; React; Next.js; Node.js; Supabase; PostgreSQL; MongoDB; Elasticsearch; Kibana; AWS; Azure; Terraform; Playwright; FFmpeg; Arduino; ESP32; LLM APIs; AI agent workflows.
- **Interests (6):** AI systems engineering; Developer tools; Automation; Agentic workflows; Human-centred software; Entrepreneurship.

## Appendix C — review summary

The current visual decision is The Paper Workshop: warm paper, black brush lettering, red mascot, tactile collage, handwritten annotations, four selected project clippings and prominent entrepreneurial work. Preserve canonical data, all 65 baseline records, route contracts and factual evidence. The November source audit remains historical; no source code, DNS, SDK, deployment or browser tests were changed or run in this document revision. Generated project thumbnails are illustrative. Verify venture ownership, naming and real screenshots before publication.
