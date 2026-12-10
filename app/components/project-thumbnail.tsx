import Image from "next/image";
import Link from "next/link";
import type { ArchiveProject } from "../lib/project-archive";
import capturedPreviewImages from "../data/project-preview-images.json";

export const projectPreviewImages: Record<string, string> = {
  cursortag: "/project-media/cursortag.png",
  airmouse: "/project-media/airmouse.png",
  overcooked: "/project-media/overcooked.png",
  "greed-game": "/project-media/greed-game.png",
  "path-of-xuanzang": "/project-media/path-of-xuanzang.png",
  singen: "/project-media/singen.png",
  "shape-up": "/project-media/shape-up.png",
  "artificial-failure": "/project-media/artificial-failure.png",
  "cobra-duel": "/project-media/cobra-duel.png",
};

export function ProjectThumbnail({ project, className = "", onOpen }: { project: ArchiveProject; className?: string; onOpen?: () => void }) {
  const avoidWeakPreviews = project.id === "notebook" || project.id === "taskgoblin";
  const src = project.image ?? (avoidWeakPreviews ? undefined : capturedPreviewImages[project.id as keyof typeof capturedPreviewImages] ?? projectPreviewImages[project.id]);
  const initials = project.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("");

  return (
    <Link className={`project-thumbnail${className ? ` ${className}` : ""}${src ? " has-screenshot" : " is-title-card"}`} href={`/projects?project=${project.id}`} aria-label={`Preview ${project.name}`} onClick={onOpen ? (event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); onOpen(); } } : undefined}>
      {src ? <Image src={src} alt="" fill sizes={className.includes("clipping-visual") ? "(max-width: 580px) 90vw, (max-width: 1030px) 45vw, 300px" : "(max-width: 850px) 82px, 140px"} /> : <><span>{project.category}</span><strong>{initials}</strong></>}
      <span className="project-thumbnail-open" aria-hidden="true">↗</span>
    </Link>
  );
}
