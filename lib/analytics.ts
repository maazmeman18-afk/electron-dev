/**
 * Send a Google Analytics 4 event (through Tag Manager). Does nothing when it isn't loaded
 * (not on electrondevelopers.com, blocked by the browser, or not yet loaded).
 * Never send personal details (name, phone, email) to GA.
 */
type Gtag = (command: "event", name: string, params?: Record<string, string | number | undefined>) => void;

export function trackEvent(name: string, params?: Record<string, string | number | undefined>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  try {
    gtag?.("event", name, params);
  } catch {
    // Analytics must never break the page.
  }
}
