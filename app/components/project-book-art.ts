import type { ArchiveProject } from "../lib/project-archive";

const projectArt: Record<string, number> = {
  overcooked: 0, housecut: 1, larp: 2, cloudscape: 3, notebook: 5,
  airmouse: 6, cursortag: 6, storyage: 7, "unicorn-adventure": 7,
  rubi: 8, aivy: 8, taskgoblin: 8, soenvirofri: 9, "jurassic-rush": 10,
  "agent-launchpad": 11, "greed-game": 11,
};
export function artFor(project: ArchiveProject) {
  return projectArt[project.id] ?? (project.category === "Games & events" ? 4 : project.category === "AI & automation" ? 1 : project.category === "Data & ML" ? 3 : 5);
}
export function colourFor(project: ArchiveProject) {
  return Array.from(project.id).reduce((value, character) => (value * 31 + character.charCodeAt(0)) % 5, 0);
}

