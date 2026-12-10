"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clapperboard, FileSearch, CloudCog } from "lucide-react";
import { Button } from "@/components/ui/button";

type Book = { id: string; name: string; year: number | null; description: string; proof?: string; tech: readonly string[] };
const icons = [BookOpen, Clapperboard, FileSearch, CloudCog];

export function ProjectBookshelf({ projects }: { projects: Book[] }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id);
  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];
  if (!selected) return null;
  const selectedIndex = projects.indexOf(selected);
  const CoverIcon = icons[selectedIndex % icons.length];

  return (
    <div className="project-bookshelf" aria-label="Featured project books">
      <p className="bookshelf-hint">PICK A BOOK / EXPLORE THE BUILDS</p>
      <div className="bookshelf-layout">
        <div className="bookshelf-books" role="group" aria-label="Choose a featured project">
          {projects.map((project, index) => (
            <Button key={project.id} type="button" variant="ghost" className={`book-spine book-colour-${index}`} aria-pressed={selected.id === project.id} onClick={() => setSelectedId(project.id)}>
              <span className="book-spine-number">0{index + 1}</span>
              <span className="book-spine-title">{project.name}</span>
              <span className="book-spine-year">{project.year}</span>
            </Button>
          ))}
        </div>
        <article className="book-open" aria-live="polite" key={selected.id}>
          <div className={`book-cover book-colour-${selectedIndex}`} aria-hidden="true">
            <span>PROJECT / 0{selectedIndex + 1}</span>
            <CoverIcon strokeWidth={1.3} />
            <strong>{selected.name}</strong>
            <small>{selected.year} · FIELD NOTES</small>
          </div>
          <div className="book-page">
            <span className="book-page-label">SELECTED WORK / 0{selectedIndex + 1}</span>
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
            {selected.proof && <p className="book-proof">{selected.proof}</p>}
            <ul className="clipping-tags" aria-label="Technologies">{selected.tech.map((item) => <li key={item}>{item}</li>)}</ul>
            <Button asChild className="ink-button book-open-link"><Link href={`/projects?project=${selected.id}`}>Open project <ArrowUpRight aria-hidden="true" /></Link></Button>
          </div>
        </article>
      </div>
    </div>
  );
}
