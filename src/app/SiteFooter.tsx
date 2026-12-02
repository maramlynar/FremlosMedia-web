"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_EMAIL, CONTACT_PHONE, OWNERS, STUDIO_ADDRESS } from "@/lib/company";
import { openConsentSettings } from "@/lib/consent";
import { useSiteLanguage } from "@/lib/useSiteLanguage";

const COPY = {
  cs: {
    tagline: "Videa, fotky a podcasty, které prodávají. Z Brna po celé Evropě.",
    services: "Služby",
    contact: "Kontakt",
    links: ["Videoprodukce", "Podcast na klíč", "Pronájem studia", "Portfolio"],
    form: "Poptávkový formulář",
    company: "Kontaktní údaje",
    privacy: "Ochrana osobních údajů",
    cookies: "Cookies",
    settings: "Nastavení cookies",
    ico: "IČO",
  },
  en: {
    tagline: "Videos, photos and podcasts that sell. From Brno, all over Europe.",
    services: "Services",
    contact: "Contact",
    links: ["Video production", "Podcasts", "Studio rental", "Portfolio"],
    form: "Inquiry form",
    company: "Company details",
    privacy: "Privacy",
    cookies: "Cookies",
    settings: "Cookie settings",
    ico: "Reg. no.",
  },
  de: {
    tagline: "Videos, Fotos und Podcasts, die verkaufen. Aus Brünn, in ganz Europa.",
    services: "Leistungen",
    contact: "Kontakt",
    links: ["Videoproduktion", "Podcasts", "Studiovermietung", "Portfolio"],
    form: "Anfrageformular",
    company: "Impressum",
    privacy: "Datenschutz",
    cookies: "Cookies",
    settings: "Cookie-Einstellungen",
    ico: "IČO",
  },
};

const HREFS = ["/foto-videoprodukce", "/podcast", "/pronajem-studia", "/portfolio"];

export function SiteFooter() {
  const t = COPY[useSiteLanguage()];
  const path = usePathname() ?? "/";
  const isStudio = path.startsWith("/podcast") || path.startsWith("/pronajem-studia");
  const instagram = isStudio ? "kukinstudio" : "kukinmedia";
  // The homepage form has its own anchor; the subpages use #kontakt.
  const formHref = path === "/" ? "#contact-form" : "#kontakt";

  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link aria-label="KUKIN Media, úvodní stránka" href="/">
            <Image alt="KUKIN Media" height={159} src="/logo/kukin-media-logo-white.png" width={583} />
          </Link>
          <p>{t.tagline}</p>
        </div>
        <nav aria-label={t.services} className="site-footer-col">
          <h2>{t.services}</h2>
          {HREFS.map((href, index) => (
            <Link href={href} key={href}>
              {t.links[index]}
            </Link>
          ))}
        </nav>
        <div className="site-footer-col">
          <h2>{t.contact}</h2>
          <a className="site-footer-accent" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE.replace(/ /g, " ")}</a>
          <span>KUKIN Studio, {STUDIO_ADDRESS}</span>
          <a href={`https://www.instagram.com/${instagram}/`} rel="noopener noreferrer" target="_blank">
            Instagram @{instagram}
          </a>
          <a href={formHref}>{t.form}</a>
        </div>
      </div>
      <div className="site-footer-bottom">
        <p>
          © {new Date().getFullYear()} KUKIN Media ·{" "}
          {OWNERS.map((owner) => `${owner.name}, ${t.ico} ${owner.ico}`).join(" · ")}
        </p>
        <nav aria-label={t.company} className="footer-links">
          <Link href="/kontaktni-udaje">{t.company}</Link>
          <Link href="/ochrana-osobnich-udaju">{t.privacy}</Link>
          <Link href="/cookies">{t.cookies}</Link>
          <button onClick={openConsentSettings} type="button">
            {t.settings}
          </button>
        </nav>
      </div>
    </footer>
  );
}
