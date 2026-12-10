import Image from "next/image";
import Link from "next/link";
import type { ArchiveProject } from "../lib/project-archive";
import { archiveProjects } from "../lib/project-archive";
import { getProjectArtifactPreview } from "../lib/project-artifacts";

export function ProjectArtifact({ project }: { project: ArchiveProject }) {
  const src = project.image ?? getProjectArtifactPreview(project.id);
  if (!src) return null;

  return (
    <figure
      className="project-artifact project-preview"
      data-project={project.id}
    >
      <div className="project-preview-image">
        <Image
          src={src}
          alt={`${project.name} project preview`}
          fill
          sizes="(max-width: 760px) 90vw, (max-width: 1360px) 46vw, 610px"
        />
      </div>
      <figcaption className="artifact-caption">Project screenshot</figcaption>
    </figure>
  );
}

export function RelatedProjectLinks({ project }: { project: ArchiveProject }) {
  const relatedIds: Record<string, string[]> = {
    housecut: ["singen"],
    singen: ["housecut"],
    "greed-game": ["overcooked"],
    overcooked: ["greed-game"],
    cloudscape: ["larp"],
    larp: ["cloudscape"],
    notebook: ["journalink"],
  };
  const related = (relatedIds[project.id] ?? [])
    .map((id) => archiveProjects.find((entry) => entry.id === id))
    .filter((entry): entry is ArchiveProject => Boolean(entry));
  if (!related.length) return null;

  return (
    <nav className="related-projects" aria-label="Related projects">
      <span>RELATED PROJECTS</span>
      {related.map((entry) => (
        <Link key={entry.id} href={`/projects?project=${entry.id}`}>
          {entry.name} ↗
        </Link>
      ))}
    </nav>
  );
}
