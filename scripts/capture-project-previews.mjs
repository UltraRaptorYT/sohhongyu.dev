import { chromium } from "playwright";
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const projects = JSON.parse(await readFile(path.join(projectRoot, "app/data/projects.json"), "utf8"));
const outputDir = path.join(projectRoot, "public/project-media/archive");
const excluded = new Set(["pickme", "mrd-2026", "notebook", "taskgoblin"]);
const candidates = projects.filter((project) => project.website && !excluded.has(project.id));
const previews = {};
const browser = await chromium.launch({ headless: true });
let cursor = 0;

async function worker() {
  while (cursor < candidates.length) {
    const project = candidates[cursor++];
    const page = await browser.newPage({ viewport: { width: 1200, height: 780 }, deviceScaleFactor: 1 });
    try {
      const response = await page.goto(project.website, { waitUntil: "domcontentloaded", timeout: 8_000 });
      if (response && response.status() >= 400) {
        console.log(`${project.id}: skipped (${response.status()})`);
        continue;
      }
      await page.waitForTimeout(1100);
      const filename = `${project.id}.jpg`;
      await page.screenshot({ path: path.join(outputDir, filename), type: "jpeg", quality: 68 });
      previews[project.id] = `/project-media/archive/${filename}`;
      console.log(`${project.id}: ${response?.status() ?? "loaded"}`);
    } catch (error) {
      console.log(`${project.id}: skipped (${error.message})`);
    } finally {
      await page.close();
    }
  }
}

await mkdir(outputDir, { recursive: true });
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
const usedFiles = new Set(Object.keys(previews).map((id) => `${id}.jpg`));
for (const file of await readdir(outputDir)) {
  if (!usedFiles.has(file)) await unlink(path.join(outputDir, file));
}
await writeFile(
  path.join(projectRoot, "app/data/project-preview-images.json"),
  `${JSON.stringify(previews, null, 2)}\n`,
);
console.log(`Saved ${Object.keys(previews).length} project previews.`);
