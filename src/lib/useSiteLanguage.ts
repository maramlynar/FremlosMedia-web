"use client";

import { useSyncExternalStore } from "react";

export type SiteLanguage = "cs" | "en" | "de";

// The homepage language switch sets <html lang>; everything outside that
// page (cookie bar, footer) follows it from there.
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

function getSnapshot(): SiteLanguage {
  const { lang } = document.documentElement;
  return lang === "en" || lang === "de" ? lang : "cs";
}

export function useSiteLanguage(): SiteLanguage {
  return useSyncExternalStore(subscribe, getSnapshot, () => "cs");
}
