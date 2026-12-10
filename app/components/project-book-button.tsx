"use client";

import { useRef, useState } from "react";
import type { ArchiveProject } from "../lib/project-archive";
import { ProjectBookDialog } from "./project-book-dialog";

export function ProjectBookButton({ project, label = "View project", className = "event-build-open" }: { project: ArchiveProject; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return <>
    <button ref={button} type="button" className={className} onClick={() => setOpen(true)}>{label} <span aria-hidden="true">↗</span></button>
    <ProjectBookDialog project={open ? project : null} onClose={() => setOpen(false)} returnFocus={() => button.current?.focus()} />
  </>;
}
