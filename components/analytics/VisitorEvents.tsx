"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackVisit } from "@/lib/visitor";

/**
 * Sends the anonymous visitor journey to our backend (lib/visitor.ts):
 * a page_view on every page, cta_click on "enquire" buttons, form_open when
 * the enquiry dialog opens and whatsapp_open on WhatsApp links.
 * Form steps and submits are sent by the enquiry form itself.
 *
 * Mounted once in the root layout, inside <Suspense> (it reads the pathname).
 */
let lastView = { path: "", at: 0 };

export function VisitorEvents() {
  const pathname = usePathname();

  useEffect(() => {
    // One view per page: React's dev mode runs effects twice.
    const now = Date.now();
    if (lastView.path === pathname && now - lastView.at < 1000) return;
    lastView = { path: pathname, at: now };
    trackVisit("page_view");
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a");
      if (!link) return;
      const label = (link.getAttribute("aria-label") || link.textContent || "").trim().replace(/\s+/g, " ");
      if (link.hasAttribute("data-enquiry")) {
        trackVisit("cta_click", { label });
      } else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(link.href)) {
        trackVisit("whatsapp_open", { label: label || "whatsapp link", now: true });
      }
    };
    const onOpen = () => trackVisit("form_open", { form: "modal" });

    document.addEventListener("click", onClick, true);
    window.addEventListener("enquiry:open", onOpen);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("enquiry:open", onOpen);
    };
  }, []);

  return null;
}
