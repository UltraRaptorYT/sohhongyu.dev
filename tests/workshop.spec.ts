import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { archiveProjects } from "../app/lib/project-archive";

test("homepage introduces Hong Yu and opens the selected project cases", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Soh Hong Yu");
  const mascot = page.getByRole("button", { name: "Make UltraRaptor react" });
  await expect.poll(() => mascot.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await mascot.focus();
  await page.keyboard.press("Enter");
  await expect(mascot).toHaveAttribute("data-reacting", "true");

  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page).toHaveURL(/#work$/);
  const work = page.getByRole("region", { name: "Selected work" });
  await expect(work.getByRole("article")).toHaveCount(4);
  await expect(work.getByText("Concept diagram")).toHaveCount(3);
  await work.getByRole("link", { name: "Overcooked IRL", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/overcooked$/);
  await expect(page.locator("main")).toContainText("80+");
  await page.getByRole("link", { name: "Return to this record in the index" }).click();
  await expect(page).toHaveURL(/\/projects#overcooked$/);
  await expect(page.locator("#overcooked")).toBeInViewport();
  for (const [slug, stage] of [["housecut", "Narration"], ["larp", "Dependencies"], ["cloudscape", "Policy scan"]]) {
    await page.goto(`/projects/${slug}`);
    const workflow = page.getByRole("list", { name: "Workflow" });
    await expect(workflow.getByText(stage, { exact: true })).toBeVisible();
    await expect(page.getByText("Concept diagram", { exact: true })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("search supports keyboard navigation, an empty result and focus restoration", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open project and site search" });
  await trigger.focus();
  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("nothingmatches123");
  await expect(page.getByRole("option")).toHaveCount(0);
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toBeFocused();
  await input.press("Escape");
  await expect(trigger).toBeFocused();

  await trigger.click();
  await input.fill("enchanted notebook");
  await expect(page.getByRole("option")).toHaveCount(1);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/projects\/notebook$/);
});

test("homepage reflows, honours reduced motion and supports mobile navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}px`).toBeLessThanOrEqual(width);
  }
  await expect(page.locator("#build-loop ol li")).toHaveCount(4);
  await page.getByRole("button", { name: "Make UltraRaptor react" }).click();
  await expect(page.locator(".mascot-sticker img")).toHaveCSS("animation-name", "none");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("link", { name: "About & Resume", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await menu.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.getByRole("link", { name: "sohhongyu@gmail.com" })).toHaveAttribute("href", "mailto:sohhongyu@gmail.com");
  await expect(page).toHaveURL(/#contact$/);
  await expect(menu).toHaveCount(0);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toHaveAttribute("aria-pressed", "true");
});

test("content and project links remain available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#work")).toContainText("HouseCut");
  await page.getByRole("link", { name: "View all projects" }).click();
  await expect(page.locator(".archive-record")).toHaveCount(archiveProjects.length);
  await expect(page.locator("#dr-go")).toBeVisible();
  await context.close();
});

test("archive search, filters and deep links retain all public records", async ({ page }) => {
  await page.goto("/projects?q=singen#overcooked");
  const rows = page.locator(".archive-record");
  await expect(rows).toHaveCount(archiveProjects.length);
  await expect(page.locator("#overcooked")).toBeInViewport();
  await expect(page.getByRole("status")).toContainText("Filters cleared to show the linked project.");
  const search = page.getByRole("searchbox", { name: "Search the project archive" });
  await search.fill("Whisper");
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText("Live WebGPU Transcription");
  await expect(page).toHaveURL(/q=Whisper/);
  await expect(page).not.toHaveURL(/#overcooked$/);
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("combobox", { name: "Year" }).selectOption("Undated");
  await expect(rows).toHaveCount(3);
  await expect(rows.last()).toContainText("RUBI Chatbot");
  await search.fill("nothing matches this");
  await expect(page.getByRole("heading", { name: "Nothing in this drawer." })).toBeVisible();
  await page.getByRole("button", { name: /Show all .* projects/ }).click();
  await expect(rows).toHaveCount(archiveProjects.length);

  for (const [slug, name, href] of [
    ["taskgoblin", "Telegram bot", "https://t.me/taskgoblin_launch_bot"],
    ["unicorn-adventure", "Watch demo", "https://youtu.be/1NT2MHYKP7Q"],
    ["medipill", "Admin console", "https://ultraraptoryt.github.io/SIP-Medication/"],
  ]) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole("link", { name: new RegExp(name, "i") })).toHaveAttribute("href", href);
  }
});

test("resume endpoints return the titled PDF with the correct dispositions", async ({ page, request }) => {
  const document = await readFile(join(process.cwd(), "app/resume/SohHongYu_Resume_title.pdf"));
  await page.goto("/resume");
  await expect(page.getByRole("link", { name: "Open PDF" })).toHaveAttribute("href", "/resume/document");
  for (const [path, disposition] of [["/resume/download", "attachment"], ["/resume/document", "inline"]]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect(response.headers()["content-disposition"]).toContain(disposition);
    expect(await response.body()).toEqual(document);
  }
});

test("social image, icons and manifest resolve", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /https:\/\/sohhongyu\.dev\/?$/);
  const og = await request.get("/opengraph-image");
  expect(og.ok()).toBe(true);
  expect(await sharp(await og.body()).metadata()).toMatchObject({ format: "png", width: 1200, height: 630 });
  const manifest = await request.get("/site.webmanifest");
  expect(manifest.ok()).toBe(true);
  expect(await manifest.json()).toMatchObject({ short_name: "Soh Hong Yu", theme_color: "#f8eedc" });
  for (const path of ["/favicon.ico", "/favicon-16x16.png", "/favicon-32x32.png", "/apple-touch-icon.png", "/android-chrome-192x192.png", "/android-chrome-512x512.png", "/avatar.webp"]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    expect(response.headers()["content-type"], path).toMatch(/^image\//);
  }
});

test("interior routes remain readable on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/projects", "/projects/larp", "/about", "/resume", "/booth", "/demo"]) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBe(true);
    await expect(page.getByRole("heading", { level: 1 }), path).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(390);
  }
  const notFound = await page.goto("/projects/missing-case");
  expect(notFound?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("booth retains its six builds, reel links and indexing exclusions", async ({ page, request }) => {
  await page.route("https://www.instagram.com/reel/**", (route) => route.fulfill({ body: "Instagram reel" }));
  await page.goto("/booth");
  await expect(page.locator(".booth-record")).toHaveCount(6);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex,\s*nofollow/);
  for (const id of ["DJk4E4DT5CR", "DKOyaWfpNL3"]) {
    await expect(page.locator(`a[href="https://www.instagram.com/reel/${id}/"]`)).toBeAttached();
  }
  const reels = page.locator("#in-action iframe");
  await expect(reels).toHaveCount(2);
  await expect(reels.nth(0)).toHaveAttribute("src", "https://www.instagram.com/reel/DJk4E4DT5CR/embed/");
  await expect(reels.nth(1)).toHaveAttribute("src", "https://www.instagram.com/reel/DKOyaWfpNL3/embed/");
  await expect(reels.nth(0)).toHaveAttribute("loading", "eager");
  await expect(reels.nth(1)).toHaveAttribute("loading", "eager");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain("/booth");
});
