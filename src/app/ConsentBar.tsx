"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getConsent, onOpenConsentSettings, saveConsent, subscribeConsent } from "@/lib/consent";
import { useSiteLanguage, type SiteLanguage } from "@/lib/useSiteLanguage";

// Accept and reject sit next to each other and look the same. That is what
// makes the consent valid (ÚOOÚ guidance), so keep them equal.

const COPY: Record<
  SiteLanguage,
  {
    title: string;
    text: string;
    more: string;
    accept: string;
    reject: string;
    settings: string;
    save: string;
    necessary: string;
    necessaryText: string;
    analytics: string;
    analyticsText: string;
    marketing: string;
    marketingText: string;
  }
> = {
  cs: {
    title: "Pomůžeš nám web zlepšit?",
    text: "S tvým souhlasem budeme měřit návštěvy, kliknutí a pohyb po webu a vyhodnocovat i cílit reklamy přes Google a Metu. Microsoft Clarity spustíme jen s oběma souhlasy a Microsoft její údaje používá i pro reklamu. Správci údajů jsou Dominik Freml a Marek Mlynář (KUKIN). Volbu můžeš kdykoli změnit v patičce.",
    more: "Více o cookies",
    accept: "Přijmout vše",
    reject: "Odmítnout",
    settings: "Nastavení",
    save: "Uložit výběr",
    necessary: "Nezbytné",
    necessaryText: "Uloží tvou volbu na této liště. Bez nich to nejde.",
    analytics: "Analytické",
    analyticsText: "Google Analytics: co na webu funguje a kde se lidé ztrácí.",
    marketing: "Marketingové",
    marketingText: "Google Ads a Meta Pixel: výsledky reklam a jejich lepší cílení. Spolu s analytickými i Microsoft Clarity: záznam pohybu po webu.",
  },
  en: {
    title: "Help us improve the site?",
    text: "With your consent, we will measure visits, clicks and on-site behaviour, and assess and target ads through Google and Meta. Microsoft Clarity only runs with both consents, and Microsoft also uses its data for advertising. The data controllers are Dominik Freml and Marek Mlynář (KUKIN). You can change your choice anytime in the footer.",
    more: "More about cookies (in Czech)",
    accept: "Accept all",
    reject: "Reject",
    settings: "Settings",
    save: "Save choice",
    necessary: "Necessary",
    necessaryText: "Stores your choice from this bar. Always on.",
    analytics: "Analytics",
    analyticsText: "Google Analytics: what works and where people get lost.",
    marketing: "Marketing",
    marketingText: "Google Ads and Meta Pixel: ad results and better targeting. Together with analytics, also Microsoft Clarity: recordings of on-site behaviour.",
  },
  de: {
    title: "Hilfst du uns, die Website zu verbessern?",
    text: "Mit deiner Einwilligung messen wir Besuche, Klicks und das Verhalten auf der Website und werten Werbung über Google und Meta aus und richten sie aus. Microsoft Clarity läuft nur mit beiden Einwilligungen. Microsoft nutzt die Daten auch für Werbung. Verantwortlich sind Dominik Freml und Marek Mlynář (KUKIN). Du kannst deine Wahl jederzeit im Footer ändern.",
    more: "Mehr über Cookies (auf Tschechisch)",
    accept: "Alle akzeptieren",
    reject: "Ablehnen",
    settings: "Einstellungen",
    save: "Auswahl speichern",
    necessary: "Notwendig",
    necessaryText: "Speichert deine Auswahl aus dieser Leiste. Immer aktiv.",
    analytics: "Analyse",
    analyticsText: "Google Analytics: was funktioniert und wo es hakt.",
    marketing: "Marketing",
    marketingText: "Google Ads und Meta Pixel: Werbeergebnisse und bessere Ausrichtung. Zusammen mit Analyse auch Microsoft Clarity: Aufzeichnung des Verhaltens auf der Website.",
  },
};

const noopSubscribe = () => () => {};

export function ConsentBar() {
  const t = COPY[useSiteLanguage()];
  // False on the server and during hydration, so the bar never flashes for
  // visitors who have already chosen.
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const barRef = useRef<HTMLElement>(null);

  useEffect(
    () =>
      onOpenConsentSettings(() => {
        const current = getConsent();
        setAnalytics(current?.analytics ?? false);
        setMarketing(current?.marketing ?? false);
        setDetails(true);
        setReopened(true);
        window.requestAnimationFrame(() => barRef.current?.focus());
      }),
    [],
  );

  if (!isClient || (consent && !reopened)) return null;

  const choose = (choice: { analytics: boolean; marketing: boolean }) => {
    setReopened(false);
    setDetails(false);
    saveConsent(choice);
  };

  return (
    <section aria-labelledby="consent-title" className="consent-bar" ref={barRef} tabIndex={-1}>
      <h2 id="consent-title">{t.title}</h2>
      <p>
        {t.text}{" "}
        <Link href="/cookies" prefetch={false}>
          {t.more}
        </Link>
      </p>

      {details ? (
        <div className="consent-options">
          <label>
            <input checked disabled readOnly type="checkbox" />
            <span>
              <strong>{t.necessary}</strong>
              {t.necessaryText}
            </span>
          </label>
          <label>
            <input checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} type="checkbox" />
            <span>
              <strong>{t.analytics}</strong>
              {t.analyticsText}
            </span>
          </label>
          <label>
            <input checked={marketing} onChange={(event) => setMarketing(event.target.checked)} type="checkbox" />
            <span>
              <strong>{t.marketing}</strong>
              {t.marketingText}
            </span>
          </label>
        </div>
      ) : null}

      <div className="consent-actions">
        <button className="consent-button" onClick={() => choose({ analytics: false, marketing: false })} type="button">
          {t.reject}
        </button>
        <button className="consent-button" onClick={() => choose({ analytics: true, marketing: true })} type="button">
          {t.accept}
        </button>
        {details ? (
          <button className="consent-link" onClick={() => choose({ analytics, marketing })} type="button">
            {t.save}
          </button>
        ) : (
          <button className="consent-link" onClick={() => setDetails(true)} type="button">
            {t.settings}
          </button>
        )}
      </div>
    </section>
  );
}
