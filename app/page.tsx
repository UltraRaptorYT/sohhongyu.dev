import type { Metadata } from "next";
import Link from "next/link";
import {
  Trophy,
  Gavel,
  Gamepad2,
  Laptop,
  Worm,
  Medal,
} from "lucide-react";
import Image from "next/image";
import { FaEnvelope, FaLinkedin, FaWandMagicSparkles, FaLaptopCode, FaTrophy, FaLightbulb } from "react-icons/fa6";
import { PortfolioChat } from "./components/portfolio-chat";
import { chatLoggingConfigured } from "./api/portfolio-chat/chat-log";
import { ProjectShowcase } from "./components/project-showcase";
import { PaperCover } from "./components/paper-cover";
import {
  BrushUnderline,
  InkRays,
  ScrapbookMarks,
  ScrapbookStar,
  TapeAccent,
} from "./components/paper-details";
import { PlaygroundTabs } from "./components/playground-tabs";
import { EventBuilds } from "./components/event-builds";
import { archiveProjects, type ArchiveProject } from "./lib/project-archive";
import projectRecords from "./data/projects.json";
import { ProjectBookButton } from "./components/project-book-button";
import { siteContent } from "./lib/site-content";
import { SiteFrame } from "./components/site-shell";
import { CopyEmail } from "./components/copy-email";
import { CountUp } from "./components/count-up";

export const metadata: Metadata = {
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: { canonical: "/" },
};

const awardProject: Record<string, string> = {
  PickMe: "pickme",
  "L.A.R.P.": "larp",
  "Shape Up!": "shape-up",
  "Art-ificial Failure": "artificial-failure",
  "A Brilliant Cobra Duel": "cobra-duel",
  Singen: "singen",
};

const hackathonIcons = [Trophy, Gavel, Gamepad2, Laptop, Worm, Medal];

export default function Home() {
  return (
    <SiteFrame>
      <main className="site-main paper-workshop" id="main" tabIndex={-1}>
        <span className="anchor-alias" id="content" />
        <PaperCover />
        <ProjectShowcase projects={archiveProjects} />
        <section
          className="home-section experience-section"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <span className="experience-doodles" aria-hidden="true">
            <svg className="experience-doodle-star" viewBox="0 0 48 48">
              <path
                d="m24 3 4.5 14.5L44 18l-12 9.5 4 15L24 34 12 42.5l4-15L4 18l15.5-.5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
            <svg className="experience-doodle-loop" viewBox="0 0 180 70">
              <path
                d="M3 59c38-4 102-25 110-46 5-14-15-12-19 1-8 20 21 25 47 11 13-6 24-15 34-22"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <header className="section-heading section-heading-wide">
            <div>
              <h2 id="experience-heading">
                Built at{" "}
                <em>
                  work, too.
                  <svg
                    className="experience-heading-underline"
                    viewBox="0 0 360 45"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M3 38C75 16 172 2 264 5c39 1 69 5 93 10l-14 3 10 3-13 2C248 7 124 18 8 43z"
                    />
                    <path
                      d="M27 40C125 13 260 8 343 23M55 30C152 7 265 3 351 17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                  <InkRays className="experience-heading-rays" />
                </em>
              </h2>
            </div>
            <Link className="text-link" href="/about#experience">
              Full experience notes ↗
            </Link>
          </header>
          <div className="experience-records">
            {siteContent.experience.map((entry, index) => (
              <article className="experience-record" key={entry.organisation}>
                <span className="experience-sequence">0{index + 1}</span>
                <time>{entry.period}</time>
                <div>
                  <p>{entry.role}</p>
                  <h3>
                    {entry.organisation}
                    <BrushUnderline className="experience-name-underline" />
                    {index === 1 && (
                      <InkRays className="experience-name-rays" />
                    )}
                  </h3>
                  <p className="experience-summary">{entry.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="home-section weekend-section"
          id="hackathons"
          aria-labelledby="weekend-heading"
        >
          <ScrapbookStar />
          <ScrapbookMarks />
          <header className="section-heading section-heading-wide">
            <div>
              <h2 id="weekend-heading">
                Weekends well <em>spent.</em>
              </h2>
              <p className="weekend-intro">
                A few sleepless nights and surprisingly good outcomes.
              </p>
            </div>
            <p className="weekend-note">
              <Trophy aria-hidden="true" /> A collection of hackathons &amp;
              results.
            </p>
            <Link className="text-link" href="/about#hackathons">
              All hackathons + results ↗
            </Link>
          </header>
          <div className="weekend-passes">
            {siteContent.hackathons
              .slice(0, 6)
              .map(([event, result, project], index) => {
                const id = project ? awardProject[project] : undefined;
                const projectRecord = (projectRecords as ArchiveProject[]).find((entry) => entry.id === id);
                const Doodle = hackathonIcons[index];
                return (
                  <article
                    className="event-pass paper-note"
                    key={`${event}-${result}-${project}`}
                  >
                    {index % 3 === 2 ? (
                      <span className="paper-pin" aria-hidden="true" />
                    ) : (
                      <TapeAccent />
                    )}
                    <span className="event-pass-label">
                      {event.toUpperCase()}
                    </span>
                    <strong>{result}</strong>
                    <Doodle
                      className="event-pass-doodle"
                      aria-hidden="true"
                      strokeWidth={1.8}
                    />
                    {projectRecord ? <ProjectBookButton project={projectRecord} label={project} className="event-pass-open" /> : project && <small>{project}</small>}
                  </article>
                );
              })}
          </div>
        </section>

        <section
          className="human-note"
          id="community"
          aria-labelledby="human-heading"
        >
          <ScrapbookStar />
          <ScrapbookMarks className="rotate-130" />
          <span className="anchor-alias" id="story" />
          <span className="anchor-alias" id="about" />
          <div className="human-note-copy">
            <h2 id="human-heading">
              Make things
              <br />
              with <em>people.</em>
            </h2>
            <p>{siteContent.about_copy[2]}</p>
            <p>
              I like when software helps people do something they couldn't do as
              easily before. That interest shows up in both product builds and
              community work.
            </p>
            <Link className="text-link" href="/about">
              More about me ↗
            </Link>
          </div>
          <dl className="community-measures">
            {siteContent.community_stats.map((stat) => (
              <div className="paper-note" key={stat.credit}>
                <TapeAccent />
                <dt>{stat.credit}</dt>
                <dd className="community-figure">
                  <CountUp value={stat.figure} />
                </dd>
                <dd>{stat.copy}</dd>
              </div>
            ))}
            <div className="paper-note">
              <TapeAccent />
              <dt>IN PERSON / EVENTS</dt>
              <dd>
                <Link href="/#event-builds">Beyond the screen ↗</Link>
              </dd>
              <dd>Games and installations built for actual rooms.</dd>
            </div>
          </dl>
        </section>

        <EventBuilds />

        <section
          className="home-section interaction-section"
          id="camera-lab"
          aria-labelledby="interaction-heading"
        >
          <header className="section-heading section-heading-wide">
            <div>
              <h2 id="interaction-heading">
                A portfolio you can <em className="play-heading-accent">play with.<BrushUnderline className="play-heading-brush" /></em>
              </h2>
            </div>
            <p className="play-heading-note"><Gamepad2 aria-hidden="true" /><span>Pick something to play with.</span><InkRays className="play-note-rays" /></p>
          </header>
          <PlaygroundTabs />
        </section>

        <PortfolioChat loggingAvailable={chatLoggingConfigured()} />
        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="contact-intro">
            <h2 id="contact-heading">
              Got a good
              <br />
              <em>problem?</em>
            </h2>
            <div className="contact-intro-note paper-note">
              <p>
                I'm always up for a chat about building, wild ideas, or figuring
                things out.
              </p>
              <BrushUnderline className="contact-note-underline" />
            </div>
            <Image
              className="contact-mascot"
              src="/avatar.webp"
              width={120}
              height={120}
              alt=""
            />
            <InkRays className="contact-intro-rays" />
          </div>
          <div className="contact-actions paper-note">
            <TapeAccent />
            <span className="contact-note-label">DROP A NOTE</span>
            <div className="contact-methods">
              <div className="contact-email-row">
                <a
                  className="contact-email"
                  href={`mailto:${siteContent.links.email}`}
                >
                  <FaEnvelope aria-hidden="true" /> {siteContent.links.email}
                </a>
                <CopyEmail email={siteContent.links.email} />
              </div>
              <a
                className="contact-linkedin"
                href={siteContent.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin aria-hidden="true" /> Soh Hong Yu{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-topics">
              <span>Let's talk about:</span>
              <span>
                Building things <FaWandMagicSparkles aria-hidden="true" />
              </span>
              <span>
                Tech &amp; AI <FaLaptopCode aria-hidden="true" />
              </span>
              <span>
                Hackathons <FaTrophy aria-hidden="true" />
              </span>
              <span>
                Side ideas <FaLightbulb aria-hidden="true" />
              </span>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
