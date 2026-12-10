import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArchiveProject } from "../lib/project-archive";
import { InkRays } from "./paper-details";
import { ProjectLibrary } from "./project-library";

const selectedIds = ["overcooked", "housecut", "larp", "cloudscape", "notebook", "cursortag", "airmouse", "greed-game", "path-of-xuanzang", "singen"];

export function ProjectShowcase({ projects }: { projects: readonly ArchiveProject[] }) {
  const byId = new Map(projects.map((project) => [project.id, project]));
  const selected = selectedIds.flatMap((id) => byId.get(id) ?? []);

  return (
    <section className="paper-selected-work" id="work" aria-labelledby="work-heading">
      <span className="anchor-alias" id="projects" />
      <span className="anchor-alias" id="ventures" />
      <span className="anchor-alias" id="build-loop" />
      <span className="anchor-alias" id="workshop" />
      <span className="anchor-alias" id="filmgram" />
      <header className="selected-work-heading">
        <h2 id="work-heading">Selected work <InkRays /></h2>
        <Link className="archive-highlight" href="/projects">View all projects <ArrowUpRight aria-hidden="true" /></Link>
      </header>
      {selectedIds.map((id) => <span className="anchor-alias" id={id} key={id} />)}
      <ProjectLibrary projects={selected} initialProjectId="overcooked" compact />
    </section>
  );
}
