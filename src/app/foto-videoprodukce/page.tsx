import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { WorkCard } from "@/components/WorkCard";
import { InquiryForm, type InquiryOption } from "@/components/InquiryForm";
import { ContactSection, Eyebrow, Faq, HeroFacts, ServiceTopbar, type FaqItem } from "@/components/ServicePage";
import { AREA_SERVED, breadcrumbs, JsonLd, ORG_ID, SITE_URL } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { LogoCarousel } from "../LogoCarousel";
import { StickyContactBar } from "../StickyContactBar";

export const metadata: Metadata = pageMetadata({
  title: "Videoprodukce Brno – reklamní, eventová a firemní videa",
  description:
    "Videoprodukce a focení v Brně: reklamní, eventová a firemní videa, produktové a firemní focení. Od nápadu a scénáře po finální střih. Natáčíme v Brně, po celém Česku i v Evropě.",
  path: "/foto-videoprodukce",
});

// Video and photo production for companies. Texts of the video types come
// from src/lib/showreel.ts; the NIKK numbers from the NIKK case study.

const INQUIRY_HREF = "#poptat-reklamni";

const heroFacts: Array<[string, string]> = [
  ["Na klíč", "scénář, natáčení i střih"],
  ["Celá Evropa", "natáčíme kdekoli"],
];

const work = [
  {
    title: "Reklamní videa",
    text: "Brandové spoty pro kampaně, reklamy na sítích a výkonnostní kreativu.",
    image: "/images/posters/hover/reklamni.jpg",
    video: "/video/hover/reklamni.mp4",
    href: "/portfolio#reklamni-videa",
    cta: "Ukázky reklamních videí",
  },
  {
    title: "Eventová videa",
    text: "Plesy, konference, firemní akce, jachty i hory. Cokoliv, kde se něco děje.",
    image: "/images/posters/hover/eventove.jpg",
    video: "/video/hover/eventove.mp4",
    href: "/portfolio#eventove-videa",
    cta: "Ukázky eventových videí",
  },
  {
    title: "Firemní videa",
    text: "Náborová videa, case studies nebo ukázka prostor a produktu. Na web i do prezentací.",
    image: "/images/posters/hover/firemni.jpg",
    video: "/video/hover/firemni.mp4",
    href: "/portfolio#firemni-videa",
    cta: "Ukázky firemních videí",
  },
  {
    title: "Focení",
    text: "Produktové, firemní a kreativní focení. Ve studiu v Brně, u vás nebo na místě.",
    image: "/studio/images/gallery/kreativni-set.jpg",
    href: "#poptat-foceni",
    cta: "Poptat focení",
  },
];

const nikkMetrics = [
  { value: "3 → 8", label: "velkých realizací ročně", context: "za jeden rok" },
  { value: "2×", label: "vyšší hodnota zakázky", context: "z cca 200 tis. na 400–500 tis. Kč" },
  { value: "⅓", label: "poptávek zmiňuje video nebo obsah", context: "odhad majitele firmy" },
];

const steps: Array<[string, string]> = [
  ["Ozveš se", "Napiš nebo zavolej. Stačí pár vět o tom, co potřebuješ."],
  ["Probereme zadání", "Ujasníme si cíl, kde video použiješ a kdy ho potřebuješ."],
  ["Pošleme nabídku", "Cenu připravíme podle rozsahu natáčení a střihu."],
  ["Natočíme a dodáme", "Natočíme u vás nebo ve studiu a dodáme hotové video i verze na sítě."],
];

const team = [
  {
    name: "Dominik Freml",
    role: "Kamera & obchod",
    note: "Postará se o vás, vaše přání a požadavky. Potkáte ho na place s kamerou v ruce.",
    image: "/images/posters/team/dominik-preview.jpg",
  },
  {
    name: "Mára Mlynář",
    role: "Střih & FPV",
    note: "Stříhá videa s marketingovým přesahem a létá s FPV drony.",
    image: "/images/posters/team/mara-preview.jpg",
  },
];

const faq: FaqItem[] = [
  {
    q: "Kolik stojí videoprodukce?",
    a: "Cenu připravíme podle rozsahu: kolik dní se točí, kolik lidí je potřeba na place a kolik verzí videa chceš. Napiš nám a do 24 hodin se ozveme.",
  },
  {
    q: "Natáčíte i mimo Brno?",
    a: "Ano. Sídlíme v Brně, ale natáčíme po celém Česku i v Evropě.",
  },
  {
    q: "Děláte i focení?",
    a: "Ano. Fotíme produkty, týmy i kreativní kampaně. Ve vlastním studiu v Brně, u vás ve firmě nebo kdekoli na místě.",
  },
  {
    q: "Uděláte i verze na sítě?",
    a: "Ano. Z natočeného materiálu připravíme i kratší videa na výšku pro Instagram, TikTok nebo YouTube Shorts.",
  },
];

const formOptions: InquiryOption[] = [
  { id: "reklamni", label: "Reklamní video", hint: "Co chceš propagovat, kde poběží reklama…" },
  { id: "eventove", label: "Eventové video", hint: "Jaká akce, kde a kdy se koná…" },
  { id: "firemni", label: "Firemní video", hint: "K čemu video bude, např. nábor, web, prezentace…" },
  { id: "foceni", label: "Focení", hint: "Co budeme fotit a kde fotky použijete…" },
  { id: "jine", label: "Něco jiného", hint: "Napiš, co máš v hlavě…" },
];

export default function VideoProductionPage() {
  return (
    <main className="studio-page">
      <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Videoprodukce Brno",
              serviceType: "Videoprodukce",
              description: "Reklamní, eventová a firemní videa a focení pro firmy. Od nápadu a scénáře po finální střih.",
              url: `${SITE_URL}/foto-videoprodukce`,
              provider: { "@id": ORG_ID },
              areaServed: AREA_SERVED,
            },
            breadcrumbs([
              ["KUKIN Media", "/"],
              ["Videoprodukce", "/foto-videoprodukce"],
            ]),
          ],
        }} />
      <section className="studio-hero">
        <HeroBackground image="/images/posters/showreel-hero.jpg" video="/video/showreel-hero.mp4" />
        <ServiceTopbar brand="media" />

        <div className="studio-hero-inner">
          <h1 className="headline studio-hero-title studio-hero-title-long">
            <span className="hero-kicker">Videoprodukce a&nbsp;focení Brno</span>
            Videoprodukce
            <span>v&nbsp;Brně.</span>
          </h1>
          <p className="studio-hero-lead">
            Reklamní, eventová a&nbsp;firemní videa i&nbsp;focení pro&nbsp;firmy. Od&nbsp;nápadu a&nbsp;scénáře po&nbsp;finální střih
            a&nbsp;verze na&nbsp;sítě.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={INQUIRY_HREF} className="btn-primary btn-fx">
              Nezávazně poptat <span aria-hidden>↗</span>
            </a>
            <a href="#ukazky" className="btn-secondary btn-fx">
              Ukázky práce <span aria-hidden>→</span>
            </a>
          </div>
          <HeroFacts facts={heroFacts} />
        </div>
      </section>

      <section className="studio-section" id="ukazky">
        <div className="studio-section-heading">
          <Eyebrow>Co natočíme</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Vizuál, který prodává za&nbsp;vás.</h2>
          <p>Ke&nbsp;každému projektu přistupujeme jinak. Přizpůsobíme se&nbsp;tomu, co vaše firma potřebuje: víc poptávek, lepší nábor, nebo&nbsp;silnější značku.</p>
        </div>
        <div className="studio-services studio-services-4">
          {work.map((item) => (
            <WorkCard
              href={item.href}
              image={item.image}
              key={item.title}
              label={item.cta}
              text={item.text}
              title={item.title}
              video={item.video}
            />
          ))}
        </div>
        <div className="mt-8">
          <Link className="btn-secondary btn-fx" href="/portfolio">
            Celé portfolio <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <section className="studio-section">
        <LogoCarousel label="Natáčeli jsme pro" />
      </section>

      <section className="studio-section" id="vysledky">
        <article className="studio-panel">
          <Eyebrow>Case study · NIKK Services</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Z&nbsp;3 na&nbsp;8 velkých realizací ročně.</h2>
          <p className="mt-4 max-w-2xl">
            Firemní video se&nbsp;stalo hlavní vizitkou NIKK Services. Spolu s&nbsp;webem a&nbsp;kampaněmi dnes firmě pomáhá získávat
            větší a&nbsp;dražší zakázky.
          </p>
          <div className="service-metrics">
            {nikkMetrics.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <p>{metric.value}</p>
                <span>{metric.label}</span>
                <small>{metric.context}</small>
              </div>
            ))}
          </div>
          <blockquote className="case-feature-quote">
            <p>„Video máme. A&nbsp;máme to lepší než&nbsp;konkurence.“</p>
            <cite>Dominik, NIKK Services</cite>
          </blockquote>
          <Link className="btn-secondary btn-fx mt-6" href="/case-study/nikk-services">
            Přečti si celý příběh <span aria-hidden>→</span>
          </Link>
        </article>
      </section>

      <section className="studio-section" id="jak-to-funguje">
        <article className="studio-panel">
          <Eyebrow>Jak&nbsp;to funguje</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Od&nbsp;nápadu k&nbsp;hotovému videu.</h2>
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

      <section className="studio-section" id="tym">
        <div className="studio-section-heading">
          <Eyebrow>Kdo za&nbsp;tím stojí</Eyebrow>
          <h2 className="headline mt-3 text-5xl md:text-7xl">Lidi za kamerou.</h2>
          <p>Mluvíš přímo s&nbsp;těmi, kdo tvoje video natočí a&nbsp;sestříhají. Bez&nbsp;prostředníků.</p>
        </div>
        <div className="service-team">
          {team.map((person) => (
            <article className="studio-service" key={person.name}>
              <div className="studio-service-photo">
                <Image alt={person.name} fill sizes="(max-width: 900px) 100vw, 40vw" src={person.image} />
              </div>
              <h3>{person.name}</h3>
              <p className="service-team-role">{person.role}</p>
              <p>{person.note}</p>
            </article>
          ))}
        </div>
      </section>

      <Faq items={faq} title={"Než nám napíšeš."} />

      <ContactSection
        instagram="kukinmedia"
        lead={"Napiš pár vět o tom, co potřebuješ. Ozveme se do 24 hodin, nebo zavolej rovnou."}
        title="Řekni nám o svém projektu."
      >
        <InquiryForm
          categoryPrefix="Video a foto"
          formId="video"
          optionLabel="Co potřebuješ natočit"
          options={formOptions}
          showTime={false}
        />
      </ContactSection>

      <StickyContactBar callLabel="Zavolat" ctaHref={INQUIRY_HREF} ctaLabel="Poptat natáčení" />
    </main>
  );
}
