// Cookie consent: what the visitor chose. It is stored in their browser, and
// a copy without personal details goes to the consent log (/api/consent).
// Nothing optional may load before `analytics` or `marketing` is true.

export type ConsentChoice = { analytics: boolean; marketing: boolean };
export type StoredConsent = ConsentChoice & {
  version: number;
  // Random ID of this browser's choices. It stays the same when the choice
  // changes, so the log shows that consent was later withdrawn.
  id: string;
  at: string;
  lang: string;
  // True once the consent log has confirmed that it saved this choice.
  logged: boolean;
};

// Raise this when purposes or tools change. Everyone is then asked again.
export const CONSENT_VERSION = 1;

const KEY = "kukin-consent";
const CHANGE_EVENT = "kukin-consent-change";
const OPEN_EVENT = "kukin-consent-open";
const DAY = 86_400_000;

// ÚOOÚ guidance: consent lasts about 12 months, and after a refusal the bar
// should stay away for at least 6 months.
const maxAge = (choice: ConsentChoice) => (choice.analytics || choice.marketing ? 365 : 183) * DAY;

// Used when the browser blocks localStorage, so the bar still closes.
let memory: string | null = null;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

let cachedRaw: string | null = null;
let cached: StoredConsent | null = null;

export function getConsent(): StoredConsent | null {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cached = raw ? (JSON.parse(raw) as StoredConsent) : null;
    } catch {
      cached = null;
    }
  }
  if (!cached || cached.version !== CONSENT_VERSION) return null;
  const age = Date.now() - Date.parse(cached.at);
  return age >= 0 && age < maxAge(cached) ? cached : null;
}

// Cookies the optional tools set on our own domain. Clarity needs consent to
// both purposes, so its cookies go when either one is missing.
const OPTIONAL_COOKIES = {
  analytics: /^(_ga|_gid|_clck|_clsk)/,
  marketing: /^(_gcl|_gac|_fbp|_fbc|_clck|_clsk)/,
};

function deleteCookies(pattern: RegExp) {
  const bareHost = window.location.hostname.replace(/^www\./, "");
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!pattern.test(name)) continue;
    for (const domain of ["", `; domain=${window.location.hostname}`, `; domain=.${bareHost}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

// The same tools also leave these records in the browser's storage.
function clearStorage(choice: ConsentChoice | null) {
  try {
    if (!choice?.marketing) {
      window.localStorage.removeItem("lastExternalReferrer");
      window.localStorage.removeItem("lastExternalReferrerTime");
    }
    if (!choice?.analytics || !choice.marketing) window.sessionStorage.removeItem("_cltk");
  } catch {
    // Storage is blocked, so there is nothing to delete.
  }
}

/** Deletes cookies and stored records of every optional purpose the visitor
 * has not agreed to. */
export function clearDisallowedCookies(choice: ConsentChoice | null) {
  clearStorage(choice);
  for (const purpose of ["analytics", "marketing"] as const) {
    if (!choice?.[purpose]) deleteCookies(OPTIONAL_COOKIES[purpose]);
  }
}

export function saveConsent(choice: ConsentChoice) {
  const value: StoredConsent = {
    logged: false,
    lang: ["en", "de"].find((lang) => lang === document.documentElement.lang) ?? "cs",
    analytics: choice.analytics,
    marketing: choice.marketing,
    version: CONSENT_VERSION,
    id: getConsent()?.id ?? crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    at: new Date().toISOString(),
  };
  store(value);
  void logConsent();
}

function store(value: StoredConsent) {
  memory = JSON.stringify(value);
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
  // applyConsent() in tracking.ts reacts to this in every open tab.
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Saves the current choice to the consent log. Tried again on the next page
 * load if it fails. Until it succeeds, no optional tool starts on the live site. */
export async function logConsent() {
  const choice = getConsent();
  if (!choice || choice.logged) return;
  const { id, at, analytics, marketing, version, lang } = choice;
  try {
    const response = await fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, at, analytics, marketing, version, lang }),
      keepalive: true,
    });
    const result = (await response.json()) as { stored?: boolean };
    const current = getConsent();
    // The visitor may have changed the choice in the meantime.
    if (result.stored && current?.id === id && current.at === at) store({ ...current, logged: true });
  } catch {
    // Offline or blocked: the next page load tries again.
  }
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
