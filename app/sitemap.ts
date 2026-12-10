import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: "https://sohhongyu.dev", changeFrequency: "monthly", priority: 1 },
    {
      url: "https://sohhongyu.dev/projects",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
  pages.push(
    { url: "https://sohhongyu.dev/about", changeFrequency: "monthly", priority: 0.7 },
  );
  return pages;
}
