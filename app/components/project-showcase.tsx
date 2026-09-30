"use client";

import { useState, type ReactNode } from "react";
import { track } from "../lib/analytics";
import { GraphArt, FilmArt, NotebookArt, PickMeArt } from "./project-art";
import { Icon } from "./icons";

type FeaturedProject = {
  id: string;
  name: string;
  category: string;
  status?: string;
  one_liner: string;
  description?: string;
  highlight?: string;
  tags?: string[];
  tech?: string[];
  github?: string | null;
  website?: string | null;
};

const filters = ["Everything", "AI + creative", "Useful systems"] as const;

const art: Record<string, ReactNode> = {
  filmgram: <FilmArt />,
  notebook: <NotebookArt />,
  pickme: <PickMeArt />,
  larp: <GraphArt />,
};

export function ProjectShowcase({ projects }: { projects: FeaturedProject[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Everything");
  const visible =
    filter === "Everything"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="folio-section work-section" id="work">
      <div className="folio-section-heading">
        <div>
          <p className="folio-label">01 / Selected builds</p>
          <h2>Curiosity, made useful.</h2>
        </div>
        <p className="folio-section-note">
          Small annoyances. Big rabbit holes. A few things that escaped the
          weekend.
        </p>
      </div>

      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                track("portfolio_project_filter_changed", {
                  filter: item.toLowerCase().replaceAll(" ", "_"),
                });
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <span>{String(visible.length).padStart(2, "0")} BUILDS</span>
      </div>

      <div className="work-grid" aria-live="polite">
        {visible.map((project, index) => (
          <article
            className={`work-card ${index === 0 && filter === "Everything" ? "work-card-featured" : ""}`}
            key={project.id}
          >
            <div className={`work-art work-art-${project.id}`}>
              <span className="work-art-index">
                {project.id.toUpperCase()} / 0{projects.indexOf(project) + 1}
              </span>
              {project.status === "current" && (
                <span className="work-live">
                  <i /> In progress
                </span>
              )}
              <div className="work-artwork" aria-hidden="true">
                {art[project.id] ?? (
                  <div className="work-glyph">
                    {project.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              {project.highlight && project.status !== "current" && (
                <span className="work-highlight">{project.highlight}</span>
              )}
            </div>
            <div className="work-copy">
              <div className="work-title-line">
                <div>
                  <p className="work-category">{project.category}</p>
                  <h3>{project.name}</h3>
                </div>
                <span className="work-number">
                  {String(projects.indexOf(project) + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="work-description">
                {project.description ?? project.one_liner}
              </p>
              <div className="work-bottom">
                <div className="work-tags">
                  {(project.tech ?? project.tags ?? [])
                    .slice(0, 4)
                    .map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                </div>
                {(project.website || project.github) && (
                  <a
                    className="work-link"
                    href={project.website || project.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name}`}
                  >
                    <Icon name="arrow" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <a className="archive-link" href="/projects">
        <span>There are more builds in the archive.</span>
        <span>
          Browse all projects <Icon name="arrow" />
        </span>
      </a>
    </section>
  );
}
