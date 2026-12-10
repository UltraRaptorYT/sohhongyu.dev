"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search, Clapperboard, Sparkles, Gamepad2, Wrench, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ArchiveProject } from "../lib/project-archive";
import { track } from "../lib/analytics";
import { ProjectThumbnail } from "./project-thumbnail";
import { ProjectBookDialog } from "./project-book-dialog";

type SearchState = { q?: string; category?: string; year?: string };

const categories = ["All", "AI & automation", "Games & events", "Tools", "Data & ML", "Useful systems"];
const validCategories = new Set(categories);
const categoryFrom = (value?: string) =>
  value && (validCategories.has(value) || value === "AI + creative") ? value : "All";

const matchesCategory = (project: ArchiveProject, category: string) => {
  if (category === "AI + creative") return project.category === "AI & automation";
  if (category === "Useful systems") return project.category === "Games & events" || project.category === "Tools";
  return category === "All" || project.category === category;
};

function matchesFilters(project: ArchiveProject, { q = "", category = "All", year = "All years" }: SearchState) {
  const text = [
    project.name, project.description, project.detail ?? "", project.tech.join(" "),
    project.category, project.year ?? "", project.status,
  ].join(" ").toLowerCase();
  return matchesCategory(project, category)
    && (year === "All years" || String(project.year ?? "Undated") === year)
    && text.includes(q.trim().toLowerCase());
}

export function ProjectIndex({
  projects,
  initialSearch = {},
}: {
  projects: readonly ArchiveProject[];
  initialSearch?: SearchState;
}) {
  const [query, setQuery] = useState(initialSearch.q ?? "");
  const [category, setCategory] = useState(categoryFrom(initialSearch.category));
  const [year, setYear] = useState(initialSearch.year ?? "All years");
  const [clearedForProject, setClearedForProject] = useState(false);
  const [openProject, setOpenProject] = useState<ArchiveProject | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  function openBook(project: ArchiveProject) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpenProject(project);
  }

  useEffect(() => {
    let frame = 0;
    const restore = () => {
      const url = new URL(window.location.href);
      const q = url.searchParams.get("q") ?? "";
      const category = categoryFrom(url.searchParams.get("category") ?? undefined);
      const year = url.searchParams.get("year") ?? "All years";
      const target = projects.find((project) => `#${project.id}` === url.hash);
      const requested = projects.find((project) => project.id === url.searchParams.get("project"));
      setOpenProject(requested ?? null);
      const clear = Boolean(target && !matchesFilters(target, { q, category, year }));
      setQuery(clear ? "" : q);
      setCategory(clear ? "All" : category);
      setYear(clear ? "All years" : year);
      setClearedForProject(clear);
      if (clear && target) {
        for (const filter of ["q", "category", "year"]) url.searchParams.delete(filter);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        frame = requestAnimationFrame(() => {
          const row = document.getElementById(target.id);
          row?.scrollIntoView();
          row?.focus({ preventScroll: true });
        });
      }
    };
    const initialFrame = requestAnimationFrame(restore);
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      cancelAnimationFrame(initialFrame);
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [projects]);

  const years = [...new Set(projects.flatMap((project) => project.year ? [project.year] : []))]
    .sort((a, b) => b - a);
  const visible = projects.filter((project) => matchesFilters(project, { q: query, category, year }));

  const syncUrl = useCallback((next: SearchState, addHistory = false) => {
    setClearedForProject(false);
    const url = new URL(window.location.href);
    for (const key of ["q", "category", "year"]) url.searchParams.delete(key);
    if (next.q?.trim()) url.searchParams.set("q", next.q.trim());
    if (next.category && next.category !== "All") url.searchParams.set("category", next.category);
    if (next.year && next.year !== "All years") url.searchParams.set("year", next.year);
    const target = projects.find((project) => `#${project.id}` === url.hash);
    if (target && !matchesFilters(target, next)) url.hash = "";
    const update = addHistory ? window.history.pushState : window.history.replaceState;
    update.call(window.history, null, "", url.pathname + url.search + url.hash);
  }, [projects]);

  function reset() {
    setQuery("");
    setCategory("All");
    setYear("All years");
    syncUrl({});
  }

  return (
    <section className="archive-browser" aria-label="Project catalogue">
      <div className="archive-control-sheet paper-note">
        <div className="archive-controls">
          <label className="archive-search">
            <span className="sr-only">Search the project archive</span>
            <Search aria-hidden="true" />
            <input
              type="search"
              placeholder="A project, tool, technology, or idea…"
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                setQuery(value);
                syncUrl({ q: value, category, year });
              }}
            />
          </label>
          <div className="archive-year">
            <span id="archive-year-label">YEAR</span>
            <Select
              value={year}
              onValueChange={(value) => {
                setYear(value);
                track("project_archive_year_selected", { year: value });
                syncUrl({ q: query, category, year: value }, true);
              }}
            >
              <SelectTrigger className="archive-year-trigger" aria-labelledby="archive-year-label"><SelectValue /></SelectTrigger>
              <SelectContent className="archive-year-menu" position="popper" align="start">
                <SelectItem value="All years">All years</SelectItem>
                {years.map((value) => <SelectItem key={value} value={String(value)}>{value}</SelectItem>)}
                {projects.some((project) => project.year === null) && <SelectItem value="Undated">Undated</SelectItem>}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="archive-filters" role="group" aria-label="Filter by project kind">
          {categories.map((value) => (
            <Button
              variant="outline"
              size="sm"
              type="button"
              key={value}
              aria-pressed={category === value}
              onClick={() => {
                setCategory(value);
                track("project_archive_category_selected", { category: value });
                syncUrl({ q: query, category: value, year }, true);
              }}
            >
              {value === "All" ? "All builds" : value}
            </Button>
          ))}
        </div>
      </div>
      <div className="archive-count">
        <p role="status"><strong>{String(visible.length).padStart(2, "0")}</strong> / {projects.length} records{clearedForProject && <span> · Filters cleared to show the linked project.</span>}</p>
        {(query || category !== "All" || year !== "All years") && (
          <button type="button" onClick={reset}>Clear filters <span aria-hidden="true">×</span></button>
        )}
      </div>
      <ol className="archive-list">
        {visible.map((project, index) => (
          <li key={project.id}>
            <article className="archive-record" id={project.id} tabIndex={-1} aria-labelledby={`archive-${project.id}`}>
              <span className="archive-record-year">{project.year ?? "—"}</span>
              <div className="archive-record-main">
                <div className="archive-record-heading">
                  <h2 id={`archive-${project.id}`}>
                    <button type="button" onClick={() => openBook(project)}>{project.name}</button>
                  </h2>
                  <span className="archive-record-category">{project.category}</span>
                </div>
                <p className="archive-record-summary">{project.description}</p>
                <button type="button" className="archive-record-open" onClick={() => openBook(project)}>Open project <span aria-hidden="true">↗</span></button>
              </div>
              <ProjectThumbnail project={project} onOpen={() => openBook(project)} />
              {(() => { const Doodle = [Clapperboard, Sparkles, Gamepad2, Wrench, BarChart3][index % 5]; return <Doodle className="archive-record-doodle" aria-hidden="true" strokeWidth={1.6} />; })()}
              <span className="archive-record-number" aria-hidden="true">/{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
            </article>
          </li>
        ))}
      </ol>
      {visible.length === 0 && (
        <div className="archive-empty">
          <h2>Nothing in this drawer.</h2>
          <p>Try another phrase, or start with the full collection.</p>
          <button type="button" onClick={reset}>Show all {projects.length} projects</button>
        </div>
      )}
      <ProjectBookDialog project={openProject} returnFocus={() => opener.current?.focus()} onClose={() => { setOpenProject(null); const url = new URL(window.location.href); if (url.searchParams.has("project")) { url.searchParams.delete("project"); window.history.replaceState(null, "", url.pathname + url.search + url.hash); } }} />
    </section>
  );
}
