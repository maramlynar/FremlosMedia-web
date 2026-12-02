import type { Metadata } from "next";
import Image from "next/image";
import { HeroBackground } from "@/components/HeroBackground";
import { InquiryForm, type InquiryOption } from "@/components/InquiryForm";
import {
  ContactSection,
  Eyebrow,
  Faq,
  HeroFacts,
  PriceList,
  ServiceTopbar,
  type FaqItem,
  type PriceRow,
} from "@/components/ServicePage";
import { AREA_SERVED, breadcrumbs, JsonLd, SITE_URL, STUDIO_BUSINESS, STUDIO_ID } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { StickyContactBar } from "../StickyContactBar";

export const metadata: Metadata = pageMetadata({
  title: "Podcast studio Brno – podcast na klíč",
  description:
    "Podcast studio v Brně a podcast na klíč: kameraman, světla, zvuk, střih i videa na sítě. První díl na zkoušku za 4 990 Kč, hotový díl do 7 dní.",
  path: "/podcast",
});

// Podcasts on a turnkey basis. Visitors come here from podcast ads, so the page
// sells only podcasts; studio rental has its own page (/pronajem-studia). Prices come from
// KUKIN_PODCAST_CENIK.pdf (Nov 2026).

// Every "ask for an offer" button opens the inquiry form with its option
// already chosen; see InquiryForm.
const PILOT_HREF = "#poptat-pilot";

const heroFacts: Array<[string, string]> = [
  ["do\u00a07\u00a0dní", "máš hotový díl"],
  ["Střih v\u00a0ceně", "kameraman i\u00a0dodání"],
];

const benefits = [
  {
    title: "Kompletní produkce podcastu",
    text: "Kameraman, světla, zvuk i\u00a0střih. Ty si jen sedneš k\u00a0mikrofonu a\u00a0mluvíš.",
  },
  {
    title: "Videa na\u00a0sítě",
    text: "Z\u00a0každého dílu podcastu nastříháme krátká videa na\u00a0výšku pro\u00a0Instagram, TikTok nebo\u00a0YouTube Shorts.",
  },
  {
    title: "Hotovo do\u00a07\u00a0dní",
    text: "Hotový díl podcastu dodáme do\u00a0týdne. Spěcháš? Expresně ho máš do\u00a048\u00a0hodin.",
  },
  {
    title: "Za\u00a0studiem je produkce",
    text: "Točíme i\u00a0reklamy a\u00a0firemní videa. Podcast tak vypadá profi, ne\u00a0jak call z\u00a0obýváku.",
  },
];

const steps = [
  ["Napíšeš nám", "Pár vět o\u00a0tom, o\u00a0čem má podcast být. Ozveme se\u00a0do\u00a024\u00a0hodin."],
  ["Domluvíme termín", "Rezervaci potvrdíš zálohou 50\u00a0%. Storno je zdarma do\u00a048\u00a0hodin předem."],
  ["Natočíme", "Přijdeš do\u00a0podcast studia na\u00a0Cejlu. Technika je připravená, ty jen mluvíš."],
  ["Dodáme", "Do\u00a07\u00a0dní máš hotový díl podcastu a\u00a0podle balíčku i\u00a0videa na\u00a0sítě."],
];

type Plan = {
  name: string;
  badge?: string;
  price: string;
  unit?: string;
  pitch: string;
  includes: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Pilot",
    badge: "Na\u00a0vyzkoušení",
    price: "4\u00a0990\u00a0Kč",
    pitch: "Vyzkoušej si, jak\u00a0ti to před\u00a0kamerou jde, bez\u00a0velkého závazku.",
    includes: ["1 díl do\u00a060\u00a0minut", "3 videa na\u00a0výšku pro\u00a0sociální sítě", "Kameraman, střih a\u00a0dodání v\u00a0ceně"],
    cta: "Chci pilot",
    href: PILOT_HREF,
  },
  {
    name: "Série",
    badge: "Nejvýhodnější",
    price: "14\u00a0990\u00a0Kč",
    unit: "měsíc",
    pitch: "Pravidelný podcast bez\u00a0starostí. Každý měsíc nový obsah na\u00a0YouTube i\u00a0sítě.",
    includes: [
      "2 díly každý měsíc",
      "6 videí na\u00a0výšku každý měsíc",
      "Moderátor jen za\u00a01\u00a0000\u00a0Kč / měsíc",
      "O\u00a0víc než\u00a06\u00a0000\u00a0Kč levnější než\u00a0díly a\u00a0videa zvlášť",
    ],
    cta: "Chci sérii",
    href: "#poptat-serie",
    featured: true,
  },
  {
    name: "Jeden díl",
    price: "9\u00a0990\u00a0Kč",
    pitch: "Jednorázový díl, třeba rozhovor s\u00a0hostem nebo\u00a0speciál.",
    includes: [
      "1 díl do\u00a060\u00a0minut na\u00a0šířku, např. na\u00a0YouTube",
      "Kameraman, střih a\u00a0dodání v\u00a0ceně",
      "Každý další díl natočený najednou za\u00a05\u00a0990\u00a0Kč",
    ],
    cta: "Objednat díl",
    href: "#poptat-dil",
  },
];

const podcastExtras: PriceRow[] = [
  { name: "Video na\u00a0výšku pro\u00a0sociální sítě", note: "Krátký sestřih z\u00a0dílu", price: "1\u00a0190\u00a0Kč", unit: "ks" },
  { name: "Balíček 5 videí na\u00a0výšku", note: "Z\u00a0jednoho dílu", price: "3\u00a0990\u00a0Kč" },
  { name: "Expresní dodání", note: "Hotový díl do\u00a048\u00a0hodin", price: "+1\u00a0500\u00a0Kč" },
  { name: "Moderátor", note: "Příprava, call a\u00a0moderace dílu. V\u00a0Sérii 1\u00a0000\u00a0Kč / měsíc", price: "1\u00a0490\u00a0Kč", unit: "díl" },
];

const faq: FaqItem[] = [
  {
    q: "Musím mít moderátora?",
    a: "Nemusíš. Moderátor v\u00a0ceně není, takže můžeš přijít ve\u00a0dvou s\u00a0vlastní přípravou. Nebo\u00a0si ho připlatíš za\u00a01\u00a0490\u00a0Kč za\u00a0díl, v\u00a0Sérii jen za\u00a01\u00a0000\u00a0Kč měsíčně. Postará se\u00a0o\u00a0přípravu, call předem i\u00a0moderaci.",
  },
  {
    q: "Kdy dostanu hotový díl?",
    a: "Do\u00a07\u00a0dní od\u00a0natáčení. Když\u00a0spěcháš, expresní dodání do\u00a048\u00a0hodin stojí 1\u00a0500\u00a0Kč navíc.",
  },
  {
    q: "Jak\u00a0probíhá rezervace?",
    a: "Napíšeš nám nebo\u00a0zavoláš, domluvíme termín a\u00a0rezervaci potvrdíš zálohou 50\u00a0%. Storno je zdarma do\u00a048\u00a0hodin předem.",
  },
  {
    q: "Můžu Sérii zrušit?",
    a: "Ano. Série běží na\u00a0dobu neurčitou a\u00a0výpovědní lhůta jsou 3 měsíce.",
  },
  {
    q: "Jsou ceny s\u00a0DPH?",
    a: "Nejsme plátci DPH, takže ceny v\u00a0ceníku jsou konečné.",
  },
  {
    q: "Kde v Brně podcast natáčíte?",
    a: "V\u00a0našem podcast studiu na\u00a0Cejlu 29/76 v\u00a0Brně, kousek od\u00a0centra. Kamery, světla i\u00a0mikrofony jsou připravené, stačí přijít.",
  },
];

const formOptions: InquiryOption[] = [
  { id: "pilot", label: "Pilot – první díl na zkoušku (4\u00a0990\u00a0Kč)", hint: "O čem bude podcast, kolik lidí bude mluvit…" },
  {
    id: "serie",
    label: "Série – 2 díly měsíčně (14\u00a0990\u00a0Kč / měsíc)",
    hint: "O čem bude podcast, kolik lidí bude mluvit, jak často chcete točit…",
  },
  { id: "dil", label: "Jeden díl (9\u00a0990\u00a0Kč)", hint: "O čem bude díl, kolik lidí bude mluvit…" },
  { id: "poradit", label: "Ještě nevím, poraďte mi", hint: "Pár vět o tom, co máš v hlavě. Doporučíme, jak začít…" },
];

export default function PodcastPage() {
  return (
    <main className="studio-page">
      <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            STUDIO_BUSINESS,
            {
              "@type": "Service",
              name: "Podcast na klíč v Brně",
              serviceType: "Natáčení podcastu",
              description: "Podcast studio v Brně: kameraman, světla, zvuk, střih i videa na sítě. Hotový díl do 7 dní.",
              url: `${SITE_URL}/podcast`,
              provider: { "@id": STUDIO_ID },
              areaServed: AREA_SERVED[0],
              offers: [
                { "@type": "Offer", name: "Pilot", price: "4990", priceCurrency: "CZK" },
                { "@type": "Offer", name: "Jeden díl", price: "9990", priceCurrency: "CZK" },
                { "@type": "Offer", name: "Série, 2 díly měsíčně", price: "14990", priceCurrency: "CZK" },
              ],
            },
            breadcrumbs([
              ["KUKIN Media", "/"],
              ["Podcast", "/podcast"],
            ]),
          ],
        }} />
      <section className="studio-hero">
        <HeroBackground image="/studio/images/gallery/podcast-sirka.jpg" position="76% center" video="/studio/video/herovideo1.mp4" />
        <ServiceTopbar brand="studio" />

        <div className="studio-hero-inner">
          <h1 className="headline studio-hero-title">
            <span className="hero-kicker">Podcast studio Brno</span>
            Podcast
            <span>na&nbsp;klíč.</span>
          </h1>
          <p className="studio-hero-lead">
            Přijdeš, mluvíš, odcházíš. Kamery, světla, zvuk, střih i&nbsp;videa na&nbsp;sítě řešíme my. Hotový díl máš do&nbsp;7
            dní.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PILOT_HREF} className="btn-primary btn-fx">
              Vyzkoušet za&nbsp;4&nbsp;990&nbsp;Kč <span aria-hidden>↗</span>
            </a>
            <a href="#cenik" className="btn-secondary btn-fx">
              Ceník podcastů <span aria-hidden>→</span>
            </a>
          </div>
          <HeroFacts facts={heroFacts} />
        </div>
      </section>

      <section className="studio-section podcast-why-section" id="proc">
        <div className="studio-section-heading">
          <Eyebrow>Proč podcast u&nbsp;nás</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Ty řešíš co, my řešíme jak.</h2>
          <p>
            Chceš vlastní podcast, ale&nbsp;nemáš čas, techniku ani střihače? Přesně tohle za&nbsp;tebe vyřešíme.
          </p>
        </div>
        <ul className="podcast-why">
          {benefits.map((item) => (
            <li key={item.title}>
              <span aria-hidden>✓</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="studio-section" id="galerie">
        <div className="studio-section-heading">
          <Eyebrow>Ze&nbsp;studia</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Takhle u&nbsp;nás vzniká podcast.</h2>
          <p>Kamery, světla a&nbsp;mikrofony jsou připravené. Ty si sedneš ke&nbsp;stolu a&nbsp;mluvíš.</p>
        </div>
        <div className="podcast-gallery">
          <Image
            alt="Podcast u kulatého stolu v KUKIN Studiu v Brně"
            className="podcast-gallery-main"
            height={1200}
            sizes="(max-width: 900px) 100vw, 66vw"
            src="/studio/images/gallery/podcast-sirka.jpg"
            width={1800}
          />
          <Image
            alt="Host podcastu u mikrofonu"
            height={1200}
            sizes="(max-width: 900px) 100vw, 33vw"
            src="/studio/images/gallery/podcast-detail.jpg"
            width={1800}
          />
          <Image
            alt="Podcastový rozhovor ve studiu"
            height={1200}
            sizes="(max-width: 900px) 100vw, 33vw"
            src="/studio/images/gallery/podcast-host.jpg"
            width={1800}
          />
        </div>
        <a
          className="podcast-episode"
          href="https://www.youtube.com/watch?v=3ULfywAHlis"
          rel="noopener noreferrer"
          target="_blank"
        >
          <div className="podcast-episode-thumb">
            <Image
              alt="KUKIN CAST #3 s Anežkou Margholdovou"
              height={720}
              sizes="(max-width: 900px) 100vw, 50vw"
              src="/studio/images/gallery/kukincast-3.jpg"
              width={1280}
            />
            <span aria-hidden className="podcast-episode-play">
              <svg viewBox="0 0 24 24">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
          </div>
          <div className="podcast-episode-text">
            <Eyebrow>Hotový díl &middot; KUKIN CAST #3</Eyebrow>
            <h3 className="headline">iPhone místo profi kamery. Co je vlastně UGC?</h3>
            <p>
              S&nbsp;content creatorkou Anežkou Margholdovou. Natočeno u&nbsp;nás ve&nbsp;studiu, přesně takhle
              může vypadat i&nbsp;tvůj podcast.
            </p>
            <span className="podcast-episode-cta">
              Pustit díl na&nbsp;YouTube <span aria-hidden>↗</span>
            </span>
          </div>
        </a>
      </section>

      <section className="studio-section" id="jak-to-funguje">
        <article className="studio-panel">
          <Eyebrow>Jak&nbsp;to funguje</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Od&nbsp;nápadu k&nbsp;podcastu za&nbsp;týden.</h2>
          <div className="studio-process-grid">
            {steps.map(([title, text], index) => (
              <article className="studio-process-card studio-step" key={title}>
                <p>{String(index + 1).padStart(2, "0")}</p>
                <h3>{title}</h3>
                <span>{text}</span>
              </article>
            ))}
          </div>
        </article>
      </section>

      <section className="studio-section" id="cenik">
        <div className="studio-section-heading">
          <Eyebrow>Ceník podcastů 2026</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Vyber si, jak&nbsp;začneš.</h2>
          <p>
            Díl podcastu do&nbsp;60&nbsp;minut, kameraman, střih a&nbsp;dodání jsou vždy v&nbsp;ceně. Nejsme plátci DPH, takže ceny jsou konečné.
          </p>
        </div>

        <div className="studio-plans">
          {plans.map((plan) => (
            <article className={`studio-plan${plan.featured ? " studio-plan-featured" : ""}`} key={plan.name}>
              <div className="studio-plan-head">
                <h3>{plan.name}</h3>
                {plan.badge ? <span className="studio-price-badge">{plan.badge}</span> : null}
              </div>
              <p className="studio-plan-price">
                <strong>{plan.price}</strong>
                {plan.unit ? <small>/ {plan.unit}</small> : null}
              </p>
              <p className="studio-plan-pitch">{plan.pitch}</p>
              <ul>
                {plan.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className={`${plan.featured ? "btn-primary" : "btn-secondary"} btn-fx studio-plan-cta`} href={plan.href}>
                {plan.cta} <span aria-hidden>↗</span>
              </a>
            </article>
          ))}
        </div>

        <article className="studio-panel studio-price-panel studio-price-panel-solo">
          <div className="studio-price-main">
            <Eyebrow>Příplatky k&nbsp;podcastu</Eyebrow>
            <p className="studio-price-intro">
              <strong>Moderátor v&nbsp;ceně není</strong> – přijď ve&nbsp;dvou s&nbsp;vlastní přípravou, nebo&nbsp;si ho připlať.
            </p>
            <PriceList rows={podcastExtras} />
          </div>
        </article>
      </section>

      <ContactSection
        instagram="kukinstudio"
        lead={"Stačí pár řádků o\u00a0tom, o\u00a0čem má podcast být. Ozveme se\u00a0do\u00a024\u00a0hodin, nebo\u00a0zavolej rovnou."}
        title={"Řekni nám o\u00a0svém podcastu."}
      >
        <InquiryForm categoryPrefix="Podcast" formId="podcast" optionLabel="Co tě zajímá" options={formOptions} />
      </ContactSection>

      <Faq items={faq} title={"Než se\u00a0pustíš do\u00a0podcastu."} />

      <StickyContactBar callLabel="Zavolat" ctaHref={PILOT_HREF} ctaLabel={"Pilot za\u00a04\u00a0990\u00a0Kč"} />
    </main>
  );
}
