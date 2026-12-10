import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getProjects, getServices } from "@/lib/cms";

/**
 * When each page's main content last changed (YYYY-MM-DD). Update the date
 * when you meaningfully change a page, so Google knows to recrawl it. Fixed
 * dates rather than "now", so the sitemap only reports real changes.
 */
const LAST_MODIFIED = {
  site: "2026-11-15",
  services: "2026-11-17", // flows, guides and FAQs
  work: "2026-11-15",
} as const;

const staticRoutes: { path: string; lastModified: string }[] = [
  { path: "", lastModified: LAST_MODIFIED.site },
  { path: "/work", lastModified: LAST_MODIFIED.work },
  { path: "/services", lastModified: LAST_MODIFIED.site },
  { path: "/why-us", lastModified: LAST_MODIFIED.site },
  { path: "/about", lastModified: LAST_MODIFIED.site },
  { path: "/contact", lastModified: LAST_MODIFIED.site },
  { path: "/privacy", lastModified: LAST_MODIFIED.site },
  { path: "/terms", lastModified: LAST_MODIFIED.site },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [serviceCategories, projects] = await Promise.all([getServices(), getProjects()]);
  const baseRoutes = staticRoutes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: "monthly" as const,
    priority: route.path === "" ? 1 : 0.7,
  }));

  const serviceRoutes = serviceCategories.map((category) => ({
    url: `${site.url}/services/${category.slug}`,
    lastModified: LAST_MODIFIED.services,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const workRoutes = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified: LAST_MODIFIED.work,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...baseRoutes, ...serviceRoutes, ...workRoutes];
}
