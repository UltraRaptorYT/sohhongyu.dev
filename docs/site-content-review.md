# Website content review

**Purpose:** one readable inventory of the information and experiences currently presented on the portfolio, for editorial review before simplifying the site.

**How to review:** mark each item **KEEP**, **CUT**, or **REWRITE**. Add the replacement wording beside it. The archive is included so removing it from the homepage does not accidentally mean deleting the record.

## Second-pass editorial review

The issue is less that there is too much personal information than that the same themes are introduced repeatedly and the homepage gives many different things equal weight. The clearer positioning is: **software engineer, entrepreneurial builder, and community leader**. The site should show that you can engineer useful systems, bring people together, and take an idea toward a working product. Keep playful experiments as personality and proof of range, rather than letting them crowd out the professional story.

The intended audience is both hiring teams and people interested in building products or businesses with you. Use four strengths as content filters—**engineer, entrepreneur, community builder, creative technologist**—without turning them into four more homepage sections. A possible headline is *“AI & Software Engineer · Entrepreneur · Community Builder.”* A possible homepage lead is *“I build useful things. And sometimes ridiculous ones.”* Follow it with one short sentence about practical software, product ideas, and interactive experiences.

### Keep prominent

- Name and a single plain-language description of what you build.
- Three or four projects that show range and have a concrete result or a demo/source link.
- A compact experience summary, led by GovTech and your current AI Singapore role.
- One strong community fact, if community work is part of the story you want to tell.
- Email, LinkedIn, GitHub, and resume.

### Move lower or cut from the main story

- The four “Build products / Organise communities / Explore ideas / Have fun” pillars and the four-step “usual sequence” repeat the introduction without adding evidence.
- The homepage “On the bench” block, `/now`, and internship banner repeat study, role, and availability. Keep one current-status note, and update it so the AI Singapore role no longer says “Starting October 2026.”
- The homepage awards, project-level award labels, and full About awards ledger repeat results. Show a few results once, attached to their projects; keep the full ledger on About only if it matters to visitors.
- The 20-item skills list and six broad interests are low-priority beside shipped work. Keep a short, role-relevant subset on About or let the resume carry it.
- Instagram, TikTok, YouTube, and Beacons can sit in the footer; they do not need equal prominence with professional contact links.
- The interactive portrait, camera demo, embedded event footage, chat, random project picker, and extra game links compete for attention. Keep one or two that best demonstrate the work; let project pages carry the others.
- Keep the full project archive available, but do not ask the homepage to summarize its 60+ entries.

### A calmer information order

1. Short intro, the current NUS and AI Singapore context, and contact/resume links.
2. Four selected projects that demonstrate different strengths.
3. Brief experience with outcomes, not just job duties.
4. A compact community-building section.
5. A Ventures section only when there are confirmed, publishable ventures to show.
6. Optional current-status note and one interactive demo.

### Draft homepage copy for review

**Headline:** AI & Software Engineer · Entrepreneur · Community Builder

**Lead:** I build useful things. And sometimes ridiculous ones.

**Supporting line:** I build software, explore product ideas, and make interactive experiences that solve practical problems and bring people together.

**Current note:** Studying Computer Science at NUS and working in Programmes and Partnerships at AI Singapore.

**Primary links:** Selected work · Ventures (only if confirmed examples are ready) · About · Resume · Contact.

Treat this as draft copy, not approved final wording. Keep current-status claims synchronized with the resume and source data.

### Candidate project mix

The additional review proposed six projects to show range. Keep four primary examples on the homepage, with the other two on a selected-work page:

- **Overcooked IRL:** real-world use and operational delivery (80+ participants, six stations).
- **CloudSCAPE / Terraformer:** professional engineering and cloud security work at GovTech.
- **PickMe:** AI applied to a product problem, with a competition result.
- **HouseCut / FilmGram:** AI and creative tooling, once the public name is settled.
- **L.A.R.P.:** complex-domain application; there is no public project link in the current record.
- **Singen:** earlier generative-AI work and competition history.

**Alternative:** use Move Together in place of Singen if you want the portfolio to show more interactive, camera-based work.

### Ventures and commercial work

Entrepreneurship should be visible because it is part of the intended positioning and NUS study profile. A separate Ventures page could distinguish commercial/product work from hackathon and learning projects. Keep it unpublished or concise until each entry has confirmed ownership, your contribution, status, customer evidence, and any claims about adoption or revenue. Do not present Spero Automation, Labriri Rituals, Cue, HouseCut, or TaskGoblin as established businesses unless those facts are confirmed.

For any confirmed venture, gather: problem, customer, solution, your contribution, progress/status, and business model or evidence of value. “Business model” need not imply revenue.

### Additional details surfaced for possible inclusion

These were not in the public-facing content inventory or were less specific there. Add only after confirming wording, dates, and public relevance:

- Woodlands Ring Secondary School.
- Singapore Polytechnic AI Student Chapter operations.
- Coding trainer and primary-school mathematics tutor roles.
- Reported mentorship of 300+ students at BW Monastery.
- Singapore Youth AI Vice President dates (Sep 2024-Jan 2026), alongside the current Advisor role.
- Seven As and the IMDA Singapore Digital Scholarship during polytechnic. The scholarship is in a source file but is not currently presented on the About page.
- Possible projects: CodeBound Hack, EcoQuest, and the Singapore Youth AI website.
- Possible additional results: PolyFinTech100 Grand Finals First Runner-up and AI Singapore Student Hackathon consolation prize. Check whether the first is separate from the Singapore FinTech Festival result already recorded for Singen.

Keep Spero Automation, Labriri Rituals, Cue, Yonsei, National Service details, and other business or personal-history claims out until ownership, role, dates, and public-facing status are confirmed. The attached profile explicitly warns that account context mixes people.

### Newly clarified profile decisions

The latest supplied profile review states these as confirmed direction; use them to replace the earlier provisional assumptions:

1. **AI Singapore title:** Programmes and Partnerships Associate. Update the website's “Programme and Partnerships Student Assistant” wording and remove “Starting October 2026.”
2. **Singapore Youth AI:** current Advisor; former Vice President. Include dates/responsibilities only where confirmed.
3. **Entrepreneurship:** make it a visible part of the positioning. Show specific ventures only after ownership and public details are confirmed.
4. **Audience:** serve hiring teams and potential product/business partners equally.

### Accuracy and source issues to resolve

- **Featured project selection differs by source:** `app/data/projects.json` marks nine records with `featuredOrder`, while `app/components/project-showcase.tsx` currently displays six hard-coded IDs. Treat the six shown there as the live homepage list; reconcile the data after choosing the final selection.
- **Project count:** the source JSON contains 65 records, while the public archive filters out PickMe and Move Together. The document's archive inventory is the source list, not necessarily the exact public archive.
- **Current role wording is stale:** the site says “Programme and Partnerships Student Assistant” and “Starting October 2026.” The latest supplied profile confirms “Programmes and Partnerships Associate”; update the title and remove the outdated start-status wording.
- **HouseCut / FilmGram naming:** the review lists HouseCut, but the project ID, GitHub URL, and source notes still say FilmGram. Confirm the public name and update all references together.
- **Resume freshness:** the linked PDF is dated September 2026. Check whether it should remain the canonical source for experience and education details.

These are content recommendations only; they do not change what is published.

## What the site currently says

- **Name / identity:** Soh Hong Yu, known online as UltraRaptor. Based in Singapore.
- **Headline:** AI & Software Engineer | NUS Computer Science | Builder.
- **Short line:** “building things no one asked for”.
- **Intro:** I study Computer Science at NUS. I like building software and AI tools that solve annoying problems, and funny, interactive tech that people can play with.
- **Main idea on the homepage:** builds useful software, does community work, and makes funny, interactive tech people can play with together.
- **Current focus:** NUS Bachelor of Computing (Computer Science), Entrepreneurship minor, C-Innovators; Programme and Partnerships Student Assistant at AI Singapore (starting October 2026); open to Summer 2027 software / AI internships.

## Current site map and material

| Location | Information or experience shown |
|---|---|
| Home `/` | Intro, portrait, current role, experience summary, selected projects, event builds and awards, community statistics, interaction demos, contact links |
| Projects `/projects` | Searchable/filterable archive of every project below |
| Project pages `/projects/[id]` | Individual project description, stack, image, status and links where available |
| About `/about` | Experience, education, community roles, hackathon results, interests and technology list |
| Now `/now` | Study, current role, what is being built, internship interest, personal tagline |
| Resume `/resume` | Preview of the supplied resume PDF; document and download routes also available |
| Home interactions | Portfolio Q&A chat, interactive portrait, camera motion demo, PickMe and Move Together demos, event builds, live Cursor Tag link |
| Site-wide | Search/navigation, theme toggle, email contact, social links, resume download |

## Proposed content priorities to review

This is an editorial grouping, not a proposed redesign. The current material can be reduced to a small set of facts:

1. **Who I am:** name, one clear role/identity line, one short personal intro.
2. **What I have built:** a small set of strongest projects with a plain description and outcome; archive for everything else.
3. **What I have done:** work and education, with dates and a few concrete results.
4. **What I do with people:** one or two community/leadership facts and selected recognition if they support the story.
5. **What next:** current focus / internship interest only if useful and current.
6. **Contact:** email, LinkedIn, GitHub, resume.

## Identity and introductory copy

| Field | Current wording |
|---|---|
| Name | Soh Hong Yu |
| Online handle | UltraRaptor |
| Location | Singapore |
| Headline | AI & Software Engineer \| NUS Computer Science \| Builder |
| Tagline | building things no one asked for |
| Bio | I study Computer Science at NUS. I like building software and AI tools that solve annoying problems, and funny, interactive tech that people can play with. |
| Homepage lead | I build things at the intersection of technology, people and impact. |
| Personal intro | I build software when doing things manually starts getting annoying. I work on software, AI and automation, and I love building funny, interactive tech. A lot of my favourite ideas start with ‘wouldn't it be funny if...'. I like building things end-to-end and seeing how real people react to them. |

## Project records marked as featured in the data

The data marks nine projects with a `featuredOrder`, but the current homepage gallery independently selects six projects in `app/components/project-showcase.tsx`. See the source issue above; this list is not a reliable representation of the live homepage selection.

| Project | Short description | Year / proof point |
|---|---|---|
| HouseCut | An AI video editor for people who would rather build than edit. | 2026 |
| PickMe | Stress-test your product content before AI shoppers do. | 2026 / Winner, Rezolve AI Consumerism Challenge at LifeHack 2026 |
| L.A.R.P. | A platform for understanding how regulatory amendments ripple through an organisation. | 2026 / SMU LegalTech 2026  /  judge-endorsed 2nd place |
| Enchanted Notebook | Write a question. The notebook answers back. | 2026 / An experiment in a more human AI interface |
| Move Together | A bilingual, camera-controlled quiz where people answer with their movement. | 2026 / MRD 2026 - Move Together |
| The Greed Game | A classroom game about chance, choices and cooperation. | 2026 / Zest Programme - classroom game |
| Overcooked IRL | A real-time platform for 80+ youth participants across six physical game stations. Voice-only orders, timers, judging and live scoring for ZO Camp June 2026. | 2026 / Used by 80+ participants  /  Used at a live event |
| Singen | Everyone built a chatbot. We built an AI video pipeline. Generative AI champion at PolyFinTech API 100 and first runner-up at Singapore FinTech Festival in 2023. | 2023 / Champion  /  PolyFinTech API Hackathon 2023  /  The project that started it |
| Terraformer / CloudSCAPE | Cloud compliance tooling built during my GovTech software engineering stint. | 2024 / GovTech  /  CloudSCAPE |
## Work experience

| Organisation | Role | Dates | Current summary / evidence |
|---|---|---|---|
| AI Singapore | Programme and Partnerships Student Assistant | Oct 2026 - Sep 2027 (role note: starting Oct 2026) | Supporting AI talent development, youth programmes, outreach, curriculum and gamified learning experiences. |
| GovTech Singapore | Software Engineer, Cybersecurity Group | Apr 2023 - Jun 2024 | Built cloud-security dashboards and reverse-IaC tooling; AWS/Azure findings, React/Elasticsearch, Terraformer/Terraform. |
| Ministry of Education | Relief Corporate Support Officer + Web Developer (also shown elsewhere as Relief Corporate Support Officer) | Sep 2021 - Nov 2022 | Automated HR workflows with UiPath/Python/VBA; reduced processing from about 3 hours to under 1 hour. Built PDF and web tools for educators. |

**Possible inconsistency to resolve:** the About page uses a second experience source (`app/lib/content.ts`) and lists no AI Singapore role; its MOE role title and dates/details are phrased differently. Decide which record is authoritative before simplifying.

## Education

- **National University of Singapore:** Bachelor of Computing (Computer Science), 2026-2030 expected; minor in Entrepreneurship; C-Innovators Programme.
- **Singapore Polytechnic:** Diploma in Applied AI and Analytics, 2021-2024; CGPA 3.97/4.00; 15 distinctions; Director's Honour Roll. Another source also says 7 As and Singapore Digital Scholarship.

## Community and leadership

- **Singapore Youth AI:** Advisor, previously Vice President; 2024-present; community of 700+ members.
- **School of Computing Club, Singapore Polytechnic:** President; 2022-2023.
- **SEED Community:** President; 2022-2024; 250+ members, 26 workshops.
- **BW Monastery:** volunteer in youth and children's programmes; 2017-present.

Homepage stats currently emphasize Singapore Youth AI (700+) and SEED (26 workshops). It also has a generic line about games and installations built for in-person events.

## Recognition shown on the site

| Event | Result | Project |
|---|---|---|
| LifeHack  /  Rezolve AI Consumerism Challenge (2026) | Challenge winner | PickMe |
| SMU Legal-Tech Hackathon (2026) | 2nd place  /  highly endorsed by judges | L.A.R.P. |
| NUS Hack&Roll (2026) | Most Entertaining Hack | Shape Up! |
| NUS Hack&Roll (2025) | Best Pre-University Hack | Art-ificial Failure |
| NUS Hack&Roll (2024) | Best Pre-University Hack | A Brilliant Cobra Duel |
| PolyFinTech API 100 (2023) | Generative AI category champion | Singen |
| Singapore FinTech Festival (2023) | 1st Runner-Up | Singen |
| Batey Hackathon (2022) | Gold Winner | Shiok! |
| NUS ReWired (2024) | 1st runner-up | ReRemote |
| EduLearn / Innovate2Educate (2023) | Champion | ARcademy |
| IdeateCOMM (2023) | Champion | SilverLink |
| DSAC Makerspace (2021) | 1st place | Give Me a Brieck |
| FIT Hackathon (2021) | Finalist | StoryAge |
| DeepTech Mover (undated) | 1st runner-up | RUBI Chatbot |
## Skills and interests

**Technology / tools listed (20):** Python; JavaScript; TypeScript; React; Next.js; Node.js; Supabase; PostgreSQL; MongoDB; Elasticsearch; Kibana; AWS; Azure; Terraform; Playwright; FFmpeg; Arduino; ESP32; LLM APIs; AI agent workflows.

**Interests listed (6):** AI systems engineering; developer tools; automation; agentic workflows; human-centred software; entrepreneurship.

## Public links

- Email: [sohhongyu@gmail.com](mailto:sohhongyu@gmail.com)
- GitHub: [UltraRaptorYT](https://github.com/UltraRaptorYT)
- LinkedIn: [Soh Hong Yu](https://www.linkedin.com/in/soh-hong-yu-ultraraptor)
- Website: [sohhongyu.dev](https://sohhongyu.dev)
- Instagram: [therealultraraptor](https://www.instagram.com/therealultraraptor)
- TikTok: [@sohhongyu](https://www.tiktok.com/@sohhongyu)
- YouTube: [@sohhongyu](https://www.youtube.com/@sohhongyu)
- Beacons: [UltraRaptor](https://beacons.ai/UltraRaptor)
- Resume: supplied PDF dated September 2026.

## Full project archive

All records currently in `app/data/projects.json` are listed here. “Home feature” means the project is currently selected for the homepage. A project can remain in the archive without occupying a home feature slot.

| Project | Year | Category | Placement | Current short description | Technology | Links |
|---|---:|---|---|---|---|---|
| HouseCut | 2026 | AI & automation | Featured in project data | An AI video editor for people who would rather build than edit. | TypeScript, HyperFrames, FFmpeg | [GitHub](https://github.com/UltraRaptorYT/FilmGram) |
| PickMe | 2026 | AI & automation | Home feature | Stress-test your product content before AI shoppers do. | React, FastAPI, OpenAI API | [site](https://pickme-lifehack.vercel.app/) |
| L.A.R.P. | 2026 | Tools | Home feature | A platform for understanding how regulatory amendments ripple through an organisation. | Next.js, Cloudflare R2, LLMs | No public link |
| Enchanted Notebook | 2026 | AI & automation | Home feature | Write a question. The notebook answers back. | Next.js, Gemini, Canvas | [site](https://enchanted-notebook.vercel.app), [GitHub](https://github.com/UltraRaptorYT/EnchantedNotebook) |
| Move Together | 2026 | Games & events | Home feature | A bilingual, camera-controlled quiz where people answer with their movement. | Next.js, TypeScript, Pose detection | [site](https://mrd2026.vercel.app), [GitHub](https://github.com/UltraRaptorYT/MRD-2026) |
| The Greed Game | 2026 | Games & events | Home feature | A classroom game about chance, choices and cooperation. | Next.js, TypeScript | [site](https://zest-greed-game.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/GreedGame) |
| Overcooked IRL | 2026 | Games & events | Home feature | A real-time platform for 80+ youth participants across six physical game stations. Voice-only orders, timers, judging and live scoring for ZO Camp June 2026. | Next.js, Supabase, Kokoro.js, TypeScript, Supabase Realtime, Kokoro | [site](https://zo-overcooked.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/Overcooked) |
| Singen | 2023 | AI & automation | Home feature | Everyone built a chatbot. We built an AI video pipeline. Generative AI champion at PolyFinTech API 100 and first runner-up at Singapore FinTech Festival in 2023. | LLM, ElevenLabs, FFmpeg, AI video | [site](https://ultraraptoryt.github.io/Singen/), [GitHub](https://github.com/UltraRaptorYT/Singen) |
| Terraformer / CloudSCAPE | 2024 | Tools | Home feature | Cloud compliance tooling built during my GovTech software engineering stint. | React, Elasticsearch, Kibana, Terraform, AWS, Azure | No public link |
| Agent Launchpad | 2026 | AI & automation | Archive | Self-healing middleware for agent runs: detect a failure, repair it and continue. | Fastify, React, LLM agents, Observability | No public link |
| AirMouse | 2026 | Games & events | Archive | A multiplayer drag-and-drop quiz. Tilt your phone to control a cursor on a shared host screen. | Next.js, WebSockets, Cloudflare Durable Objects | [site](https://bwm-air-mouse.vercel.app), [GitHub](https://github.com/UltraRaptorYT/AirMouse) |
| Atelier | 2026 | AI & automation | Archive | An AI architecture studio where a principal, architect, interior designer and critic collaborate on versioned designs you can explore in 3D. | TypeScript, Three.js, OpenAI, E2B, Blender | [site](https://atelier-architecture-studio.z3e0.chatgpt.site/), [GitHub](https://github.com/UltraRaptorYT/Atelier) |
| Cursor Tag | 2026 | Games & events | Archive | A browser party game where phones become motion controllers. Chase the other cursors, collect power-ups and try not to get tagged. | Next.js, WebSockets, Cloudflare Durable Objects | [site](https://cursortag.vercel.app), [GitHub](https://github.com/UltraRaptorYT/CursorTag) |
| Live WebGPU Transcription | 2026 | AI & automation | Archive | A local speech-to-text proof of concept using Whisper in a browser worker. Microphone audio stays on the device; the repository is named Parakeet-WebGPU. | Next.js, Transformers.js, Whisper, WebGPU | [site](https://parakeet-web-gpu.vercel.app), [GitHub](https://github.com/UltraRaptorYT/Parakeet-WebGPU) |
| Path of Xuanzang | 2026 | Games & events | Archive | A camera-controlled event experience. The room moves left or right to choose its answers while pose processing stays in the browser. | Next.js, Browser pose detection | [site](https://path-of-xuanzang.vercel.app), [GitHub](https://github.com/UltraRaptorYT/Path-of-Xuanzang) |
| Shape Up! | 2026 | Games & events | Archive | Most Entertaining Hack at NUS Hack&Roll 2026. | Not listed | [site](https://shape-up-beta.vercel.app/) |
| TaskGoblin | 2026 | AI & automation | Archive | A Telegram-native AI project manager that turns group updates into project events, task suggestions, reminders and reports. | Next.js, Supabase, OpenAI, Telegram | [site](https://taskgoblin.vercel.app), [GitHub](https://github.com/UltraRaptorYT/TaskGoblin) |
| ZestQuest 2026 | 2026 | Games & events | Archive | An event scoring dashboard for group names, score updates, selfies and remarks. | Next.js, TypeScript | [site](https://zestquest-2026.vercel.app), [GitHub](https://github.com/UltraRaptorYT/ZestQuest2026) |
| Art-ificial Failure | 2025 | Games & events | Archive | Best Pre-University Hack at NUS Hack&Roll 2025. | Not listed | [site](https://art-ificial-failure.vercel.app/) |
| SYAI AI Photobooth | 2025 | AI & automation | Archive | An AI photobooth project for ATx Summit 2025. | Next.js, TypeScript | [site](https://syai-ai-photobooth.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/AI-Photobooth) |
| SYAI MerMurs | 2025 | AI & automation | Archive | A Singapore Youth AI project for the AIMM July 2025 SG60 edition. | TypeScript | [site](https://mermurs.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/MerMurs) |
| Whack The Poisons! | 2025 | Games & events | Archive | A game for Vesak Day 2025. | TypeScript | [site](https://bwm-vesak2025.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/BWMVesak2025) |
| A Brilliant Cobra Duel | 2024 | Games & events | Archive | Best Pre-University Hack at NUS Hack&Roll 2024. | Next.js, TypeScript | [site](https://a-brilliant-cobra-duel.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/A-Brilliant-Cobra-Duel_NUS-Hack-Roll-2024) |
| AiVY | 2024 | AI & automation | Archive | A build for NUS LifeHack 2024. | TypeScript | [site](https://aivy.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/AiVY) |
| BW Monastery Puzzle Hunt Bot | 2024 | Games & events | Archive | A Telegram puzzle-hunt bot for Mid-Autumn Festival 2024. | Telegram | [site](https://t.me/bwmonastery_bot) |
| GovGuide | 2024 | Tools | Archive | A project for HackOMania 2024. | Not listed | [site](https://gov-guide.vercel.app/) |
| ReRemote | 2024 | Tools | Archive | The Arduino side of ReRemote, first runner-up at NUS ReWired 2024. | Arduino, C++ | [GitHub](https://github.com/UltraRaptorYT/ReRemote) |
| VR Buddha | 2024 | Games & events | Archive | A VR experience for Vesak Day 2024. | TypeScript | [site](https://vr-buddha.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/VR-Buddha) |
| AI Platformer | 2023 | Games & events | Archive | An early platformer experiment built with TypeScript and Webpack. | TypeScript, Webpack | [GitHub](https://github.com/UltraRaptorYT/AI-Platformer) |
| ARcademy | 2023 | Tools | Archive | An education hackathon project, listed as champion under EduLearn / Innovate2Educate. | HTML | [site](https://ultraraptoryt.github.io/ARcademy/), [GitHub](https://github.com/UltraRaptorYT/ARcademy) |
| Are You Smarter Than AI? | 2023 | Games & events | Archive | An early browser experiment built around that question. | HTML | [site](https://areyousmarterthanai.onrender.com/), [GitHub](https://github.com/UltraRaptorYT/Are-You-Smarter-Than-AI) |
| EduPlay | 2023 | Games & events | Archive | A project for NUS LifeHack 2023. | Python | [site](https://devpost.com/software/cotton-pickers-eduplay), [GitHub](https://github.com/UltraRaptorYT/EduPlay) |
| HexaSum | 2023 | Games & events | Archive | A browser-based game experiment. | JavaScript | [site](https://ultraraptoryt.github.io/HexaSum/), [GitHub](https://github.com/UltraRaptorYT/HexaSum) |
| Immune | 2023 | Tools | Archive | An early web project from the collection. | HTML | [site](https://immune.onrender.com/), [GitHub](https://github.com/UltraRaptorYT/Immune) |
| JournaLink | 2023 | Tools | Archive | A project for MindfulHacks 2023. | Not listed | [GitHub](https://github.com/Thaddeusleewj/MindfulHacks_23/tree/main) |
| Night Walk App | 2023 | Games & events | Archive | An app for The Singularity Freshman Orientation Camp 2022/23. | HTML | [site](https://focnightwalk.onrender.com/), [GitHub](https://github.com/UltraRaptorYT/SOCC-Night-Walk) |
| SilverLink | 2023 | Tools | Archive | Champion at IdeateCOMM 2023. | HTML | [site](https://ultraraptoryt.github.io/IdeateCOMM2023/login.html), [GitHub](https://github.com/UltraRaptorYT/IdeateCOMM2023) |
| Summy | 2023 | AI & automation | Archive | A project for CloudHacks 2023. | Not listed | [GitHub](https://github.com/lightningsnorlax/CloudHacks-Summy) |
| SustainaBite | 2023 | Tools | Archive | A project for SUTD What The Hack 2023. | Not listed | [site](https://sustainabite.onrender.com) |
| unspoken. | 2023 | Games & events | Archive | A parent-child OMAK activity. | TypeScript | [site](https://unspoken-bwm.vercel.app/), [GitHub](https://github.com/UltraRaptorYT/unspoken) |
| Who's That PokÃ©mon? | 2023 | Games & events | Archive | A small PokÃ©mon guessing-game project. | JavaScript | [site](https://ultraraptoryt.github.io/Who-s-That-Pokemon/), [GitHub](https://github.com/UltraRaptorYT/Who-s-That-Pokemon) |
| A Unicorn's Adventure | 2022 | Games & events | Archive | A project for NUS LifeHack 2022, with an app and video walkthrough. | Not listed | [site](https://lifehack-nus-2022.vercel.app/) |
| Air Pollution Forecasting | 2022 | Data & ML | Archive | A notebook project exploring air-pollution forecasting. | Jupyter Notebook | [GitHub](https://github.com/UltraRaptorYT/Air-Pollution-Forecasting) |
| Credit Card Fraud Detection | 2022 | Data & ML | Archive | An early notebook project exploring credit-card fraud detection. | Jupyter Notebook | [GitHub](https://github.com/UltraRaptorYT/Credit-Card-Fraud-Detection) |
| DBSCAN Visualiser | 2022 | Data & ML | Archive | A browser visualisation of DBSCAN clustering. | JavaScript | [site](https://ultraraptoryt.github.io/DBSCAN-Clustering/), [GitHub](https://github.com/UltraRaptorYT/DBSCAN-Clustering) |
| Express Call | 2022 | Tools | Archive | A Tech4Good project featured on Channel 8. | Python | [site](https://express-call.onrender.com/), [GitHub](https://github.com/UltraRaptorYT/SUTDWTH22) |
| Flip the Card Game | 2022 | Games & events | Archive | A game for the Circus Extravaganza Freshman Orientation Camp 2021/22. | JavaScript | [site](https://ultraraptoryt.github.io/Flip-The-Card-FOC-Game/), [GitHub](https://github.com/UltraRaptorYT/Flip-The-Card-FOC-Game) |
| Job Eduperience | 2022 | Tools | Archive | A project for the NUS Digital Futurist Challenge. | JavaScript | [site](https://ultraraptoryt.github.io/NUS-DFC/), [GitHub](https://github.com/UltraRaptorYT/NUS-DFC) |
| Machine Failure Classification | 2022 | Data & ML | Archive | An early supervised-learning project for detecting machine failure. | Supervised learning, Classification | [GitHub](https://github.com/UltraRaptorYT/Machine-Failure-Classification) |
| MediPill | 2022 | Tools | Archive | A medication app with a companion administration console. | HTML | [site](https://bit.ly/NorthCaresSIP), [GitHub](https://github.com/UltraRaptorYT/SIP-Medication) |
| Picture Hunt | 2022 | Games & events | Archive | An early picture-hunt web project. | JavaScript | [site](https://picturehunt.onrender.com/), [GitHub](https://github.com/UltraRaptorYT/picture-hunt) |
| Shiok! | 2022 | Tools | Archive | Gold winner at the Batey Hackathon. | Not listed | [site](https://shiok.web.app) |
| SOCC Augmented Reality Game | 2022 | Games & events | Archive | An augmented-reality game adventure for the School of Computing Club. | JavaScript | [site](https://socc-arg.web.app/), [GitHub](https://github.com/UltraRaptorYT/ARG) |
| Tether | 2022 | Tools | Archive | An early Appetizer Hackathon project. | JavaScript | [site](https://ultraraptoryt.github.io/Tether/), [GitHub](https://github.com/UltraRaptorYT/Tether) |
| Cosmic Chaos | 2021 | Games & events | Archive | A game for Brackeys Game Jam 2021. | Not listed | [site](https://itch.io/jam/brackeys-6/rate/1177618) |
| Give Me a Brieck | 2021 | Games & events | Archive | First place at DSAC Makerspace. | Python | [GitHub](https://github.com/UltraRaptorYT/Give-me-a-brieck) |
| Grammar Garden | 2021 | AI & automation | Archive | A project for the AISG Student Hackathon 2021. | Python | [GitHub](https://github.com/UltraRaptorYT/Grammar-Garden) |
| SoEnviroFri | 2021 | Tools | Archive | A project for SUTD What The Hack 2021. | JavaScript | [site](https://devpost.com/software/sofri), [GitHub](https://github.com/UltraRaptorYT/SoEnviroFri) |
| Sofri: Jurassic Rush | 2021 | Games & events | Archive | A dungeon-and-boss game where answering questions helps defeat the bosses. Built for NUS LifeHack 2021. | JavaScript | [site](https://devpost.com/software/sofri-025), [GitHub](https://github.com/UltraRaptorYT/Sofri-025-JurassicRush) |
| StoryAge | 2021 | Tools | Archive | A finalist at FIT Hackathon 2021. | HTML | [GitHub](https://github.com/UltraRaptorYT/FITHackathon) |
| Blazing Inferno | 2020 | Games & events | Archive | A Core game for Students Game Jam 2020. | Core | [site](https://www.coregames.com/games/777c6c/blazing-inferno) |
| Freezing Frost | 2020 | Games & events | Archive | A Core game for Global Game Jam Holiday Jam 2020. | Core | [site](https://www.coregames.com/games/127932/frosty-snowball) |
| DR Go | 2023 | Tools | Archive | A project for NTU iNTUition v9.0. | Not listed | [site](https://drgo.onrender.com/) |
| RoboTech Chatbot | Undated | AI & automation | Archive | A Smojo chatbot for DeepTech Mover. | Smojo | [site](https://app.smojo.org/ultraraptor/bot) |
| RUBI Chatbot | 2021 | AI & automation | Archive | A Smojo chatbot, first runner-up at DeepTech Mover. | Smojo | [site](https://app.smojo.org/eldensim/RUBI) |

## Interactive extras and supporting content

- Portfolio Q&A/chat (built-in answers, optional AI provider).
- Interactive portrait and camera motion tracking demo.
- PickMe and Move Together demos, plus a live Cursor Tag game link.
- Event builds section and embedded Instagram reels.
- Rabbit-hole/random project picker in the footer.

These are experiences and demonstrations, not biographical facts. They add substantial visual and interaction weight; review whether each helps visitors understand your work.

## Information intentionally kept private

The source data explicitly says not to publish personal phone number, application/student IDs, family financial details, private scholarship/application statuses, or WhatsApp bot implementation details that violate platform terms.

## Review checklist

- [ ] The one-sentence description sounds like me and says what I want people to remember.
- [ ] The homepage only carries the few details I want visitors to notice first.
- [ ] The selected projects are the right examples; older work can stay in the archive.
- [ ] Work dates, role titles, education, statistics, and award wording are accurate.
- [ ] Internship availability and “current” notes are still up to date.
- [ ] The demos and playful features are worth the attention they take.
- [ ] The links are the ones I want public.



