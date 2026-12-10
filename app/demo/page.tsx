"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Avatar } from "../components/avatar";
import "./demo.css";

const projects = [
  {
    name: "PickMe",
    type: "AI Consumerism",
    year: "2026",
    text: "Product content doesn't show how it behaves with AI shoppers.",
    image: "/project-media/archive/notebook.jpg",
    tags: ["AI", "hackathons"],
    category: "serious",
    href: "https://pickme-lifehack.vercel.app/",
  },
  {
    name: "L.A.R.P.",
    type: "Legal Tech",
    year: "2026",
    text: "Track regulatory changes and map amendment impacts.",
    image: "/project-media/archive/govguide.jpg",
    tags: ["NLP", "RAG"],
    category: "serious",
    href: "/projects/larp",
  },
  {
    name: "CloudSCAPE",
    type: "GovTech Intern",
    year: "2025",
    text: "Compliance checks across cloud resources.",
    image: "/project-media/archive/taskgoblin.jpg",
    tags: ["AWS", "Azure"],
    category: "tools",
    href: "/projects/cloudscape",
  },
  {
    name: "Singen",
    type: "personal project",
    year: "2024",
    text: "Singing practice with scoring and gamified progress.",
    image: "/project-media/archive/singen.jpg",
    tags: ["next.js", "audio"],
    category: "experiments",
    href: "/projects/singen",
  },
  {
    name: "Enchanted Notebook",
    type: "personal project",
    year: "2024",
    text: "Smarter note-taking with linking and surface notes.",
    image: "/project-media/archive/notebook.jpg",
    tags: ["AI", "canvas"],
    category: "experiments",
    href: "/projects/notebook",
  },
  {
    name: "Cursor Tag",
    type: "browser game",
    year: "2026",
    text: "A multiplayer game played together in one browser.",
    image: "/project-media/archive/cursortag.jpg",
    tags: ["websockets", "games"],
    category: "fun",
    href: "https://cursortag.vercel.app",
  },
];

const wins = [
  ["2026", "1st place", "LifeHack · Rezolve AI Consumerism"],
  ["2026", "2nd (unofficial)", "SMU Legal-Tech"],
  ["2025", "People's Choice", "OpenAI GPT-6 Astra"],
  ["2024", "1st Runner Up", "Singapore FinTech Festival"],
  ["2024", "Best Pre-U", "Hack&Roll"],
  ["2023", "Champion", "PolyFinTech API"],
];

const categories = ["all", "serious", "hackathons", "experiments", "tools"];

function Logo() {
  return (
    <Link className="demo-brand" href="#home">
      <Avatar size={34} eager />
      <span>
        hong yu<span className="demo-red">.</span>
      </span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["01_home", "#home"],
    ["02_projects", "#projects"],
    ["03_wins", "#wins"],
    ["04_fun", "#fun"],
    ["05_about", "#about"],
  ];
  return (
    <header className="demo-header">
      <Logo />
      <nav aria-label="Demo navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <button
        className="demo-mobile-menu"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="demo-mobile-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "close" : "menu"}
      </button>
      {menuOpen && (
        <nav
          className="demo-mobile-nav"
          id="demo-mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label.replace("_", " / ")}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function ProjectGrid() {
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter(
            (project) =>
              project.category === filter || project.tags.includes(filter),
          ),
    [filter],
  );
  return (
    <>
      <div className="demo-filters" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "selected" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="demo-project-grid">
        {filtered.map((project) => (
          <a className="demo-project" key={project.name} href={project.href}>
            <div className="demo-project-image">
              <Image
                src={project.image}
                alt={`${project.name} project preview`}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </div>
            <div className="demo-project-info">
              <h3>
                {project.name}
                <span aria-hidden="true"> ↗</span>
              </h3>
              <p className="demo-project-meta">
                {project.type} · {project.year}
              </p>
              <p>{project.text}</p>
              <div className="demo-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
      <a
        className="demo-github"
        href="https://github.com/UltraRaptorYT"
        target="_blank"
        rel="noreferrer"
      >
        ↙ &nbsp; view more on github ⟶
      </a>
    </>
  );
}

export default function DemoPage() {
  return (
    <main className="demo-page">
      <div className="demo-shell">
        <section className="demo-home-paper" id="home">
          <Header />
          <div className="demo-hero">
            <div className="demo-hero-copy">
              <p className="demo-hero-kicker">
                SOFTWARE / AI / INTERACTIVE THINGS
              </p>
              <h1>
                <span>i find the</span>
                <span>annoying version</span>
                <span>of things and</span>
                <span className="red-strip">build a better one.</span>
              </h1>
              <p className="demo-bio">
                software / ai engineer &amp; builder
                <br />
                currently at AI Singapore.
              </p>
              <p className="demo-bio">
                mostly building random things,
                <br />
                sometimes useful ones.
              </p>
              <div className="demo-actions">
                <a href="#projects" className="demo-primary">
                  ↗ &nbsp; view projects
                </a>
                <a href="#about" className="demo-secondary">
                  about me
                </a>
              </div>
            </div>
            <div
              className="demo-scene"
              aria-label="A pile of project notes and sketches"
            >
              <div className="demo-tape tape-one" />
              <div className="demo-note demo-note-idea">
                <span>&gt; idea</span>
                <span>&gt; prototype</span>
                <span>&gt; break</span>
                <span>&gt; fix</span>
                <span>&gt; ship (maybe)</span>
              </div>
              <div className="demo-mascot">
                <Avatar size={98} eager />
              </div>
              <div className="demo-note demo-note-todo">
                <strong>TODO (again)</strong>
                <span>☐ NUS assignments</span>
                <span>☐ SYAI stuff</span>
                <span>☐ BWM events</span>
                <span>☐ Korea winter school?</span>
                <span>☐ Japan itinerary!!!</span>
                <span>☐ build something cool</span>
                <span>☐ touch grass (maybe)</span>
              </div>
              <span className="demo-hand-note">same problem again? ↗</span>
            </div>
          </div>
          <div className="demo-home-recent">
            <div className="demo-section-title">
              <div>
                <span className="demo-index">{"// 02"}</span>
                <h2>recent projects</h2>
                <p>real problems. real fixes. most recent first.</p>
              </div>
              <a href="#projects">view all →</a>
            </div>
            <div className="demo-recent-list">
              {projects.slice(0, 3).map((project) => (
                <a
                  className="demo-recent-item"
                  href={project.href}
                  key={project.name}
                >
                  <Image src={project.image} alt="" width={180} height={90} />
                  <div>
                    <h3>
                      {project.name} <span>↗</span>
                    </h3>
                    <small>
                      {project.type} · {project.year}
                    </small>
                    <p>{project.text}</p>
                    <div className="demo-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="demo-project-paper" id="projects">
          <div className="demo-project-heading">
            <h2>
              projects<span>.</span>
            </h2>
            <p>
              ↙ real problems.
              <br />
              &nbsp;&nbsp; real fixes.
            </p>
            <span className="demo-doodle">
              some are serious.
              <br />
              some are just for fun. ↗
            </span>
          </div>
          <ProjectGrid />
        </section>
        <section className="demo-lower-row">
          <section className="demo-wins-paper" id="wins">
            <div className="demo-small-heading">
              <h2>
                wins<span>.</span>
              </h2>
              <p>
                hackathons, competitions,
                <br />
                and other fun things.
              </p>
              <span className="demo-trophy" aria-hidden="true">
                🏆
              </span>
            </div>
            <div className="demo-wins-list">
              {wins.map(([year, award, event], index) => (
                <div key={`${year}-${event}`}>
                  <span>{year}</span>
                  <strong>{award}</strong>
                  <span>- &nbsp;{event}</span>
                  <i>{index === 0 ? "✦" : ""}</i>
                </div>
              ))}
            </div>
            <div className="demo-paper-scrap">
              PROOF
              <br />I was
              <br />
              there!
            </div>
          </section>
          <section className="demo-fun-about">
            <section className="demo-fun-paper" id="fun">
              <div className="demo-small-heading">
                <h2>
                  fun<span>.</span>
                </h2>
                <p>
                  random ideas,
                  <br />
                  small experiments,
                  <br />
                  and other side quests.
                </p>
              </div>
              <a href="#projects" className="demo-list-link">
                <span>♧</span>
                <b>ai experiments</b>
                <small>small builds, weird tests, and what i learnt.</small>
                <span>→</span>
              </a>
              <a href="#projects" className="demo-list-link">
                <span>♧</span>
                <b>life &amp; building</b>
                <small>
                  notes on work, learning, travel and figuring things out.
                </small>
                <span>→</span>
              </a>
              <a href="#projects" className="demo-list-link">
                <span>◇</span>
                <b>maybe useful</b>
                <small>
                  simple tools and random things that might help someone.
                </small>
                <span>→</span>
              </a>
            </section>
            <section className="demo-about-paper" id="about">
              <div className="demo-about-content">
                <div>
                  <h2>
                    let's
                    <br />
                    chat.
                  </h2>
                  <p>
                    about interesting problems,
                    <br />
                    potential collaborations,
                    <br />
                    or just cool ideas.
                  </p>
                </div>
                <div className="demo-contact-links">
                  <a href="mailto:sohhongyu@gmail.com">
                    ✉ &nbsp; sohhongyu@gmail.com
                  </a>
                  <a href="https://github.com/UltraRaptorYT">
                    ◉ &nbsp; github.com/UltraRaptorYT
                  </a>
                  <a href="https://www.linkedin.com/in/soh-hong-yu-ultraraptor">
                    ▣ &nbsp; linkedin.com/in/soh-hong-yu
                  </a>
                </div>
              </div>
            </section>
          </section>
        </section>
      </div>
    </main>
  );
}
