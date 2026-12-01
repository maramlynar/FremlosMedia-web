// Measurement: GA4, Google Ads, Microsoft Clarity and Meta Pixel.
//
// - A tool loads only after consent to its purpose, and only if its ID is set.
//   Clarity needs both analytics and marketing, because Microsoft also uses
//   its data for advertising.
// - On the live site, tools also wait until the consent log has saved the
//   choice. No proof of consent means no measurement.
// - Real tools run only on the live domain. Elsewhere (localhost, Vercel
//   previews) events go to window.__kukinTracking, so they can be tested
//   without sending anything.
// - Events never carry names, e-mails, phone numbers or message texts.

import { clearDisallowedCookies, getConsent, type ConsentChoice, type StoredConsent } from "./consent";

// These IDs are public (visible in every page), so they are not secrets.
const IDS = {
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "G-9B808P3XWV",
  ads: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  adsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID ?? "zmaxudu7rr",
  // Used only for KUKIN (confirmed by the owners on 1 December 2026).
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1460936712229185",
};

const LIVE_HOST = "www.kukinmedia.cz";

type Params = Record<string, string>;
type QueueFunction = ((...args: unknown[]) => void) & { q?: unknown[] };
type MetaFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
  allowDuplicatePageViews?: boolean;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: QueueFunction;
    fbq?: MetaFunction;
    _fbq?: MetaFunction;
    __kukinTracking?: Array<{ tool: string; event: string; params?: Params }>;
  }
}

export type TrackEvent =
  | "generate_lead"
  | "click_phone"
  | "click_email"
  | "select_package"
  | "form_start"
  | "view_pricing"
  | "view_case_study";

const META_EVENTS: Partial<Record<TrackEvent, { name: string; custom?: boolean }>> = {
  generate_lead: { name: "Lead" },
  click_phone: { name: "Contact" },
  click_email: { name: "Contact" },
  select_package: { name: "SelectPackage", custom: true },
  view_pricing: { name: "ViewContent" },
  view_case_study: { name: "ViewContent" },
};

const isLive = () => window.location.hostname === LIVE_HOST;

function record(tool: string, event: string, params?: Params) {
  (window.__kukinTracking ??= []).push({ tool, event, params });
}

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

const loaded = new Set<string>();
function once(tool: string, start: () => void) {
  if (loaded.has(tool)) return;
  loaded.add(tool);
  if (isLive()) start();
  else record(tool, "load");
}

const granted = (value: boolean) => (value ? "granted" : "denied");

function googleConsent(choice: ConsentChoice) {
  return {
    analytics_storage: granted(choice.analytics),
    ad_storage: granted(choice.marketing),
    ad_user_data: granted(choice.marketing),
    ad_personalization: granted(choice.marketing),
  };
}

function startGoogle(id: string, choice: ConsentChoice) {
  if (window.gtag) {
    window.gtag("consent", "update", googleConsent(choice));
  } else {
    window.dataLayer = window.dataLayer ?? [];
    // Google's tag reads the `arguments` object itself, not an array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    // Consent Mode v2: the default must come before any other command. This
    // runs only after the visitor has chosen, so the default is that choice.
    // With "denied" first and an update after it, the first page_view was
    // still sent as denied and never appeared in GA4.
    window.gtag("consent", "default", googleConsent(choice));
    window.gtag("js", new Date());
    addScript(`https://www.googletagmanager.com/gtag/js?id=${id}`);
  }
}

function startClarity() {
  const queue: QueueFunction = (...args) => {
    (queue.q = queue.q ?? []).push(args);
  };
  window.clarity = window.clarity ?? queue;
  addScript(`https://www.clarity.ms/tag/${IDS.clarity}`);
}

function startMeta() {
  if (!window.fbq) {
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    }) as MetaFunction;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    // Meta would count every address change as a page view, even "#poptat-…"
    // after a click on a package. trackPageChange() counts only real pages.
    fbq.disablePushState = true;
    // Without this, Meta drops every page view after the first one.
    fbq.allowDuplicatePageViews = true;
    window.fbq = fbq;
    window._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
  // No automatic collection of button texts, page details or form data. The
  // pixel's own settings at Meta turn this on. The call with an ID only opts
  // that pixel out of a group of features; the one without it is the global
  // switch Meta's script checks before collecting anything automatically.
  window.fbq("set", "autoConfig", false);
  window.fbq("set", "autoConfig", false, IDS.meta);
  window.fbq("init", IDS.meta);
  window.fbq("track", "PageView");
}

let metaPage = "";

/** Meta page view after moving to another page without a full reload. GA4
 * does this itself. The first page is counted when the pixel starts. */
export function trackPageChange(path: string) {
  if (!loaded.has("meta") || path === metaPage) return;
  metaPage = path;
  if (isLive()) window.fbq?.("track", "PageView");
  else record("meta", "PageView", { page_path: path });
}

// Outside the live site every tool counts as set up, so the consent rules
// can be tested before the real IDs exist.
const hasId = (id: string) => Boolean(id) || !isLive();

const PURPOSES: Record<string, Array<keyof ConsentChoice>> = {
  ga4: ["analytics"],
  clarity: ["analytics", "marketing"],
  "google-ads": ["marketing"],
  meta: ["marketing"],
};

const allows = (choice: ConsentChoice | null, tool: string) =>
  PURPOSES[tool].every((purpose) => choice?.[purpose]);

/** True when the saved choice may start tools (see the top of this file). */
export const canStart = (choice: StoredConsent | null) => Boolean(choice && (choice.logged || !isLive()));

/** Starts the tools the visitor agreed to. Safe to call repeatedly. */
export function applyConsent() {
  const choice = getConsent();
  clearDisallowedCookies(choice);
  if ([...loaded].some((tool) => !allows(choice, tool))) {
    // Consent was withdrawn (here or in another tab). A script that already
    // runs can't be unloaded, so start a clean page without it.
    window.location.reload();
    return;
  }
  if (!choice || !canStart(choice) || (!choice.analytics && !choice.marketing)) return;

  const useGa4 = choice.analytics && hasId(IDS.ga4);
  const useAds = choice.marketing && hasId(IDS.ads);

  if (isLive() && (useGa4 || useAds)) {
    startGoogle(useGa4 ? IDS.ga4 : IDS.ads, choice);
  }
  if (useGa4) {
    once("ga4", () =>
      window.gtag?.("config", IDS.ga4, {
        allow_google_signals: choice.marketing,
        allow_ad_personalization_signals: choice.marketing,
      }),
    );
  }
  if (useAds) once("google-ads", () => window.gtag?.("config", IDS.ads));

  if (allows(choice, "clarity") && hasId(IDS.clarity)) {
    once("clarity", startClarity);
    window.clarity?.("consentv2", {
      ad_Storage: "granted",
      analytics_Storage: "granted",
    });
  }
  if (choice.marketing && hasId(IDS.meta) && !loaded.has("meta")) {
    metaPage = window.location.pathname;
    once("meta", startMeta);
  }
}

/** Sends one event to the tools that are allowed to receive it. */
export function track(event: TrackEvent, params: Params = {}) {
  const choice = getConsent();
  if (!choice) return;
  const data: Params = { page_path: window.location.pathname, ...params };

  if (choice.analytics && loaded.has("ga4")) {
    // send_to keeps GA4 events out of Google Ads.
    if (isLive()) window.gtag?.("event", event, { ...data, send_to: IDS.ga4 });
    else record("ga4", event, data);
  }
  if (!choice.marketing) return;

  const metaEvent = META_EVENTS[event];
  if (metaEvent && loaded.has("meta")) {
    if (isLive()) window.fbq?.(metaEvent.custom ? "trackCustom" : "track", metaEvent.name, data);
    else record("meta", metaEvent.name, data);
  }
  // Only a sent inquiry counts as a Google Ads conversion.
  if (event === "generate_lead" && loaded.has("google-ads")) {
    if (!isLive()) record("google-ads", "conversion", data);
    else if (IDS.adsLeadLabel) {
      window.gtag?.("event", "conversion", { send_to: `${IDS.ads}/${IDS.adsLeadLabel}` });
    }
  }
}
