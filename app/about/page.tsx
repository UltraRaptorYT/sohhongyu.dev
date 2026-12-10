import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "../components/icons";
import { Avatar } from "../components/avatar";
import { ProjectBookButton } from "../components/project-book-button";
import { SiteFrame } from "../components/site-shell";
import { education, experience, resume } from "../lib/content";
import awardsData from "../data/awards.json";
import hackathonHistory from "../data/hackathon-history.json";
import { siteContent } from "../lib/site-content";
import type { ArchiveProject } from "../lib/project-archive";
import projectRecords from "../data/projects.json";
import { BrushUnderline, InkRays, TapeAccent } from "../components/paper-details";
import "./about-scrapbook.css";

export const metadata: Metadata = {
  title: "About & Resume | Soh Hong Yu",
  description:
    "The person behind the projects: Computer Science at NUS, software engineering, AI systems, automation and community builds.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About & Resume | Soh Hong Yu", url: "/about", type: "website" },
};

const eventProjects = projectRecords as ArchiveProject[];

const experienceDetails: Record<string, readonly string[]> = Object.fromEntries(
  experience.map((entry) => [entry.company, entry.points]),
);

export default function AboutPage() {
  return (
    <SiteFrame>
      <main className="site-main secondary-page about-page" id="main">
        <header className="page-intro">
          <p className="section-label">
            <span>ABOUT / THE PERSON BEHIND THE BUILDS</span>
          </p>
          <div className="about-intro-grid">
            <h1>
              Hey, I&apos;m
              <br />
              <em>Hong Yu.<BrushUnderline className="about-name-underline" /></em>
            </h1>
            <div className="about-lede paper-note">
              <TapeAccent className="about-intro-tape" />
              <span className="about-lede-label">A LITTLE ABOUT ME / 01</span>
              <p>
                {siteContent.about_copy[0]} {siteContent.about_copy[1]}
              </p>
              <Avatar size={112} alt="" />
              <InkRays className="about-intro-rays" />
            </div>
          </div>
          <p className="page-intro-note">
            Soh Hong Yu / {siteContent.identity.handle} · Singapore · NUS
            Computer Science
          </p>
          <div className="resume-actions about-resume-actions" id="resume" aria-label="Resume PDF">
            <Button asChild className="ink-button"><a href={resume.documentUrl} target="_blank" rel="noreferrer">Open PDF <Icon name="arrow" /></a></Button>
          </div>
          <nav className="about-page-index" aria-label="On this page">
            <span>FLIP TO /</span>
            <a href="#experience">Experience</a><a href="#education">Education</a><a href="#community">Community</a><a href="#hackathons">Awards</a><a href="#toolbox">Toolbox</a>
          </nav>
        </header>

        <section
          className="detail-section"
          id="experience"
          aria-labelledby="about-experience"
        >
          <header className="section-heading section-heading-wide">
            <div>
              <span className="section-label">
                <span>01</span> WORK THAT SHIPPED
              </span>
              <h2 id="about-experience">
                Experience, with <em>receipts.</em>
              </h2>
            </div>
            <span className="section-aside-note">
              The teams I have worked with and the things we built.
            </span>
          </header>
          <div className="long-experience-list">
            {siteContent.experience.map((entry) => (
              <article className="long-experience paper-note" key={entry.organisation}>
                <time>{entry.period}</time>
                <div>
                  <span className="experience-role">{entry.role}</span>
                  <h3>{entry.organisation}</h3>
                  <p>{entry.summary}</p>
                  {experienceDetails[entry.organisation] && (
                    <ul>
                      {experienceDetails[entry.organisation].map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="detail-section education-section"
          id="education"
          aria-labelledby="education-heading"
        >
          <header className="section-heading">
            <div>
              <span className="section-label">
                <span>02</span> EDUCATION
              </span>
              <h2 id="education-heading">
                School, and
                <br />
                <em>what came with it.</em>
              </h2>
            </div>
          </header>
          <div className="education-records">
            {education.map((entry) => (
              <article className="education-record paper-note" key={entry.school}>
                <time>{entry.dates}</time>
                <h3>{entry.qualification}</h3>
                <p>{entry.school}</p>
                {entry.details.length > 0 && (
                  <ul>
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          className="detail-section"
          id="community"
          aria-labelledby="community-heading"
        >
          <header className="section-heading section-heading-wide">
            <div>
              <span className="section-label">
                <span>03</span> BUILT WITH PEOPLE
              </span>
              <h2 id="community-heading">
                A few rooms I&apos;ve <em>been in.</em>
              </h2>
            </div>
          </header>
          <div className="community-records">
            {siteContent.leadership_community.map((role) => (
              <article className="paper-note" key={role.organisation}>
                <time>{role.period}</time>
                <h3>{role.organisation}</h3>
                <p>{role.role}</p>
                {role.scale && <span>{role.scale}</span>}
              </article>
            ))}
          </div>
          <Link className="text-link booth-related-link" href="/#event-builds">
            FIELD REPORT / EVENT BUILDS ↗
          </Link>
        </section>

        <section
          className="detail-section"
          id="hackathons"
          aria-labelledby="hackathons-heading"
        >
          <header className="section-heading section-heading-wide">
            <div>
              <span className="section-label">
                <span>04</span> WEEKENDS WELL SPENT / FULL COLLECTION
              </span>
              <h2 id="hackathons-heading">
                Builds and <em>recognition.</em>
              </h2>
            </div>
            <p className="section-aside-note">
              Results and the events I have taken part in.
            </p>
          </header>
          <ol className="award-ledger">
            {awardsData.map((award) => {
              const project = eventProjects.find(
                (entry) => entry.id === award.projectId,
              );
              return (
                <li className={`award-record${project ? " award-record-interactive" : ""}`} key={award.id}>
                  <time>{award.year ?? "Undated"}</time>
                  <div>
                    <span>{award.event}</span>
                    <h3>{award.result}</h3>
                    {project && <ProjectBookButton project={project} label={project.name} className="hackathon-history-project" />}
                  </div>
                  <span className="award-stamp" aria-hidden="true">
                    RECORDED
                  </span>
                </li>
              );
            })}
          </ol>
          <details className="hackathon-history paper-note">
            <summary>
              More events I&apos;ve joined <span aria-hidden="true">+</span>
            </summary>
            <ul>
              {[...hackathonHistory].sort((a, b) => (b.year ?? -Infinity) - (a.year ?? -Infinity)).map((entry) => {
                const projectIds = "projectIds" in entry && entry.projectIds ? entry.projectIds : "projectId" in entry && entry.projectId ? [entry.projectId] : [];
                const projects = projectIds.map((id) => eventProjects.find((item) => item.id === id)).filter((item): item is ArchiveProject => Boolean(item));
                return <li key={`${entry.event}-${entry.year ?? "undated"}`}>
                  <span>{entry.event}{projects.map((project) => <span key={project.id}> / <ProjectBookButton project={project} label={project.name} className="hackathon-history-project" /></span>)}</span>
                  <time>{entry.year ?? "Year to confirm"}</time>
                </li>;
              })}
            </ul>
          </details>
        </section>

        <section
          className="detail-section about-toolbox"
          id="toolbox"
          aria-labelledby="toolbox-heading"
        >
          <header className="section-heading">
            <div>
              <span className="section-label">
                <span>05</span> ENGINEERING TOOLBOX
              </span>
              <h2 id="toolbox-heading">
                Stuff I like <em>building with.</em>
              </h2>
            </div>
          </header>
          <div className="toolbox-columns">
            <div className="paper-note">
              <h3>INTERESTS</h3>
              <ul>
                {siteContent.skills.interests.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="paper-note">
              <h3>TECHNOLOGIES / TOOLS</h3>
              <ul className="toolbox-list">
                {siteContent.skills.strong.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
