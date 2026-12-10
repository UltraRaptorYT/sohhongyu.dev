import projectRecords from "../data/projects.json";

export type ProjectCategory =
  | "AI & automation"
  | "Games & events"
  | "Data & ML"
  | "Tools";

export type ArchiveProject = {
  id: string;
  name: string;
  year: number | null;
  category: ProjectCategory;
  description: string;
  detail?: string;
  tech: readonly string[];
  status?: string;
  github: string | null;
  website: string | null;
  image?: string;
  extraLinks?: readonly { label: string; href: string }[];
  featuredOrder?: number;
  homepageCategory?: string;
};

// Edit app/data/projects.json to add or update a project. Stable IDs back its
// archive anchor and popup link; see docs/content-sources.md for provenance.
const excludedFromPortfolio = new Set(["pickme", "mrd-2026"]);

// Keep the source records intact while leaving these builds out of the public portfolio.
export const archiveProjects = (projectRecords as ArchiveProject[]).filter(
  (project) => !excludedFromPortfolio.has(project.id),
);
