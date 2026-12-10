"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogClose } from "@/components/ui/dialog";
import type { ArchiveProject } from "../lib/project-archive";
import { artFor, colourFor } from "./project-book-art";
import { BookDoodles, BrushUnderline } from "./paper-details";
import awards from "../data/awards.json";

export function ProjectBookDialog({ project, onClose, returnFocus }: { project: ArchiveProject | null; onClose: () => void; returnFocus: () => void }) {
  const projectAwards = awards.filter((award) => award.projectId === project?.id);
  return <Dialog open={Boolean(project)} onOpenChange={(open) => { if (!open) onClose(); }}>
    {project && <DialogContent className="archive-book-dialog project-library" showCloseButton={false} aria-describedby={undefined} onCloseAutoFocus={(event) => { event.preventDefault(); returnFocus(); }}>
      <div className="library-spread">
        <BookDoodles spacious={(project.description.length + (project.detail?.length ?? 0)) < 180 && project.tech.length < 5 && projectAwards.length === 0} />
        <div className="library-spread-top"><span>THE PROJECT SCRAPBOOK</span><DialogClose asChild><Button variant="outline">Close book <span aria-hidden="true">×</span></Button></DialogClose></div>
        <div className="library-spread-grid">
          <div className="library-leaf-copy">
            <p className="library-kicker">{project.category} / {project.year ?? "Undated"}</p>
            <DialogTitle asChild><h3>{project.name}<BrushUnderline className="book-title-underline" /></h3></DialogTitle>
            <p className="library-leaf-intro">{project.description}</p>
            {project.detail && project.detail !== project.description && <div className="library-story"><span>THE IDEA</span><p>{project.detail}</p></div>}
            {project.status && <p className="library-credit">{project.status}</p>}
            {projectAwards.length > 0 && <div className="library-awards"><span>FROM THE SCRAPBOOK</span>{projectAwards.map((award) => <p key={award.id}>{award.result} - {award.event}{award.year ? ` ${award.year}` : ""}</p>)}</div>}
            {project.tech.length > 0 && <div className="library-tech"><span>MADE WITH</span><div>{project.tech.map((item) => <span key={item}>{item}</span>)}</div></div>}
            <div className="library-leaf-actions">{project.website && <Button asChild variant="outline"><a href={project.website} target="_blank" rel="noreferrer">Visit project ↗</a></Button>}{project.github && <Button asChild variant="outline"><a href={project.github} target="_blank" rel="noreferrer">View code ↗</a></Button>}{project.extraLinks?.map((link) => <Button asChild variant="outline" key={link.href}><a href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a></Button>)}</div>
          </div>
          <div className="library-cover-wrap"><span className="paper-tape" aria-hidden="true" /><DialogClose asChild><button type="button" className={`library-detail-cover library-colour-${colourFor(project)} library-art-${artFor(project)}`} aria-label="Close book"><span>A PROJECT BY SOH HONG YU</span><strong>{project.name}</strong><span className="library-cover-art" /><span>{project.year ?? "UNDATED"} / PROJECT NOTES</span></button></DialogClose></div>
        </div>
      </div>
    </DialogContent>}
  </Dialog>;
}
