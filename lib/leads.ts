import { getAttribution } from "@/lib/attribution";
import { getVisitorId } from "@/lib/visitor";

/**
 * Sends an enquiry to the Laravel backend (POST /api/v1/leads), so every
 * lead is saved even if the visitor never presses Send in WhatsApp.
 *
 * Browser only. Never awaited by the form: WhatsApp must open straight away
 * (waiting would trigger the pop-up blocker) and an API problem must never
 * stop the visitor. Without NEXT_PUBLIC_API_URL nothing is sent.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  brand: string;
  lookingFor: string[];
  about: string;
  stage: string;
  budget: string;
  hasWebsite: "" | "Yes" | "No";
  website: string;
  foundUs: string;
  form: "page" | "modal";
  turnstileToken?: string;
  honeypot?: string;
};

export function sendLead(lead: LeadInput) {
  if (!API_URL || typeof window === "undefined") return;

  const body = {
    name: lead.name.trim(),
    phone: lead.phone.trim(),
    email: lead.email.trim(),
    brand: lead.brand.trim(),
    looking_for: lead.lookingFor,
    about: lead.about.trim(),
    stage: lead.stage,
    budget: lead.budget || null,
    has_website: lead.hasWebsite === "Yes",
    website_url: lead.hasWebsite === "Yes" ? lead.website.trim() || null : null,
    found_us: lead.foundUs || null,
    attribution: getAttribution(),
    form: lead.form,
    page_url: window.location.pathname,
    // Links the anonymous pages visited before enquiring (lib/visitor.ts).
    visitor_id: getVisitorId(),
    turnstile_token: lead.turnstileToken || null,
    company_website: lead.honeypot ?? "",
  };

  try {
    fetch(`${API_URL}/api/v1/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      // Lets the request finish even if the tab is left for WhatsApp.
      keepalive: true,
    }).catch(() => {
      // Offline or API down: the WhatsApp message still carries everything.
    });
  } catch {
    // Very old browsers: same as above.
  }
}
