import type { ReactNode } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, STUDIO_ADDRESS } from "@/lib/company";

// Building blocks shared by the service pages (/podcast, /pronajem-studia,
// /foto-videoprodukce). They use the studio-* styles in globals.css.

export const PHONE = CONTACT_PHONE.replace(/ /g, " ");
export const PHONE_HREF = `tel:${CONTACT_PHONE.replace(/\s/g, "")}`;
export const RENTAL_BOOKING_URL = "https://cal.com/kukin-studio/pronajem";

export type PriceRow = {
  name: string;
  note: string;
  price: string;
  unit?: string;
  badge?: string;
};

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-bold tracking-[0.26em] text-orange-300 uppercase">{children}</p>;
}

export function PriceList({ rows }: { rows: PriceRow[] }) {
  return (
    <ul className="studio-price-list">
      {rows.map((row) => (
        <li className={`studio-price-row${row.badge ? " studio-price-row-highlight" : ""}`} key={row.name}>
          <div>
            <h4>
              {row.name}
              {row.badge ? <span className="studio-price-badge">{row.badge}</span> : null}
            </h4>
            <p>{row.note}</p>
          </div>
          <div className="studio-price-value">
            <strong>{row.price}</strong>
            {row.unit ? <small>/ {row.unit}</small> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export { ServiceTopbar } from "./ServiceTopbar";

export function HeroFacts({ facts }: { facts: Array<[string, string]> }) {
  return (
    <ul className="studio-hero-facts">
      {facts.map(([value, label]) => (
        <li key={value}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export type FaqItem = { q: string; a: string };

export function Faq({ items, title }: { items: FaqItem[]; title: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className="studio-section" id="faq">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} type="application/ld+json" />
      <div className="studio-section-heading">
        <Eyebrow>Časté otázky</Eyebrow>
        <h2 className="headline mt-3 text-5xl md:text-7xl">{title}</h2>
      </div>
      <div className="studio-faq">
        {items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// Contact block at the end of a service page: details on the left, the
// inquiry form (passed in) on the right.
export function ContactSection({
  title,
  lead,
  instagram,
  children,
}: {
  title: string;
  lead: string;
  instagram: "kukinstudio" | "kukinmedia";
  children: ReactNode;
}) {
  return (
    <section className="studio-section" id="kontakt">
      <article className="studio-contact studio-contact-grid">
        <div className="studio-contact-intro">
          <Eyebrow>Kontakt</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-6xl">{title}</h2>
          <p>{lead}</p>
          <address className="studio-contact-details">
            <a href={PHONE_HREF}>{PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <span>
              KUKIN Studio
              <br />
              {STUDIO_ADDRESS}
            </span>
            <a href={`https://www.instagram.com/${instagram}/`} rel="noopener noreferrer" target="_blank">
              @{instagram}
            </a>
          </address>
        </div>
        {children}
      </article>
    </section>
  );
}
