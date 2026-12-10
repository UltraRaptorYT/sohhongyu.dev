const projectArtifactPreviews: Record<string, string> = {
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

export function hasProjectArtifact(id: string) {
  return Object.hasOwn(projectArtifactPreviews, id);
}

export function getProjectArtifactPreview(id: string) {
  return projectArtifactPreviews[id];
}
