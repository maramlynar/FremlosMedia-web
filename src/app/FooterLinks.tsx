"use client";

import Link from "next/link";
import { openConsentSettings } from "@/lib/consent";
import { useSiteLanguage } from "@/lib/useSiteLanguage";

const COPY = {
  cs: { company: "Kontaktní údaje", privacy: "Ochrana osobních údajů", cookies: "Cookies", settings: "Nastavení cookies" },
  en: { company: "Company details", privacy: "Privacy", cookies: "Cookies", settings: "Cookie settings" },
  de: { company: "Impressum", privacy: "Datenschutz", cookies: "Cookies", settings: "Cookie-Einstellungen" },
};

export function FooterLinks() {
  const t = COPY[useSiteLanguage()];

  return (
    <nav aria-label={t.company} className="footer-links">
      <Link href="/kontaktni-udaje">{t.company}</Link>
      <Link href="/ochrana-osobnich-udaju">{t.privacy}</Link>
      <Link href="/cookies">{t.cookies}</Link>
      <button onClick={openConsentSettings} type="button">
        {t.settings}
      </button>
    </nav>
  );
}
