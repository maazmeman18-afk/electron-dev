// Website content from the Electron OS backend (Laravel, M09), cached with
// `use cache` and one cache tag per content type. Laravel calls
// POST /api/revalidate with the tag when content is published or edited
// (app/api/revalidate/route.ts).
//
// Fallback: when NEXT_PUBLIC_API_URL isn't set, or the API is down or returns
// something unusable, the local files are used (lib/projects.ts,
// lib/testimonials.ts, lib/services.ts, lib/content/*). Keep those files in
// step with the admin: they are what the site shows if the backend is away.
//
// API fields the site doesn't show yet are dropped here: project `results`,
// `image.alt`, `updatedAt`; testimonial `rating`; team `photo`.

import { cacheLife, cacheTag } from "next/cache";
import {
  projects as fileProjects,
  type GalleryImage,
  type Project,
  type ProjectPart,
} from "@/lib/projects";
import { testimonials as fileTestimonials, type Testimonial } from "@/lib/testimonials";
import { serviceCategories, serviceItemText, type ServiceCategory } from "@/lib/services";
import { serviceFlows, type ServiceFlow } from "@/lib/content/service-flows";
import { serviceGuides, type ServiceGuide } from "@/lib/content/service-guides";
import { teamMembers as fileTeam } from "@/lib/content/team";

/** Cache tags; Laravel sends the same names (App\Support\WebsiteContent::TAGS). */
export const CONTENT_TAGS = ["projects", "testimonials", "posts", "services", "faqs", "team"] as const;
export type ContentTag = (typeof CONTENT_TAGS)[number];

export type Service = ServiceCategory & {
  /** One line per item, keyed by item name. */
  itemText: Record<string, string>;
  flow?: ServiceFlow;
  guide?: ServiceGuide;
};

export type TeamMember = { name: string; role: string; bio: string; initials: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

/** GET /api/v1/{path} → `data`, or null when the API isn't usable. */
async function api(path: string): Promise<unknown> {
  if (!API_URL) return null;
  try {
    const res = await fetch(`${API_URL}/api/v1/${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { data?: unknown };
    return json.data ?? null;
  } catch (error) {
    console.warn(`[cms] ${path}: using local files (${(error as Error).message})`);
    return null;
  }
}

/**
 * Content from the API lives for hours (a safety net; publishing refreshes it
 * at once through the tag). File fallback lives minutes, so the API is tried
 * again soon after it comes back.
 */
function lifetime(fromApi: boolean) {
  if (fromApi) cacheLife("hours");
  else cacheLife("minutes");
}

// ------------------------------------------------------------------ helpers

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const optStr = (v: unknown): string | undefined => (typeof v === "string" && v !== "" ? v : undefined);
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const num = (v: unknown, fallback: number): number => (typeof v === "number" && v > 0 ? v : fallback);

// ----------------------------------------------------------------- projects

const VISUALS = ["store", "app", "crm", "site", "admin"] as const;
const GROUPS = ["Website", "Android app", "CRM", "Admin panel"] as const;

function toPart(v: unknown): ProjectPart | null {
  if (!isObj(v) || !str(v.title)) return null;
  const visual = VISUALS.find((x) => x === v.visual) ?? "site";
  const modules = strings(v.modules);
  const stats = strings(v.stats);
  return {
    title: str(v.title),
    headline: str(v.headline) || str(v.title),
    text: str(v.text),
    points: strings(v.points),
    visual,
    highlights: strings(v.highlights),
    ...(modules.length ? { modules } : {}),
    ...(stats.length ? { stats } : {}),
    ...(optStr(v.chart) ? { chart: optStr(v.chart) } : {}),
    ...(optStr(v.privateNote) ? { privateNote: optStr(v.privateNote) } : {}),
  };
}

function toGalleryImage(v: unknown): GalleryImage | null {
  if (!isObj(v) || !str(v.src)) return null;
  return {
    src: str(v.src),
    width: num(v.width, 1600),
    height: num(v.height, 900),
    alt: str(v.alt),
    caption: str(v.caption),
    group: GROUPS.find((g) => g === v.group) ?? "Website",
  };
}

function toProject(v: unknown): Project | null {
  if (!isObj(v) || !str(v.slug) || !str(v.title) || !isObj(v.image) || !str(v.image.src)) return null;
  const links = Array.isArray(v.links)
    ? v.links.filter(isObj).map((l) => ({ label: str(l.label), href: str(l.href) })).filter((l) => l.label && l.href)
    : [];
  const gallery = Array.isArray(v.gallery) ? v.gallery.map(toGalleryImage).filter((g) => g !== null) : [];
  return {
    slug: str(v.slug),
    title: str(v.title),
    type: str(v.type),
    description: str(v.description),
    tech: strings(v.tech),
    url: str(v.url),
    image: { src: str(v.image.src), width: num(v.image.width, 1600), height: num(v.image.height, 900) },
    featured: v.featured === true,
    client: str(v.client),
    industry: str(v.industry),
    locations: optStr(v.locations),
    summary: str(v.summary),
    deliverables: strings(v.deliverables),
    links,
    parts: Array.isArray(v.parts) ? v.parts.map(toPart).filter((p) => p !== null) : [],
    seo: strings(v.seo),
    gallery: gallery.length ? gallery : undefined,
    seoTitle: optStr(v.seoTitle),
    seoDescription: optStr(v.seoDescription),
  };
}

/** Published case studies, in admin order. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");
  const data = await api("projects");
  const list = Array.isArray(data) ? data.map(toProject).filter((p) => p !== null) : [];
  lifetime(list.length > 0);
  return list.length > 0 ? list : fileProjects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** The featured case study first, then the rest. */
export async function getShowcaseProjects(): Promise<{ featured: Project; others: Project[] }> {
  const list = await getProjects();
  const featured = list.find((p) => p.featured) ?? list[0];
  return { featured, others: list.filter((p) => p.slug !== featured.slug) };
}

// ------------------------------------------------------------- testimonials

function toTestimonial(v: unknown): Testimonial | null {
  if (!isObj(v) || !str(v.quote).trim() || !str(v.name) || !str(v.company)) return null;
  return {
    quote: str(v.quote),
    name: str(v.name),
    role: optStr(v.role),
    company: str(v.company),
    projectSlug: optStr(v.projectSlug),
    service: optStr(v.service),
  };
}

/** Client-approved testimonials with a quote (never drafts). */
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag("testimonials");
  const data = await api("testimonials");
  // An empty list from the API is a valid answer (nothing approved yet).
  const ok = Array.isArray(data);
  lifetime(ok);
  if (ok) return data.map(toTestimonial).filter((t) => t !== null);
  return fileTestimonials
    .filter((t) => t.quote.trim().length > 0)
    .map(({ quote, name, role, company, projectSlug, service }) => ({ quote, name, role, company, projectSlug, service }));
}

// ----------------------------------------------------------------- services

function toFlow(v: unknown): ServiceFlow | undefined {
  if (!isObj(v) || !str(v.heading) || !Array.isArray(v.steps) || !v.steps.length) return undefined;
  return v as unknown as ServiceFlow;
}

function toGuide(v: unknown): ServiceGuide | undefined {
  if (!isObj(v) || !isObj(v.compare) || !isObj(v.costFactors) || !Array.isArray(v.prepare)) return undefined;
  const faqs = Array.isArray(v.faqs)
    ? v.faqs.filter(isObj).map((f) => ({ q: str(f.q), a: str(f.a) })).filter((f) => f.q && f.a)
    : [];
  return { ...(v as unknown as ServiceGuide), faqs };
}

function toService(v: unknown): Service | null {
  if (!isObj(v) || !str(v.slug) || !str(v.title)) return null;
  const itemText = isObj(v.itemText)
    ? Object.fromEntries(Object.entries(v.itemText).filter((e): e is [string, string] => typeof e[1] === "string"))
    : {};
  return {
    slug: str(v.slug),
    title: str(v.title),
    seoTitle: str(v.seoTitle) || str(v.title),
    seoDescription: str(v.seoDescription) || str(v.description),
    description: str(v.description),
    items: strings(v.items),
    itemText,
    flow: toFlow(v.flow),
    guide: toGuide(v.guide),
  };
}

function fileServices(): Service[] {
  return serviceCategories.map((c) => ({
    ...c,
    itemText: Object.fromEntries(c.items.flatMap((i) => (serviceItemText[i] ? [[i, serviceItemText[i]]] : []))),
    flow: serviceFlows[c.slug],
    guide: serviceGuides[c.slug],
  }));
}

/** Service pages with their flow, guide and FAQs. */
export async function getServices(): Promise<Service[]> {
  "use cache";
  // FAQs are part of each service's guide, so a FAQ edit refreshes services.
  cacheTag("services", "faqs");
  const data = await api("services");
  const list = Array.isArray(data) ? data.map(toService).filter((s) => s !== null) : [];
  lifetime(list.length > 0);
  return list.length > 0 ? list : fileServices();
}

export async function getService(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((s) => s.slug === slug);
}

// --------------------------------------------------------------------- team

function toMember(v: unknown): TeamMember | null {
  if (!isObj(v) || !str(v.name)) return null;
  const name = str(v.name);
  const initials =
    str(v.initials) ||
    name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  return { name, role: str(v.role), bio: str(v.bio), initials };
}

/** The team on /about and in the site's structured data. */
export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheTag("team");
  const data = await api("team");
  const list = Array.isArray(data) ? data.map(toMember).filter((m) => m !== null) : [];
  lifetime(list.length > 0);
  return list.length > 0 ? list : fileTeam;
}
