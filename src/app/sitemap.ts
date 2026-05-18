import type { MetadataRoute } from "next";

const base = "https://retzonegh.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services",
    "/solutions",
    "/about",
    "/projects",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const lastModified = new Date();

  return [
    ...routes.map((path) => ({
      url: `${base}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
  ];
}
