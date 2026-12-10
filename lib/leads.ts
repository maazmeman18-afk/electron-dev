import { getAttribution } from "@/lib/attribution";
import { getVisitorId } from "@/lib/visitor";

/**
 * Sends an enquiry to the Laravel backend (POST /api/v1/leads) and says
 * whether it was saved. The form shows "thank you" only on true; otherwise
 * it asks the visitor to send their answers on WhatsApp or by email.
 *
 * Browser only. Never throws.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const TIMEOUT_MS = 15000;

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

export async function sendLead(lead: LeadInput): Promise<boolean> {
  if (!API_URL || typeof window === "undefined") return false;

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
    const res = await fetch(`${API_URL}/api/v1/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      // Lets the request finish even if the tab is closed.
      keepalive: true,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    return false; // Offline, API down or too slow.
  }
}
