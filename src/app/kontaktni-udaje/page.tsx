import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, OWNERS, STUDIO_ADDRESS } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "../LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Kontaktní údaje",
  description: "Kdo provozuje KUKIN Media a KUKIN Studio: jména, sídla, IČO a kontakt.",
  path: "/kontaktni-udaje",
});

const nb = (text: string) => text.replace(/ /g, " ");

export default function CompanyPage() {
  return (
    <LegalPage
      intro="KUKIN Media a KUKIN Studio provozují společně dva samostatní podnikatelé. KUKIN je značka, ne samostatná firma."
      title="Kontaktní údaje"
    >
      <div className="legal-cards">
        {OWNERS.map((owner) => (
          <article key={owner.ico}>
            <h2>{owner.name}</h2>
            <p>IČO: {owner.ico}</p>
            <p>Sídlo: {owner.seat}</p>
            <p>Fyzická osoba zapsaná v&nbsp;živnostenském rejstříku. Není plátcem DPH.</p>
          </article>
        ))}
      </div>
      <section>
        <h2>Kontakt</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <br />
          <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{nb(CONTACT_PHONE)}</a>
          <br />
          KUKIN Studio, {STUDIO_ADDRESS}
        </p>
      </section>
    </LegalPage>
  );
}
