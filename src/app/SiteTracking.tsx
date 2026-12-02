"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getConsent, logConsent, subscribeConsent } from "@/lib/consent";
import { applyConsent, canStart, track, trackPageChange } from "@/lib/tracking";

// Starts the allowed tools and measures clicks, form starts and views.
// Sent inquiries are measured in the forms, after the server confirms them.
export function SiteTracking() {
  const pathname = usePathname() ?? "";
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

  useEffect(() => {
    applyConsent();
  }, [consent]);

  useEffect(() => {
    // Retries a choice that could not be saved to the consent log earlier.
    void logConsent();
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("click_phone");
      else if (href.startsWith("mailto:")) track("click_email");
      else if (href.startsWith("#poptat-")) track("select_package", { service: href.slice("#poptat-".length) });
      else if (href.startsWith("https://cal.com/kukin-studio/")) track("select_package", { service: "pronajem-kalendar" });
    };
    // Capture phase: runs even when another handler stops the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Saving the same choice again must not count the page a second time.
  const consentKey = consent && canStart(consent) ? `${consent.analytics}-${consent.marketing}` : "";

  useEffect(() => {
    if (!consentKey) return;

    trackPageChange(pathname);
    if (pathname.startsWith("/case-study/")) {
      track("view_case_study", { content_name: pathname.slice("/case-study/".length) });
    }

    const startedForms = new Set<string>();
    // A form counts as started at the first change, not just a click into it.
    const onInput = (event: Event) => {
      const form = (event.target as Element | null)?.closest?.("form[data-track-form]");
      const id = form?.getAttribute("data-track-form");
      if (!id || startedForms.has(id)) return;
      startedForms.add(id);
      track("form_start", { form_id: id });
    };
    document.addEventListener("input", onInput);

    const pricing = document.getElementById("cenik");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track("view_pricing", { content_name: "cenik-studio" });
      observer.disconnect();
    });
    if (pricing) observer.observe(pricing);

    return () => {
      document.removeEventListener("input", onInput);
      observer.disconnect();
    };
  }, [consentKey, pathname]);

  return null;
}
