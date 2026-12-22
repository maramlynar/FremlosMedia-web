import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { InquiryForm, type InquiryOption } from "@/components/InquiryForm";
import {
  ContactSection,
  Eyebrow,
  Faq,
  HeroFacts,
  PriceList,
  RENTAL_BOOKING_URL,
  ServiceTopbar,
  type FaqItem,
  type PriceRow,
} from "@/components/ServicePage";
import { AREA_SERVED, breadcrumbs, JsonLd, SITE_URL, STUDIO_BUSINESS, STUDIO_ID } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { StickyContactBar } from "../StickyContactBar";

export const metadata: Metadata = pageMetadata({
  title: "Pronájem studia Brno – foto a video studio",
  description:
    "Pronájem foto a video studia v Brně od 800 Kč za hodinu. Světla, fotoplátna, podcast kout a gauč v ceně. Volný termín si vybereš online, každý den 8–20 h.",
  path: "/pronajem-studia",
});

// Studio rental for people with their own crew. Bookings go through Cal.com:
// the request waits for the team's confirmation and then lands in the
// KUKIN MEDIA Google Calendar. Prices from KUKIN_STUDIO_CENIK.pdf (Nov 2026).

const heroFacts: Array<[string, string]> = [
  ["od 800 Kč", "za hodinu"],
  ["každý den", "8–20 h"],
];

const included = [
  {
    title: "Celý prostor",
    text: "Studio je po celou dobu pronájmu jen tvoje.",
  },
  {
    title: "Světla",
    text: "Studiová světla jsou v ceně. Nemusíš tahat vlastní.",
  },
  {
    title: "Fotoplátna",
    text: "Čisté pozadí pro portréty, produkty i kampaně.",
  },
  {
    title: "Podcast kout a gauč",
    text: "Připravený set na rozhovory, podcasty i talking head videa.",
  },
];

const rentalRows: PriceRow[] = [
  { name: "Hodina", note: "Minimálně 2 hodiny", price: "800 Kč", unit: "hod" },
  { name: "Půlden", note: "4 hodiny", price: "2 500 Kč" },
  { name: "Celý den", note: "8 hodin", price: "3 900 Kč", badge: "Nejvýhodnější" },
  { name: "Technik na place", note: "Nastaví světla, zvuk a kamery, pohlídá nahrávání", price: "+980 Kč", unit: "hod" },
];

const steps: Array<[string, string]> = [
  ["Vybereš termín", "V kalendáři zvolíš den, čas a délku: 2, 4 nebo 8 hodin."],
  ["Potvrdíme ho", "Rezervaci zkontrolujeme a potvrdíme. Potvrzení ti přijde e‑mailem."],
  ["Přijdeš a točíš", "Studio na Cejlu je připravené pro focení i natáčení."],
];

const faq: FaqItem[] = [
  {
    q: "Na jak dlouho si studio můžu pronajmout?",
    a: "Minimálně na 2 hodiny. Online si vybereš 2 hodiny, půlden (4 hodiny) nebo celý den (8 hodin), každý den od 8 do 20 hodin. Jiný čas nebo delší pronájem napiš do poznámky nebo nám zavolej.",
  },
  {
    q: "Jak rychle rezervaci potvrdíte?",
    a: "Každou rezervaci kontrolujeme ručně. Dokud ji nepotvrdíme, termín pro tebe držíme a nikdo jiný si ho nezarezervuje.",
  },
  {
    q: "Co je v ceně?",
    a: "Celý prostor, světla, fotoplátna, podcast kout a gauč. Když potřebuješ pomoct s technikou, připlatíš si technika na place za 980 Kč za hodinu.",
  },
  {
    q: "Jsou ceny s DPH?",
    a: "Nejsme plátci DPH, takže ceny v ceníku jsou konečné.",
  },
  {
    q: "Kde studio najdu?",
    a: "Na Cejlu 29/76 v Brně, kousek od centra.",
  },
];

const formOptions: InquiryOption[] = [
  { id: "pronajem", label: "Pronájem studia", hint: "Co budete točit nebo fotit, na jak dlouho a kolik vás bude…" },
  { id: "technik", label: "Pronájem s technikem na place", hint: "Co budete točit a s čím potřebuješ pomoct…" },
  { id: "jine", label: "Něco jiného", hint: "Napiš, co máš v hlavě…" },
];

function BookingButton({ className = "btn-primary" }: { className?: string }) {
  return (
    <a className={`${className} btn-fx`} href={RENTAL_BOOKING_URL} rel="noopener noreferrer" target="_blank">
      Vybrat termín <span aria-hidden>↗</span>
    </a>
  );
}

export default function RentalPage() {
  return (
    <main className="studio-page">
      <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            STUDIO_BUSINESS,
            {
              "@type": "Service",
              name: "Pronájem studia Brno",
              serviceType: "Pronájem foto a video studia",
              description: "Foto a video studio v Brně k pronájmu na hodiny, půl dne nebo celý den. Světla, fotoplátna a podcast kout v ceně.",
              url: `${SITE_URL}/pronajem-studia`,
              provider: { "@id": STUDIO_ID },
              areaServed: AREA_SERVED[0],
              offers: [
                { "@type": "Offer", name: "Hodina", price: "800", priceCurrency: "CZK" },
                { "@type": "Offer", name: "Půl dne (4 hodiny)", price: "2500", priceCurrency: "CZK" },
                { "@type": "Offer", name: "Celý den (8 hodin)", price: "3900", priceCurrency: "CZK" },
              ],
            },
            breadcrumbs([
              ["KUKIN Media", "/"],
              ["Pronájem studia", "/pronajem-studia"],
            ]),
          ],
        }} />
      <section className="studio-hero studio-hero-rental">
        <HeroBackground
          image="/studio/images/pronajem-hero.jpg"
          position="center"
          video="/studio/video/pronajem-hero.mp4"
          videoMobile="/studio/video/pronajem-hero-720.mp4"
        />
        <ServiceTopbar brand="studio" />

        <div className="studio-hero-inner">
          <h1 className="headline studio-hero-title studio-hero-title-long">
            <span className="hero-kicker">Pronájem studia Brno</span>
            Studio
            <span>k&nbsp;pronájmu.</span>
          </h1>
          <p className="studio-hero-lead">
            Připravené foto a&nbsp;video studio v&nbsp;Brně pro&nbsp;tvoje vlastní focení i&nbsp;natáčení. Světla, fotoplátna
            a&nbsp;podcast kout v&nbsp;ceně. Termín si vybereš online, my ho potvrdíme.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton />
            <a href="#cenik" className="btn-secondary btn-fx">
              Ceník pronájmu <span aria-hidden>→</span>
            </a>
          </div>
          <HeroFacts facts={heroFacts} />
        </div>
      </section>

      <section className="studio-section" id="v-cene">
        <div className="studio-section-heading">
          <Eyebrow>Co je v&nbsp;ceně</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Přijdeš a&nbsp;můžeš točit.</h2>
          <p>Pro&nbsp;fotografy, videomakery, agentury a&nbsp;týmy s&nbsp;vlastním workflow.</p>
        </div>
        <div className="studio-benefits">
          {included.map((item, index) => (
            <article className="studio-benefit" key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-section" id="galerie">
        <div className="studio-section-heading">
          <Eyebrow>Ze&nbsp;studia</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Takhle to u&nbsp;nás vypadá.</h2>
        </div>
        <div className="studio-space">
          <figure>
            <Image
              alt="Celý prostor KUKIN Studia se světly, kamerami a stěnou s policemi"
              height={1200}
              sizes="(max-width: 900px) 100vw, 760px"
              src="/studio/images/gallery/zakulisi-studio.jpg"
              width={1800}
            />
          </figure>
          <figure>
            <Image
              alt="Bílé fotoplátno se světly při focení ve studiu"
              height={1800}
              sizes="(max-width: 900px) 100vw, 400px"
              src="/studio/images/gallery/platno-celek.jpg"
              width={1200}
            />
          </figure>
        </div>
      </section>

      <section className="studio-section" id="cenik">
        <article className="studio-panel studio-price-panel">
          <div className="studio-price-main">
            <Eyebrow>Ceník pronájmu</Eyebrow>
            <h2 className="headline studio-price-title">Platíš jen za&nbsp;čas ve&nbsp;studiu.</h2>
            <p className="studio-price-intro">Nejsme plátci DPH, takže ceny jsou konečné.</p>
            <PriceList rows={rentalRows} />
            <div className="mt-6 flex flex-wrap gap-3">
              <BookingButton />
            </div>
          </div>
          <div className="studio-price-photos studio-price-photos-single">
            <Image
              alt="Focení s velkým softboxem ve studiu"
              height={1800}
              sizes="(max-width: 900px) 100vw, 35vw"
              src="/studio/images/gallery/foceni-svetlo.jpg"
              width={1200}
            />
          </div>
        </article>
      </section>

      <section className="studio-section" id="rezervace">
        <article className="studio-panel">
          <Eyebrow>Jak&nbsp;rezervace funguje</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Ve&nbsp;třech krocích.</h2>
          <div className="studio-process-grid studio-process-grid-3">
            {steps.map(([title, text], index) => (
              <article className="studio-process-card studio-step" key={title}>
                <p>{String(index + 1).padStart(2, "0")}</p>
                <h3>{title}</h3>
                <span>{text}</span>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookingButton />
          </div>
        </article>
      </section>

      <ContactSection
        instagram="kukinstudio"
        lead={"Nevíš si s něčím rady? Napiš nám nebo zavolej, ozveme se do 24 hodin."}
        title="Máš dotaz k pronájmu?"
      >
        <InquiryForm
          categoryPrefix="Pronájem"
          formId="pronajem"
          optionLabel="Čeho se dotaz týká"
          options={formOptions}
          rental
        />
      </ContactSection>

      <Faq items={faq} title={"Než si zarezervuješ."} />

      <section className="studio-section" id="podcast">
        <article className="studio-panel studio-teaser">
          <div>
            <Eyebrow>Podcast na&nbsp;klíč</Eyebrow>
            <h2 className="headline studio-price-title">Nechceš to řešit sám?</h2>
            <p className="studio-price-intro">
              Natočíme ti celý podcast: kameraman, zvuk, střih i&nbsp;videa na&nbsp;sítě. První díl za&nbsp;4&nbsp;990&nbsp;Kč.
            </p>
          </div>
          <Link className="btn-secondary btn-fx" href="/podcast">
            Podcast na&nbsp;klíč <span aria-hidden>→</span>
          </Link>
        </article>
      </section>

      <StickyContactBar callLabel="Zavolat" ctaHref={RENTAL_BOOKING_URL} ctaLabel="Vybrat termín" />
    </main>
  );
}
