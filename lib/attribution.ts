/**
 * Remembers where a visitor came from, so an enquiry can say
 * "found us through Instagram, bio link, first page /work".
 *
 * Browser only. Stored in localStorage for 30 days:
 * - first touch: the visit that first brought them (never overwritten while valid)
 * - last touch: the most recent visit that came from somewhere (UTM or another site)
 * Later the same data is sent to the Laravel leads API.
 */

export type Touch = {
  source: string; // instagram, google, direct, …
  medium?: string; // social, organic, referral, cpc, …
  campaign?: string; // bio, story_gta, dm, …
  content?: string;
  term?: string;
  landing: string; // first page of that visit, e.g. "/work"
  referrer?: string; // host only, e.g. "l.instagram.com"
  at: string; // ISO date
};

export type Attribution = { first: Touch; last: Touch };

const KEY = "ed_attribution";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

/** Known referrer hosts → readable source and medium. */
const REFERRERS: [RegExp, string, string][] = [
  [/(^|\.)instagram\.com$/, "instagram", "social"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$/, "facebook", "social"],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, "linkedin", "social"],
  [/(^|\.)(x|twitter)\.com$|(^|\.)t\.co$/, "x", "social"],
  [/(^|\.)youtube\.com$/, "youtube", "social"],
  [/(^|\.)whatsapp\.com$|(^|\.)wa\.me$/, "whatsapp", "social"],
  [/(^|\.)gemini\.google\.com$/, "gemini", "ai"], // before the general Google rule
  [/(^|\.)google\.[a-z.]+$/, "google", "organic"],
  [/(^|\.)bing\.com$/, "bing", "organic"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo", "organic"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "chatgpt", "ai"],
  [/(^|\.)perplexity\.ai$/, "perplexity", "ai"],
];

function clean(value: string | null, max = 80) {
  const v = value?.trim().toLowerCase().slice(0, max);
  return v ? v : undefined;
}

function read(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Attribution;
    if (!data?.first?.at || Date.now() - Date.parse(data.first.at) > MAX_AGE_MS) return null;
    return data;
  } catch {
    return null;
  }
}

function write(data: Attribution) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Private mode or storage blocked: tracking is optional, carry on.
  }
}

/** Works out this visit's source from the URL and referrer. */
function currentTouch(): Touch | null {
  const url = new URL(window.location.href);
  const p = url.searchParams;
  const landing = url.pathname;
  const at = new Date().toISOString();

  let refHost: string | undefined;
  try {
    refHost = document.referrer ? new URL(document.referrer).hostname : undefined;
  } catch {
    refHost = undefined;
  }
  const internal = refHost === url.hostname || refHost?.endsWith("electrondevelopers.com");

  const utmSource = clean(p.get("utm_source"));
  if (utmSource) {
    return {
      source: utmSource,
      medium: clean(p.get("utm_medium")),
      campaign: clean(p.get("utm_campaign")),
      content: clean(p.get("utm_content")),
      term: clean(p.get("utm_term")),
      landing,
      referrer: internal ? undefined : refHost,
      at,
    };
  }
  if (p.get("gclid")) return { source: "google", medium: "cpc", landing, at };
  if (p.get("fbclid")) return { source: "facebook", medium: "social", landing, referrer: refHost, at };

  if (refHost && !internal) {
    const match = REFERRERS.find(([re]) => re.test(refHost));
    return {
      source: match ? match[1] : refHost.replace(/^www\./, ""),
      medium: match ? match[2] : "referral",
      landing,
      referrer: refHost,
      at,
    };
  }
  return null; // direct visit or a page change inside the site
}

/** True when two touches are the same source (ignores the time). */
export function sameTouch(a: Touch, b: Touch) {
  return (
    a.source === b.source &&
    a.medium === b.medium &&
    a.campaign === b.campaign &&
    a.content === b.content &&
    a.landing === b.landing
  );
}

/** Call once per page load. Saves first and last touch. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const touch = currentTouch();
  const saved = read();
  if (!saved) {
    const first = touch ?? { source: "direct", landing: window.location.pathname, at: new Date().toISOString() };
    write({ first, last: first });
    return;
  }
  // A reload of the same tagged link isn't a new visit source.
  if (touch && !sameTouch(touch, saved.last)) write({ first: saved.first, last: touch });
}

export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  return read();
}

/** One short line for the WhatsApp/email message, e.g. "instagram / social / bio · first page /work". */
export function describeTouch(t: Touch) {
  const parts = [t.source, t.medium, t.campaign].filter(Boolean).join(" / ");
  return `${parts} · first page ${t.landing}`;
}
