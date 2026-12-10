import { archiveProjects } from "./project-archive";

const projectNames = archiveProjects.map((project) => {
  const name = project.name.replace(/[!?]+$/, "");
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    project,
    pattern: new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, "iu"),
  };
});

export function mentionedProjects(text: string) {
  return projectNames
    .map(({ project, pattern }) => ({ project, position: text.search(pattern) }))
    .filter(({ position }) => position >= 0)
    .sort((a, b) => a.position - b.position)
    .map(({ project }) => project);
}
