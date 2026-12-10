import { getAttribution } from "@/lib/attribution";

/**
 * First-party visitor journey (backend module M10): small anonymous events
 * sent to the Laravel API (POST /api/v1/events), so a lead's page can show
 * "pages visited before enquiring" and the form funnel shows where people stop.
 *
 * Anonymous by design: a random id kept in localStorage for 30 days, the
 * path, and the campaign tags. Never a name, phone number or email.
 *
 * Browser only. Without NEXT_PUBLIC_API_URL nothing is sent. Events are
 * batched and sent with sendBeacon as text/plain (the API accepts that), so
 * there is no CORS preflight and nothing slows the page down.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const KEY = "ed_visitor";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_BATCH = 25; // the API refuses more per request
const FLUSH_DELAY_MS = 2000;

export type VisitorEventName =
  | "page_view"
  | "cta_click"
  | "form_open"
  | "form_step"
  | "form_submit"
  | "whatsapp_open";

type VisitorEvent = {
  name: VisitorEventName;
  path: string;
  at: string;
  step?: number;
  label?: string;
  form?: "page" | "modal";
  source?: string;
  medium?: string;
  campaign?: string;
};

let queue: VisitorEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let listening = false;

function randomId() {
  try {
    return crypto.randomUUID().replace(/-/g, "");
  } catch {
    return Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
  }
}

/** The anonymous visitor id, created on first use. Null when storage is blocked. */
export function getVisitorId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw) as { id?: string; at?: string };
      if (saved.id && saved.at && Date.now() - Date.parse(saved.at) < MAX_AGE_MS) return saved.id;
    }
    const id = randomId();
    window.localStorage.setItem(KEY, JSON.stringify({ id, at: new Date().toISOString() }));
    return id;
  } catch {
    return null;
  }
}

function flush() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (!API_URL || queue.length === 0) return;
  const visitorId = getVisitorId();
  if (!visitorId) {
    queue = [];
    return;
  }

  while (queue.length > 0) {
    const events = queue.splice(0, MAX_BATCH);
    const body = JSON.stringify({ visitor_id: visitorId, events });
    const url = `${API_URL}/api/v1/events`;
    try {
      const blob = new Blob([body], { type: "text/plain" });
      if (!navigator.sendBeacon?.(url, blob)) {
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Tracking must never break the page.
    }
  }
}

function listenForLeave() {
  if (listening) return;
  listening = true;
  // Send what's left when the tab is hidden or closed.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  window.addEventListener("pagehide", flush);
}

/** Queue one anonymous event. Sent in small batches, never awaited. */
export function trackVisit(
  name: VisitorEventName,
  details: { step?: number; label?: string; form?: "page" | "modal"; now?: boolean } = {}
) {
  if (!API_URL || typeof window === "undefined") return;
  const { now, ...rest } = details;
  const event: VisitorEvent = {
    name,
    path: window.location.pathname.slice(0, 500),
    at: new Date().toISOString(),
    ...rest,
  };
  if (rest.label) event.label = rest.label.slice(0, 200);
  if (name === "page_view") {
    const last = getAttribution()?.last;
    if (last) {
      event.source = last.source;
      event.medium = last.medium;
      event.campaign = last.campaign;
    }
  }
  queue.push(event);
  listenForLeave();
  if (now || queue.length >= MAX_BATCH) {
    flush();
  } else if (!timer) {
    timer = setTimeout(flush, FLUSH_DELAY_MS);
  }
}
