import type { Metadata } from "next";
import { Avatar } from "./components/avatar";
import { Icon } from "./components/icons";
import { ProjectShowcase } from "./components/project-showcase";
import { siteContent } from "./lib/site-content";
import "./folio.css";

export const metadata: Metadata = {
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="folio" id="main">
      <a className="folio-skip" href="#content">
        Skip to content
      </a>
      <div className="folio-wrap">
        <header className="folio-header">
          <a
            href="#top"
            className="folio-wordmark"
            aria-label="Hong Yu, back to top"
          >
            <span className="folio-monogram">
              HY<span>✳</span>
            </span>
            <span>
              {siteContent.identity.name.toUpperCase()}
              <span className="wordmark-slash"> / </span>MAKES
            </span>
          </a>
          <nav className="folio-nav" aria-label="Main navigation">
            <a href="#work">
              Work{" "}
              <sup>
                {String(siteContent.featured_projects.length).padStart(2, "0")}
              </sup>
            </a>
            <a href="#story">The story</a>
            <a href="#community">Side quests</a>
            <a href="/resume">Resume</a>
            <a href="#contact">
              Contact <Icon name="arrow" />
            </a>
          </nav>
        </header>

        <div id="top" />
        <section className="folio-hero" aria-labelledby="hero-heading">
          <div className="hero-main-copy">
            <p className="folio-label hero-label">
              <i /> {siteContent.identity.name} / {siteContent.identity.handle}{" "}
              · {siteContent.identity.location}
            </p>
            <h1 id="hero-heading">
              I build things
              <br />
              that <em>should exist.</em>
            </h1>
            <p className="hero-deck">{siteContent.identity.bio}</p>
            <div className="hero-links">
              <a className="folio-button" href="#work">
                See what I&apos;ve made <Icon name="arrow-down" />
              </a>
              <a
                className="hero-text-link"
                href={`mailto:${siteContent.links.email}`}
              >
                Or just say hi <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <span className="hero-sticker sticker-a">
              {siteContent.identity.tagline}
            </span>
            <span className="hero-sticker sticker-b">SG / 01°17&apos;N</span>
            <div className="hero-avatar-frame">
              <Avatar
                size={204}
                eager
                alt="UltraRaptor, Hong Yu's red mascot avatar"
              />
              <span className="hero-avatar-caption">the human in the loop</span>
            </div>
            <div className="hero-now-card">
              <span className="now-card-top">
                <i /> ON THE BENCH NOW
              </span>
              <strong>{siteContent.now.current_project}</strong>
              <span>
                A video-making pipeline that starts with a blank page.
              </span>
              <a href="#work" aria-label="See FilmGram in selected work">
                <Icon name="arrow" />
              </a>
            </div>
            <span className="hero-side-index">FIELD NOTES · 2026</span>
          </div>
          <div className="hero-bottomline">
            <span className="hero-scroll-note">
              <span>↓</span> A little further down
            </span>
            <div className="hero-availability">
              <i /> Open to {siteContent.now.open_to}
            </div>
          </div>
        </section>

        <div id="content">
          <div className="quick-facts" aria-label="Current focus">
            <div>
              <span>01 / STUDYING</span>
              <strong>{siteContent.now.education}</strong>
              <small>
                Minor in {siteContent.now.minor} · {siteContent.now.programme}
              </small>
            </div>
            <div>
              <span>02 / NEXT UP</span>
              <strong>{siteContent.now.current_role}</strong>
              <small>{siteContent.now.current_role_status}</small>
            </div>
            <div>
              <span>03 / MAKING</span>
              <strong>{siteContent.now.current_project}</strong>
              <small>AI · video · developer tools</small>
            </div>
          </div>

          <ProjectShowcase projects={siteContent.featured_projects} />

          <section className="folio-section experience-section" id="experience">
            <div className="folio-section-heading">
              <div>
                <p className="folio-label">02 / The work behind the work</p>
                <h2>
                  Where I&apos;ve put
                  <br />
                  my hands to it.
                </h2>
              </div>
              <a className="quiet-link" href="/resume">
                The full resume <Icon name="arrow" />
              </a>
            </div>
            <div className="experience-list">
              {siteContent.experience.map((entry, index) => (
                <article className="experience-row" key={entry.organisation}>
                  <span className="experience-index">0{index + 1}</span>
                  <span className="experience-period">{entry.period}</span>
                  <div>
                    <p className="experience-role">{entry.role}</p>
                    <h3>{entry.organisation}</h3>
                    <p className="experience-summary">{entry.summary}</p>
                  </div>
                  <span className="experience-mark">↗</span>
                </article>
              ))}
            </div>
          </section>

          <section className="community-section" id="community">
            <div className="community-heading">
              <div>
                <p className="folio-label">03 / Outside the terminal</p>
                <h2>
                  Build with people.
                  <br />
                  <em>Make a little noise.</em>
                </h2>
              </div>
              <p>
                Some of the best things I&apos;ve worked on started with a room
                full of people and a slightly ridiculous idea.
              </p>
            </div>
            <div className="community-grid">
              {siteContent.community_stats.map((stat, index) => (
                <div
                  className={`community-feature ${index === 1 ? "community-feature-light" : ""}`}
                  key={stat.credit}
                >
                  <span className="community-figure">
                    {stat.figure.endsWith("+") ? (
                      <>
                        {stat.figure.slice(0, -1)}
                        <span>+</span>
                      </>
                    ) : (
                      stat.figure
                    )}
                  </span>
                  <p>{stat.copy}</p>
                  <span className="community-caption">{stat.credit}</span>
                </div>
              ))}
              <div className="community-awards">
                <span className="community-caption">
                  A FEW WEEKENDS THAT GOT OUT OF HAND
                </span>
                <ul>
                  {siteContent.hackathons
                    .slice(0, 5)
                    .map(([event, award, project]) => (
                      <li key={`${event}-${award}`}>
                        <span>{event}</span>
                        <strong>
                          {award}
                          {project ? ` · ${project}` : ""}
                        </strong>
                      </li>
                    ))}
                </ul>
                <div className="community-roles">
                  {siteContent.leadership_community
                    .filter((_, index) => index === 1 || index === 3)
                    .map((role) => (
                      <div key={role.organisation}>
                        <strong>{role.organisation}</strong>
                        <span>
                          {role.role} · {role.period}
                        </span>
                      </div>
                    ))}
                </div>
                <a href="/projects">
                  More builds in the archive <Icon name="arrow" />
                </a>
              </div>
            </div>
          </section>

          <section className="folio-section story-section" id="story">
            <div className="story-aside">
              <p className="folio-label">04 / A little context</p>
              <div className="story-avatar">
                <Avatar size={100} alt="Hong Yu's red UltraRaptor mascot" />
              </div>
              <p className="story-caption">
                Soh Hong Yu
                <br />
                also answers to UltraRaptor.
              </p>
              <div className="education-stamp">
                NUS ’30
                <br />
                <span>Singapore</span>
              </div>
            </div>
            <div className="story-copy">
              <h2>
                Annoyance is a<br />
                pretty good <em>starting point.</em>
              </h2>
              {siteContent.about_copy.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="skills-block">
                <span className="community-caption">
                  THINGS I LIKE WORKING WITH
                </span>
                <div className="skill-tags">
                  {siteContent.skills.interests.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="skills-block toolbox-block">
                <span className="community-caption">ENGINEERING TOOLBOX</span>
                <div className="skill-tags">
                  {siteContent.skills.strong.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <div className="education-line">
                {siteContent.education.map((school) => (
                  <div key={school.school}>
                    <strong>{school.school}</strong>
                    <span>
                      {school.programme} · {school.period}
                    </span>
                    {school.notes.length > 0 && (
                      <small>{school.notes.join(" · ")}</small>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact">
            <div>
              <p className="folio-label">05 / Your turn</p>
              <h2>
                Have a good
                <br />
                <em>problem?</em>
              </h2>
              <p>
                I&apos;m always up for a useful build, a fun collaboration, or
                hearing what you&apos;re working on.
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="contact-email"
                href={`mailto:${siteContent.links.email}`}
              >
                {siteContent.links.email}
                <Icon name="arrow" />
              </a>
              <div className="social-links">
                <a
                  href={siteContent.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Icon name="arrow" />
                </a>
                <a
                  href={siteContent.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <Icon name="arrow" />
                </a>
                <a
                  href={siteContent.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram <Icon name="arrow" />
                </a>
                <a
                  href={siteContent.links.tiktok}
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok <Icon name="arrow" />
                </a>
                <a
                  href={siteContent.links.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube <Icon name="arrow" />
                </a>
              </div>
              <a className="resume-link" href="/resume">
                Read / download resume <Icon name="arrow-down" />
              </a>
            </div>
          </section>
        </div>

        <footer className="folio-footer">
          <a href="#top">
            {siteContent.identity.name.toUpperCase()} <span>✳</span>
          </a>
          <span>Made in Singapore, with a few side quests.</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}
