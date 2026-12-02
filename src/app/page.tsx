"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { track } from "@/lib/tracking";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WorkCard } from "@/components/WorkCard";
import { LogoCarousel } from "./LogoCarousel";
import { StickyContactBar } from "./StickyContactBar";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";

type Language = "cs" | "en" | "de";

type PageCopy = {
  label: string;
  nav: {
    video: string;
    podcast: string;
    rental: string;
    caseStudies: string;
    contact: string;
  };
  heroKicker: string;
  heroTop: string;
  heroBottom: string;
  heroLead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  heroProof: string;
  heroProofLink: string;
  // The three services, each with its own page.
  servicesSection: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; lead: string; points: string[]; note: string; cta: string; href: string }>;
  };
  clientsLabel: string;
  showreelLabel: string;
  showreelTitle: string;
  portfolioCta: string;
  showreelItems: Array<{ title: string; meta: string; tone: string; href: string; image: string }>;
  caseStudy: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    cta: string;
  };
  // The strongest case study, shown large above the other case studies.
  featuredCase: {
    eyebrow: string;
    title: string;
    lead: string;
    metrics: Array<{ value: string; label: string; context: string }>;
    quote: string;
    quoteSource: string;
    cta: string;
    href: string;
    image: string;
    imageAlt: string;
  };
  caseStudiesSection: {
    eyebrow: string;
    title: string;
    intro: string;
    itemLabel: string;
    items: Array<{
      title: string;
      lead: string;
      body: string;
      cta: string;
      href: string;
      image?: string;
    }>;
  };
  aboutLabel: string;
  aboutTitle: string;
  aboutLead: string;
  aboutMembers: Array<{ name: string; role: string; note: string; video: string }>;
  sectionsLabel: string;
  sectionTitle: string;
  services: Array<{ title: string; desc: string; tag: string }>;
  processTitle: string;
  process: string[];
  contactTitle: string;
  contactLead: string;
  contactButton: string;
};

const copy: Record<Language, PageCopy> = {
  cs: {
    label: "",
    nav: {
      video: "Videoprodukce",
      podcast: "Podcast",
      rental: "Pronájem studia",
      caseStudies: "Case studies",
      contact: "Kontakt",
    },
    heroKicker: "Videoprodukce a\u00a0podcasty Brno",
    heroTop: "Vizuál, který",
    heroBottom: "prodává za\u00a0vás.",
    heroLead: "Reklamní, eventová a\u00a0firemní videa, focení a\u00a0podcasty na\u00a0klíč, od\u00a0nápadu po\u00a0finální střih.",
    ctaPrimary: "Napiš nám",
    ctaSecondary: "Naše služby",
    heroProof: "NIKK Services: po\u00a0novém videu z\u00a03 na\u00a08 velkých zakázek ročně.",
    heroProofLink: "Celý příběh",
    servicesSection: {
      eyebrow: "Služby",
      title: "S\u00a0čím ti pomůžeme.",
      items: [
        {
          title: "Foto a\u00a0videoprodukce",
          lead: "Video a\u00a0fotky, které prodávají tvoje služby.",
          points: [
            "Reklamní, eventová a\u00a0firemní videa",
            "Focení produktů, týmu a\u00a0prostorů",
            "Od\u00a0nápadu a\u00a0scénáře po\u00a0střih a\u00a0verze na\u00a0sítě",
          ],
          note: "Cenu připravíme podle rozsahu.",
          cta: "Ukázky a\u00a0postup",
          href: "/foto-videoprodukce",
        },
        {
          title: "Podcast na\u00a0klíč",
          lead: "Přijdeš, mluvíš, odcházíš. Hotový díl do\u00a07\u00a0dní.",
          points: [
            "Kameraman, světla, zvuk i\u00a0střih",
            "Krátká videa na\u00a0sítě z\u00a0každého dílu",
            "Natáčení v\u00a0našem studiu v\u00a0Brně",
          ],
          note: "Pilotní díl za\u00a04\u00a0990\u00a0Kč.",
          cta: "Ceník podcastů",
          href: "/podcast",
        },
        {
          title: "Pronájem studia",
          lead: "Připravené studio v\u00a0Brně pro\u00a0tvoje vlastní natáčení.",
          points: [
            "Celý prostor, světla, podcast kout a\u00a0fotoplátna",
            "Každý den 8–20\u00a0h, na\u00a02, 4 nebo\u00a08\u00a0hodin",
            "Volný termín si vybereš online, my ho potvrdíme",
          ],
          note: "Od\u00a0800\u00a0Kč za\u00a0hodinu.",
          cta: "Vybrat termín",
          href: "/pronajem-studia",
        },
      ],
    },
    clientsLabel: "Natáčeli jsme pro",
    showreelLabel: "",
    showreelTitle: "Portfolio",
    portfolioCta: "Celé portfolio",
    showreelItems: [
      {
        title: "Eventová videa",
        meta: "Plesy, konference, firemní akce, jachty i\u00a0hory. Cokoliv, kde se\u00a0něco děje.",
        tone: "",
        href: "/portfolio#eventove-videa",
        image: "/images/portfolio-previews/cz-eventova-videa.png",
      },
      {
        title: "Reklamní videa",
        meta: "Brandové spoty pro\u00a0kampaně, reklamy na\u00a0sítích a\u00a0výkonnostní kreativu.",
        tone: "",
        href: "/portfolio#reklamni-videa",
        image: "/images/portfolio-previews/cz-reklamni-videa.png",
      },
      {
        title: "Firemní videa",
        meta: "Náborová videa, case studies nebo\u00a0ukázka prostor a\u00a0produktu.",
        tone: "",
        href: "/portfolio#firemni-videa",
        image: "/images/portfolio-previews/cz-firemni-videa.png",
      },
    ],
    caseStudy: {
      eyebrow: "PECKA Z\u00a0NAŠÍ DÍLNY",
      title: "Life Passion",
      lead: "Jak\u00a0vzniká video, které má mít víc než\u00a0jen hezký obraz?",
      body: "Mrkni do\u00a0našeho procesu od\u00a0nápadu, přes\u00a0natáčecí den, až po\u00a0střih, zvuk a\u00a0finální výstup.",
      cta: "Mrkni na\u00a0case study",
    },
    featuredCase: {
      eyebrow: "Case study · NIKK Services",
      title: "Z\u00a03 na\u00a08 velkých realizací ročně.",
      lead: "Firemní video se\u00a0stalo hlavní vizitkou NIKK Services. Spolu s\u00a0webem a\u00a0kampaněmi dnes firmě pomáhá získávat větší a\u00a0dražší zakázky.",
      metrics: [
        { value: "3 → 8", label: "velkých realizací ročně", context: "za\u00a0jeden rok" },
        { value: "2×", label: "vyšší hodnota zakázky", context: "z\u00a0cca 200\u00a0tis. na\u00a0400–500\u00a0tis. Kč" },
        { value: "⅓", label: "poptávek zmiňuje video nebo\u00a0obsah", context: "odhad majitele firmy" },
      ],
      quote: "Video máme. A\u00a0máme to lepší než\u00a0konkurence.",
      quoteSource: "Dominik, NIKK Services",
      cta: "Přečti si celý příběh",
      href: "/case-study/nikk-services",
      image: "/images/case-studies/nikk-services/tym-cover.jpg",
      imageAlt: "Tým NIKK Services na\u00a0stavbě před\u00a0bagrem",
    },
    caseStudiesSection: {
      eyebrow: "Case studies",
      title: "Videa, která pro\u00a0firmu pracují.",
      intro: "Vybrané projekty, kde řešíme zadání, proces a\u00a0dopad videa v\u00a0reálném fungování značky.",
      itemLabel: "Case study",
      items: [
        {
          title: "Life Passion",
          lead: "Jak\u00a0vzniká video, které má mít víc než\u00a0jen hezký obraz?",
          body: "Pohled do\u00a0procesu od\u00a0nápadu přes\u00a0natáčecí den až po\u00a0střih, zvuk a\u00a0finální výstup.",
          cta: "Mrkni na\u00a0case study",
          href: "/case-study/life-passion",
          image: "/images/case-studies/life-passion/hero.png",
        },
      ],
    },
    aboutLabel: "",
    aboutTitle: "Tým",
    aboutLead: "Klikni na\u00a0medailonek a\u00a0přehraj video se\u00a0zvukem.",
    aboutMembers: [
      {
        name: "Dominik Freml",
        role: "DP & Sales",
        note: "Budu se\u00a0o\u00a0vás starat, řešit vaše přání a\u00a0požadavky – a\u00a0potkáte mě na\u00a0place s\u00a0kamerou v\u00a0ruce.",
        video: "/video/dominik1.mov",
      },
      {
        name: "Mára Mlynář",
        role: "Edit & FPV",
        note: "Primárně střihám videa, koukám na\u00a0videa s\u00a0marketingovým přesahem a\u00a0proháním FPV drony.",
        video: "/video/mara.mov",
      },
    ],
    sectionsLabel: "SLUŽBY",
    sectionTitle: "Co doručíme",
    services: [
      {
        title: "Brand Film",
        desc: "Silný příběh pro\u00a0launch produktu, web i\u00a0paid kampaně.",
        tag: "01",
      },
      {
        title: "Event Recap",
        desc: "Rychlý střih highlightů se\u00a0sound designem a\u00a0dynamikou.",
        tag: "02",
      },
      {
        title: "Social Burst",
        desc: "Sada short-form videí optimalizovaných pro\u00a0výkon.",
        tag: "03",
      },
    ],
    processTitle: "Jak\u00a0to funguje",
    process: [
      "Ozveš se",
      "Probereme co chceš",
      "Pošleme nabídku",
      "Natočíme",
      "Dodáme",
    ],
    contactTitle: "Řekni nám o\u00a0svém projektu.",
    contactLead: "Odpovídáme do\u00a024\u00a0hodin.",
    contactButton: "info@fremlosmedia.cz",
  },
  en: {
    label: "",
    nav: {
      video: "Video production",
      podcast: "Podcast",
      rental: "Studio rental",
      caseStudies: "Case studies",
      contact: "Contact",
    },
    heroKicker: "Video production and podcasts in Brno",
    heroTop: "Visuals that",
    heroBottom: "sell for you.",
    heroLead: "Commercial, event and corporate videos, photography and turnkey podcasts, from the first idea to the final cut.",
    ctaPrimary: "Write to us",
    ctaSecondary: "Our services",
    heroProof: "NIKK Services: from 3 to 8 major projects a\u00a0year after the new video.",
    heroProofLink: "Full story",
    servicesSection: {
      eyebrow: "Services",
      title: "How we can help.",
      items: [
        {
          title: "Photo & video production",
          lead: "Videos and photos that sell your services.",
          points: ["Commercial, event and corporate videos", "Product, team and space photography", "From idea and script to edit and social cuts"],
          note: "Priced to the scope of the project.",
          cta: "Work and process (in Czech)",
          href: "/foto-videoprodukce",
        },
        {
          title: "Turnkey podcast",
          lead: "Come in, talk, leave. Finished episode within 7 days.",
          points: ["Camera operator, lights, sound and edit", "Short social clips from every episode", "Recorded in our studio in Brno"],
          note: "Pilot episode for CZK 4,990.",
          cta: "Podcast pricing (in Czech)",
          href: "/podcast",
        },
        {
          title: "Studio rental",
          lead: "A\u00a0ready-to-use studio in Brno for your own shoot.",
          points: ["The whole space, lights, podcast corner and backdrops", "Daily 8 am–8 pm, for 2, 4 or 8 hours", "Pick a\u00a0free slot online, we confirm it"],
          note: "From CZK 800 per hour.",
          cta: "Book a\u00a0slot (in Czech)",
          href: "/pronajem-studia",
        },
      ],
    },
    clientsLabel: "We've shot for",
    showreelLabel: "",
    showreelTitle: "Portfolio",
    portfolioCta: "Full portfolio",
    showreelItems: [
      {
        title: "Event videos",
        meta: "Balls, conferences, company events, yachts and mountains. Anywhere something's happening.",
        tone: "",
        href: "/portfolio#eventove-videa",
        image: "/images/portfolio-previews/en-event-videos.png",
      },
      {
        title: "Commercial videos",
        meta: "Brand spots for campaigns, social ads and performance creatives.",
        tone: "",
        href: "/portfolio#reklamni-videa",
        image: "/images/portfolio-previews/en-commercial-videos.png",
      },
      {
        title: "Corporate videos",
        meta: "Recruitment videos, case studies, or showcases of spaces and products.",
        tone: "",
        href: "/portfolio#firemni-videa",
        image: "/images/portfolio-previews/en-corporate-videos.png",
      },
    ],
    caseStudy: {
      eyebrow: "FROM OUR WORKSHOP",
      title: "Life Passion",
      lead: "How do\u00a0you make a\u00a0video that is more than just a\u00a0good-looking image?",
      body: "Take a\u00a0look inside our process from the idea, through the shoot day, to edit, sound, and final output.",
      cta: "View the case study",
    },
    featuredCase: {
      eyebrow: "Case study · NIKK Services",
      title: "From 3 to 8 major projects a\u00a0year.",
      lead: "A\u00a0company film became NIKK Services' main calling card. Together with the website and ad campaigns, it now helps the company win larger, higher-value jobs.",
      metrics: [
        { value: "3 → 8", label: "major projects per year", context: "within one year" },
        { value: "2×", label: "higher project value", context: "from approx. CZK 200k to 400–500k" },
        { value: "⅓", label: "of enquiries mention the video or content", context: "owner's estimate" },
      ],
      quote: "We've got video. And ours is better than the competition's.",
      quoteSource: "Dominik, NIKK Services",
      cta: "Read the full story",
      href: "/case-study/nikk-services",
      image: "/images/case-studies/nikk-services/tym-cover.jpg",
      imageAlt: "The NIKK Services crew on site in front of an excavator",
    },
    caseStudiesSection: {
      eyebrow: "Case studies",
      title: "Videos that work for the business.",
      intro: "Selected projects focused on the brief, the process, and the role of video in a\u00a0brand's real-world growth.",
      itemLabel: "Case study",
      items: [
        {
          title: "Life Passion",
          lead: "How do\u00a0you make a\u00a0video that is more than just a\u00a0good-looking image?",
          body: "A\u00a0look inside the process from the idea, through the shoot day, to edit, sound, and final output.",
          cta: "View the case study",
          href: "/case-study/life-passion",
          image: "/images/case-studies/life-passion/hero.png",
        },
      ],
    },
    aboutLabel: "",
    aboutTitle: "Team",
    aboutLead: "Click on a\u00a0profile card and play the video with sound.",
    aboutMembers: [
      {
        name: "Dominik Freml",
        role: "DP & Sales",
        note: "I’ll take care of you, handle your wishes and requirements — and you’ll meet me on set with a\u00a0camera in my hand.",
        video: "/video/dominik1.mov",
      },
      {
        name: "Mára Mlynář",
        role: "Edit & FPV",
        note: "I\u00a0primarily edit videos, look at videos through a\u00a0marketing lens, and fly FPV drones.",
        video: "/video/mara.mov",
      },
    ],
    sectionsLabel: "SERVICES",
    sectionTitle: "What we deliver",
    services: [
      {
        title: "Brand Film",
        desc: "Narrative-first videos for launches, websites, and ads.",
        tag: "01",
      },
      {
        title: "Event Recap",
        desc: "High-energy event highlights with designed sound and pace.",
        tag: "02",
      },
      {
        title: "Social Burst",
        desc: "A\u00a0short-form package tuned for paid and organic channels.",
        tag: "03",
      },
    ],
    processTitle: "How it works",
    process: [
      "You reach out",
      "We discuss what you want",
      "We send an offer",
      "We shoot",
      "We deliver",
    ],
    contactTitle: "Tell us about your project.",
    contactLead: "We reply within 24 hours.",
    contactButton: "info@fremlosmedia.cz",
  },
  de: {
    label: "",
    nav: {
      video: "Videoproduktion",
      podcast: "Podcast",
      rental: "Studiomiete",
      caseStudies: "Case studies",
      contact: "Kontakt",
    },
    heroKicker: "Videoproduktion und Podcasts in Brünn",
    heroTop: "Bilder, die",
    heroBottom: "für dich verkaufen.",
    heroLead: "Werbe-, Event- und Unternehmensvideos, Fotografie und Podcasts aus einer Hand, von der Idee bis zum finalen Schnitt.",
    ctaPrimary: "Schreib uns",
    ctaSecondary: "Unsere Leistungen",
    heroProof: "NIKK Services: nach dem neuen Video von 3 auf 8 große Aufträge pro\u00a0Jahr.",
    heroProofLink: "Ganze Geschichte",
    servicesSection: {
      eyebrow: "Leistungen",
      title: "Wobei wir helfen.",
      items: [
        {
          title: "Foto- & Videoproduktion",
          lead: "Videos und Fotos, die deine Leistungen verkaufen.",
          points: ["Werbe-, Event- und Unternehmensvideos", "Produkt-, Team- und Raumfotografie", "Von Idee und Drehbuch bis Schnitt und Social-Versionen"],
          note: "Preis nach Umfang des Projekts.",
          cta: "Arbeiten und Ablauf (auf Tschechisch)",
          href: "/foto-videoprodukce",
        },
        {
          title: "Podcast aus einer Hand",
          lead: "Kommen, reden, gehen. Fertige Folge in 7 Tagen.",
          points: ["Kameramann, Licht, Ton und Schnitt", "Kurze Social-Clips aus jeder Folge", "Aufnahme in unserem Studio in Brünn"],
          note: "Pilotfolge für 4.990 CZK.",
          cta: "Podcast-Preise (auf Tschechisch)",
          href: "/podcast",
        },
        {
          title: "Studiomiete",
          lead: "Ein fertig eingerichtetes Studio in Brünn für deinen eigenen Dreh.",
          points: ["Der ganze Raum, Licht, Podcast-Ecke und Hintergründe", "Täglich 8–20 Uhr, für 2, 4 oder 8 Stunden", "Freien Termin online wählen, wir bestätigen ihn"],
          note: "Ab 800 CZK pro\u00a0Stunde.",
          cta: "Termin wählen (auf Tschechisch)",
          href: "/pronajem-studia",
        },
      ],
    },
    clientsLabel: "Wir haben gedreht für",
    showreelLabel: "",
    showreelTitle: "Portfolio",
    portfolioCta: "Ganzes Portfolio",
    showreelItems: [
      {
        title: "Eventvideos",
        meta: "Bälle, Konferenzen, Firmenevents, Yachten und Berge. Überall, wo etwas los ist.",
        tone: "",
        href: "/portfolio#eventove-videa",
        image: "/images/portfolio-previews/de-eventvideos.png",
      },
      {
        title: "Werbevideos",
        meta: "Markenspots für Kampagnen, Social Ads und Performance-Creatives.",
        tone: "",
        href: "/portfolio#reklamni-videa",
        image: "/images/portfolio-previews/de-werbevideos.png",
      },
      {
        title: "Unternehmensvideos",
        meta: "Recruiting-Videos, Case Studies oder Präsentationen von Räumen und Produkten.",
        tone: "",
        href: "/portfolio#firemni-videa",
        image: "/images/portfolio-previews/de-firmenvideos.png",
      },
    ],
    caseStudy: {
      eyebrow: "AUS UNSERER WERKSTATT",
      title: "Life Passion",
      lead: "Wie entsteht ein Video, das mehr kann als nur gut aussehen?",
      body: "Schau in unseren Prozess vom Konzept über den Drehtag bis zu Schnitt, Sound und finalem Output.",
      cta: "Case Study ansehen",
    },
    featuredCase: {
      eyebrow: "Case Study · NIKK Services",
      title: "Von 3 auf 8 große Projekte pro\u00a0Jahr.",
      lead: "Ein Imagefilm wurde zur wichtigsten Visitenkarte von NIKK Services. Zusammen mit Website und Kampagnen hilft er heute, größere und wertvollere Aufträge zu gewinnen.",
      metrics: [
        { value: "3 → 8", label: "große Projekte pro\u00a0Jahr", context: "innerhalb eines Jahres" },
        { value: "2×", label: "höherer Auftragswert", context: "von ca. 200 Tsd. auf 400–500 Tsd. CZK" },
        { value: "⅓", label: "der Anfragen erwähnt Video oder Content", context: "Schätzung des Inhabers" },
      ],
      quote: "Video haben wir. Und unseres ist besser als das der Konkurrenz.",
      quoteSource: "Dominik, NIKK Services",
      cta: "Ganze Geschichte lesen",
      href: "/case-study/nikk-services",
      image: "/images/case-studies/nikk-services/tym-cover.jpg",
      imageAlt: "Das Team von NIKK Services auf der Baustelle vor einem Bagger",
    },
    caseStudiesSection: {
      eyebrow: "Case studies",
      title: "Videos, die für dein Unternehmen arbeiten.",
      intro: "Ausgewählte Projekte mit Briefing, Prozess und Wirkung von Video im echten Markenauftritt.",
      itemLabel: "Case Study",
      items: [
        {
          title: "Life Passion",
          lead: "Wie entsteht ein Video, das mehr kann als nur gut aussehen?",
          body: "Ein Blick in unseren Prozess vom Konzept über den Drehtag bis zu Schnitt, Sound und finalem Output.",
          cta: "Case Study ansehen",
          href: "/case-study/life-passion",
          image: "/images/case-studies/life-passion/hero.png",
        },
      ],
    },
    aboutLabel: "",
    aboutTitle: "Team",
    aboutLead: "Klicke auf ein Profil und spiele das Video mit Ton ab.",
    aboutMembers: [
      {
        name: "Dominik Freml",
        role: "DP & Sales",
        note: "Ich kümmere mich um euch, löse eure Wünsche und Anforderungen – und ihr trefft mich am Set mit der Kamera in der Hand.",
        video: "/video/dominik1.mov",
      },
      {
        name: "Mára Mlynář",
        role: "Edit & FPV",
        note: "Ich schneide hauptsächlich Videos, schaue auf Videos mit Marketing-Blick und jage FPV-Drohnen.",
        video: "/video/mara.mov",
      },
    ],
    sectionsLabel: "LEISTUNGEN",
    sectionTitle: "Was wir liefern",
    services: [
      {
        title: "Brand Film",
        desc: "Starke Story für Produktlaunch, Website und Paid-Kampagnen.",
        tag: "01",
      },
      {
        title: "Event Recap",
        desc: "Schneller Highlightschnitt mit Sounddesign und Dynamik.",
        tag: "02",
      },
      {
        title: "Social Burst",
        desc: "Kurzvideo-Paket, optimiert für Performance.",
        tag: "03",
      },
    ],
    processTitle: "So funktioniert es",
    process: [
      "Du meldest dich",
      "Wir besprechen, was du willst",
      "Wir schicken ein Angebot",
      "Wir drehen",
      "Wir liefern",
    ],
    contactTitle: "Erzähl uns von deinem Projekt.",
    contactLead: "Wir antworten innerhalb von 24 Stunden.",
    contactButton: "info@fremlosmedia.cz",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("cs");
  const [scrollY, setScrollY] = useState(0);
  const [heroFrameAspectRatio, setHeroFrameAspectRatio] = useState("16 / 9");
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: "eventove-videa",
    budget: "",
    deadline: "",
    message: "",
    website: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");

  const content = useMemo(() => copy[language], [language]);

  // The cookie bar and footer follow <html lang>; other pages are in Czech.
  useEffect(() => {
    document.documentElement.lang = language;
    return () => {
      document.documentElement.lang = "cs";
    };
  }, [language]);
  const rootRef = useRef<HTMLElement>(null);
  const aboutVideoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.location.hash) {
      return;
    }

    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) {
      return;
    }

    window.setTimeout(() => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);
  }, []);

  useEffect(() => {
    if (!showreelOpen) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [showreelOpen]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-animate]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-tilt]");

    const onMove = (el: HTMLElement, ev: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width;
      const y = (ev.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * 14;
      const ry = (x - 0.5) * 18;
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
      el.style.setProperty("--tz", "14px");
    };

    const handlers = Array.from(cards).map((el) => {
      const move = (ev: PointerEvent) => onMove(el, ev);
      const leave = () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--tz", "0px");
      };

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);

      return { el, move, leave };
    });

    return () => {
      handlers.forEach(({ el, move, leave }) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        // Explicit end values: the language animation below starts on the
        // same elements, and .from() would take its hidden state as the end.
        .fromTo(".hero-line", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.1 })
        .fromTo(".hero-sub", { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.65")
        // Only the two hero buttons. The end values are explicit, because
        // .from() can pick up a half-finished position and leave them there.
        .fromTo(
          ".btn-primary.lang-animate, .btn-secondary.lang-animate",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.12 },
          "-=0.45",
        )
        .from(".video-frame", { scale: 0.85, opacity: 0, rotate: 6, duration: 0.8, clearProps: "transform" }, "-=0.55")
        .from(".logo-carousel", { opacity: 0, y: 20, duration: 0.5 }, "-=0.45");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lang-animate",
        { y: 20, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.56, ease: "power3.out", stagger: 0.04 },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [language]);

  const heroOffset = Math.min(scrollY * 0.16, 120);
  const orbitOffset = Math.min(scrollY * 0.11, 92);
  const formCopy =
    language === "cs"
      ? {
          title: "Kontaktní formulář",
          lead: "Napiš stručně zadání a\u00a0my se\u00a0ozveme do\u00a024\u00a0hodin.",
          name: "Jméno",
          email: "E-mail",
          phone: "Telefon",
          contactHint: "Stačí e-mail nebo\u00a0telefon, ať se\u00a0ti můžeme ozvat.",
          optional: "(nepovinné)",
          call: "Zavolat",
          stickyCta: "Poptat natáčení",
          company: "Firma",
          category: "Typ videa",
          budget: "Rozpočet",
          deadline: "Termín",
          message: "Zpráva",
          submit: "Odeslat poptávku",
          privacy: "Údaje použijeme k\u00a0vyřízení poptávky.",
          privacyLink: "Jak s\u00a0nimi zacházíme",
          success: "Díky, poptávku máme. Brzy se\u00a0ozveme.",
          error: "Odeslání se\u00a0nepovedlo. Zkus to znovu nebo\u00a0napiš na\u00a0info@fremlosmedia.cz.",
        }
      : language === "de"
        ? {
            title: "Kontaktformular",
            lead: "Beschreibe kurz deine Anfrage und wir melden uns innerhalb von 24 Stunden.",
            name: "Name",
            email: "E-Mail",
            phone: "Telefon",
            contactHint: "E-Mail oder Telefon reicht, damit wir uns melden können.",
            optional: "(optional)",
            call: "Anrufen",
            stickyCta: "Anfrage senden",
            company: "Firma",
            category: "Video-Typ",
            budget: "Budget",
            deadline: "Termin",
            message: "Nachricht",
            submit: "Anfrage senden",
            privacy: "Wir nutzen deine Daten, um deine Anfrage zu bearbeiten.",
            privacyLink: "Datenschutz (auf Tschechisch)",
            success: "Danke, wir haben deine Anfrage erhalten und melden uns in Kürze.",
            error: "Senden fehlgeschlagen. Versuche es erneut oder schreibe an info@fremlosmedia.cz.",
          }
      : {
          title: "Contact form",
          lead: "Share your brief and we will get back within 24 hours.",
          name: "Name",
          email: "E-mail",
          phone: "Phone",
          contactHint: "E-mail or phone is enough, so we can get back to you.",
          optional: "(optional)",
          call: "Call",
          stickyCta: "Get a quote",
          company: "Company",
          category: "Video type",
          budget: "Budget",
          deadline: "Deadline",
          message: "Message",
          submit: "Send inquiry",
          privacy: "We use your details to handle your inquiry.",
          privacyLink: "Privacy notice (in Czech)",
          success: "Thanks, we got your inquiry and will reply shortly.",
          error: "Sending failed. Please try again or contact info@fremlosmedia.cz.",
        };

  const setField =
    (field: keyof typeof formData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setFormData((prev) => {
        if (field === "category") {
          return {
            ...prev,
            category: nextValue,
            deadline: nextValue === "eventove-videa" ? prev.deadline : "",
          };
        }

        return { ...prev, [field]: nextValue };
      });
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("submitting");
    setFormMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      let payload: { ok?: boolean; message?: string } = {};
      try {
        payload = (await response.json()) as { ok?: boolean; message?: string };
      } catch {
        payload = {};
      }

      if (!response.ok || !payload.ok) {
        throw new Error(formCopy.error);
      }

      // The API also says OK to bots caught by the hidden field.
      if (!formData.website) {
        track("generate_lead", { form_id: "homepage", service: formData.category });
      }
      setFormStatus("success");
      setFormMessage(formCopy.success);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        category: "eventove-videa",
        budget: "",
        deadline: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setFormStatus("error");
      setFormMessage(error instanceof Error ? error.message : formCopy.error);
    }
  };

  const toggleAboutCard = (index: number) => {
    const target = aboutVideoRefs.current[index];
    if (!target) {
      return;
    }

    if (target.paused) {
      target.muted = false;
      void target.play();
      return;
    }

    target.pause();
  };

  return (
    <>
      <main className="relative overflow-hidden pb-24" id="top" ref={rootRef}>
        <div className="video-bg-wrap" aria-hidden>
          <div className="video-overlay" />
        </div>

        <div className="noise-layer" />
        <div className="orb orb-a" style={{ transform: `translateY(${orbitOffset}px)` }} />
        <div className="orb orb-b" style={{ transform: `translateY(${-orbitOffset}px)` }} />

        <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 pt-7">
          <header className="topbar mb-14 flex items-center justify-between">
            <a className="brand-lockup" href="#top">
              <Image alt="KUKIN Media" className="brand-logo" height={159} priority src="/logo/kukin-media-logo-white.png" width={583} />
            </a>
            <nav className={`top-nav ${menuOpen ? "is-open" : ""}`} aria-label="Hlavní navigace">
              <Link href="/foto-videoprodukce" onClick={() => setMenuOpen(false)}>{content.nav.video}</Link>
              <Link href="/podcast" onClick={() => setMenuOpen(false)}>{content.nav.podcast}</Link>
              <Link href="/pronajem-studia" onClick={() => setMenuOpen(false)}>{content.nav.rental}</Link>
              <Link href="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
              <a href="#contact-form" onClick={() => setMenuOpen(false)}>{content.nav.contact}</a>
            </nav>
            <div className="topbar-actions">
              <div className="lang-switch">
                <button onClick={() => setLanguage("cs")} type="button" className={language === "cs" ? "active" : ""}>
                  CZ
                </button>
                <button onClick={() => setLanguage("en")} type="button" className={language === "en" ? "active" : ""}>
                  EN
                </button>
                <button onClick={() => setLanguage("de")} type="button" className={language === "de" ? "active" : ""}>
                  DE
                </button>
              </div>
              <button
                className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
                type="button"
                aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </header>

          <div className="my-auto grid items-end gap-8 md:grid-cols-[1.5fr_1fr]">
            <div className="scroll-reveal" data-animate>
              <p className="lang-animate mb-5 text-xs font-bold tracking-[0.25em] text-orange-300 uppercase">{content.label}</p>
              <h1 className="headline hero-title" style={{ transform: `translateY(${heroOffset}px)` }}>
                <span className="hero-kicker lang-animate">{content.heroKicker}</span>
                <span className="hero-line lang-animate block">{content.heroTop}</span>
                <span className="hero-line lang-animate block text-orange-300">{content.heroBottom}</span>
              </h1>
              <p className="hero-sub lang-animate mt-6 max-w-lg text-base text-zinc-300 md:text-lg">{content.heroLead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact-form" className="btn-primary btn-fx lang-animate">
                  {content.ctaPrimary}
                  <span aria-hidden>↗</span>
                </a>
                <a href="#sluzby" className="btn-secondary btn-fx lang-animate">
                  {content.ctaSecondary}
                  <span aria-hidden>→</span>
                </a>
              </div>
              <p className="hero-proof lang-animate">
                {content.heroProof}{" "}
                <Link href="/case-study/nikk-services">
                  {content.heroProofLink} <span aria-hidden>→</span>
                </Link>
              </p>
            </div>

            <div className="scroll-reveal" data-animate>
              <article
                className="video-frame hero-showreel-card"
                onClick={() => setShowreelOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setShowreelOpen(true);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="frame-badge">LIVE CUT</div>
                <div className="frame-inner" style={{ aspectRatio: heroFrameAspectRatio }}>
                  <video
                    autoPlay
                    className="frame-video"
                    loop
                    muted
                    onLoadedMetadata={(event) => {
                      const { videoWidth, videoHeight } = event.currentTarget;
                      if (videoWidth > 0 && videoHeight > 0) {
                        setHeroFrameAspectRatio(`${videoWidth} / ${videoHeight}`);
                      }
                    }}
                    playsInline
                    preload="auto"
                    src="/video/showreel.mp4"
                  />
                </div>
                <p className="mt-4 text-xs tracking-[0.22em] text-zinc-300 uppercase">SHOWREEL</p>
              </article>
            </div>
          </div>

          <LogoCarousel className="mt-16 mb-10" label={content.clientsLabel} />
        </section>

        <section className="mx-auto mt-20 w-full max-w-6xl px-5" id="sluzby">
          <div className="mb-8 scroll-reveal lang-animate" data-animate>
            <p className="text-xs font-bold tracking-[0.26em] text-orange-300 uppercase">{content.servicesSection.eyebrow}</p>
            <h2 className="headline mt-3 text-5xl md:text-7xl">{content.servicesSection.title}</h2>
          </div>
          <div className="service-cards">
            {content.servicesSection.items.map((item) => (
              <Link className="service-card scroll-reveal lang-animate" data-animate href={item.href} key={item.href}>
                <div className="service-card-head">
                  <span className="service-card-icon">
                    <ServiceIcon
                      kind={item.href === "/podcast" ? "podcast" : item.href === "/pronajem-studia" ? "studio" : "video"}
                    />
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <p className="service-card-lead">{item.lead}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="service-card-note">{item.note}</p>
                <span className="btn-secondary btn-fx service-card-cta">
                  {item.cta}
                  <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 w-full max-w-6xl px-5" id="case-studies">
          <div className="mb-8 scroll-reveal lang-animate" data-animate>
            <p className="text-xs font-bold tracking-[0.26em] text-orange-300 uppercase">{content.caseStudiesSection.eyebrow}</p>
            <h2 className="headline mt-3 text-5xl md:text-7xl">{content.caseStudiesSection.title}</h2>
            <p className="mt-4 max-w-2xl text-zinc-300">{content.caseStudiesSection.intro}</p>
          </div>
          <article className="case-feature scroll-reveal lang-animate" data-animate>
            <div className="case-feature-cover">
              <Image
                alt={content.featuredCase.imageAlt}
                fill
                priority={false}
                sizes="(max-width: 1400px) 100vw, 1400px"
                src={content.featuredCase.image}
              />
              <div className="case-feature-cover-text">
                <p className="text-xs font-bold tracking-[0.26em] text-orange-300 uppercase">{content.featuredCase.eyebrow}</p>
                <h3 className="headline case-feature-title mt-3">{content.featuredCase.title}</h3>
              </div>
            </div>
            <div className="case-feature-body">
              <div className="case-feature-copy">
                <p className="max-w-xl text-lg leading-7 text-zinc-200">{content.featuredCase.lead}</p>
                <blockquote className="case-feature-quote">
                  <p>„{content.featuredCase.quote}“</p>
                  <cite>{content.featuredCase.quoteSource}</cite>
                </blockquote>
                <Link className="btn-primary btn-fx case-feature-cta" href={content.featuredCase.href}>
                  {content.featuredCase.cta}
                  <span aria-hidden>↗</span>
                </Link>
              </div>
              <div className="case-feature-metrics">
                {content.featuredCase.metrics.map((metric) => (
                  <div className="metric-card case-feature-metric" key={metric.label}>
                    <p>{metric.value}</p>
                    <div>
                      <span>{metric.label}</span>
                      <small>{metric.context}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <div className="case-study-grid">
            {content.caseStudiesSection.items.map((item) => (
              <Link
                className="case-teaser scroll-reveal lang-animate"
                data-animate
                href={item.href}
                key={item.href}
              >
                <div className="case-teaser-copy">
                  <div className="case-teaser-text">
                    <p className="text-xs font-bold tracking-[0.26em] text-orange-300 uppercase">{content.caseStudiesSection.itemLabel}</p>
                    <h3 className="headline mt-3 text-3xl md:text-4xl">{item.title}</h3>
                    <p className="case-teaser-lead mt-4 max-w-xl text-lg text-zinc-100">{item.lead}</p>
                    <p className="case-teaser-body mt-3 max-w-xl text-sm leading-6 text-zinc-300">{item.body}</p>
                  </div>
                  <span className="btn-primary btn-fx case-teaser-cta">
                    {item.cta}
                    <span aria-hidden>↗</span>
                  </span>
                </div>
                <div className="case-teaser-bottom">
                  <div
                    className={`case-teaser-media ${
                      item.href.includes("life-passion") ? "case-teaser-media-life-passion" : ""
                    }`}
                    aria-hidden="true"
                  >
                    {item.image ? (
                      <Image
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        src={item.image}
                      />
                    ) : null}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 w-full max-w-6xl px-5" id="showreel">
          <div className="mb-10 scroll-reveal" data-animate>
            <p className="lang-animate text-xs tracking-[0.26em] text-zinc-300 uppercase">{content.showreelLabel}</p>
            <h2 className="headline lang-animate mt-3 text-5xl md:text-7xl">{content.showreelTitle}</h2>
          </div>
          <div className="studio-services work-cards-3" id="portfolio-cards">
            {content.showreelItems.map((item) => {
              const slug = item.href.includes("eventove") ? "eventove" : item.href.includes("reklamni") ? "reklamni" : "firemni";
              return (
                <WorkCard
                  href={item.href}
                  image={`/images/posters/hover/${slug}.jpg`}
                  key={item.href}
                  label={item.title}
                  text={item.meta}
                  title={item.title}
                  video={`/video/hover/${slug}.mp4`}
                />
              );
            })}
          </div>
          <div className="mt-8">
            <Link className="btn-secondary btn-fx" href="/portfolio">
              {content.portfolioCta} <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-24 w-full max-w-6xl px-5">
          <div className="scroll-reveal is-visible">
            <p className="text-xs tracking-[0.26em] text-zinc-300 uppercase">{content.aboutLabel}</p>
            <h2 className="headline mt-3 text-5xl md:text-7xl">{content.aboutTitle}</h2>
            <p className="mt-4 max-w-xl text-zinc-200">{content.aboutLead}</p>
          </div>

          <div className="about-stage">
            {content.aboutMembers.map((member, index) => {
              const roleColor = index % 2 === 0 ? "var(--orange)" : "var(--cyan)";
              const poster = member.video.includes("dominik1.mov")
                ? "/images/posters/team/dominik-preview.jpg"
                : "/images/posters/team/mara-preview.jpg";

              return (
                <article
                  className="about-card"
                  key={`${member.name}-${index}`}
                  onClick={() => toggleAboutCard(index)}
                >
                  <div className="about-card-media">
                    <video
                      muted
                      poster={poster}
                      playsInline
                      preload="none"
                      ref={(el) => {
                        aboutVideoRefs.current[index] = el;
                      }}
                      src={member.video}
                    />
                  </div>
                  <div className="about-card-meta about-card-meta-inline">
                    <h3 className="text-3xl font-bold">
                      {member.name.split(" ").map((namePart) => (
                        <span className="block" key={namePart}>
                          {namePart}
                        </span>
                      ))}
                    </h3>
                    <p className="text-sm tracking-[0.14em] uppercase" style={{ color: roleColor }}>
                      {member.role}
                    </p>
                    <p className="mt-3 text-zinc-200">{member.note}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto mt-24 w-full max-w-6xl px-5">
          <article className="process-shell scroll-reveal lang-animate" data-animate>
            <h2 className="headline text-4xl md:text-6xl">{content.processTitle}</h2>
            <div className="process-grid mt-7">
              {content.process.map((step, idx) => (
                <article className="process-card" key={step} style={{ "--i": idx } as React.CSSProperties}>
                  <p className="process-num">{idx + 1}</p>
                  <p className="process-text">{step}</p>
                </article>
              ))}
            </div>
          </article>
        </section>

        <section className="mx-auto mt-24 w-full max-w-6xl px-5" id="contact-form">
          <article className="cta-shell scroll-reveal lang-animate" data-animate>
            <h2 className="headline text-4xl md:text-7xl">{content.contactTitle}</h2>
            <p className="mt-4 text-zinc-200">{content.contactLead}</p>
            <div className="contact-grid mt-8">
              <address className="contact-details">
                <a className="cta-mail" href="mailto:info@fremlosmedia.cz">
                  {content.contactButton}
                </a>
                <a className="cta-mail" href="tel:+420739803734">
                  +420&nbsp;739&nbsp;803&nbsp;734
                </a>
                <span className="contact-person">Dominik Freml</span>
                <a
                  className="contact-address"
                  href="https://www.google.com/search?kgmid=/g/11vy133vzf"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  KUKIN Studio
                  <br />
                  Cejl 29/76, 602 00 Brno
                </a>
              </address>
              <form
                className="contact-form"
                data-clarity-mask="true"
                data-track-form="homepage"
                id="contact-form-form"
                onSubmit={handleSubmit}
              >
                <p className="text-sm tracking-[0.18em] text-zinc-300 uppercase">{formCopy.title}</p>
                <p className="mt-2 text-zinc-300">{formCopy.lead}</p>

                <div className="form-row mt-6">
                  <label>
                    {formCopy.name}
                    <input autoComplete="name" onChange={setField("name")} required type="text" value={formData.name} />
                  </label>
                  <label>
                    {formCopy.company} <span className="form-optional">{formCopy.optional}</span>
                    <input autoComplete="organization" onChange={setField("company")} type="text" value={formData.company} />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    {formCopy.email}
                    <input
                      autoComplete="email"
                      onChange={setField("email")}
                      required={!formData.phone.trim()}
                      type="email"
                      value={formData.email}
                    />
                  </label>
                  <label>
                    {formCopy.phone}
                    <input
                      autoComplete="tel"
                      onChange={setField("phone")}
                      required={!formData.email.trim()}
                      type="tel"
                      value={formData.phone}
                    />
                  </label>
                </div>
                <p className="form-hint">{formCopy.contactHint}</p>

                <div className="form-row">
                  <label>
                    {formCopy.category}
                    <select onChange={setField("category")} value={formData.category}>
                      <option value="eventove-videa">
                        {language === "cs" ? "Eventová videa" : language === "de" ? "Eventvideos" : "Event videos"}
                      </option>
                      <option value="reklamni-videa">
                        {language === "cs" ? "Reklamní videa" : language === "de" ? "Werbevideos" : "Commercial videos"}
                      </option>
                      <option value="firemni-videa">
                        {language === "cs" ? "Firemní videa" : language === "de" ? "Unternehmensvideos" : "Corporate videos"}
                      </option>
                      <option value="studio-podcasty-rozhovory">
                        {language === "cs" ? "Podcasty & rozhovory" : language === "de" ? "Podcasts & Interviews" : "Podcasts & interviews"}
                      </option>
                      <option value="studio-talking-head">
                        Talking head
                      </option>
                      <option value="studio-produkty">
                        {language === "cs" ? "Produkty" : language === "de" ? "Produkte" : "Products"}
                      </option>
                      <option value="studio-firemni-obsah">
                        {language === "cs" ? "Firemní obsah" : language === "de" ? "Unternehmenscontent" : "Company content"}
                      </option>
                      <option value="studio-pronajem">
                        {language === "cs" ? "Pronájem studia" : language === "de" ? "Studiovermietung" : "Studio rental"}
                      </option>
                    </select>
                  </label>
                  <label>
                    {formCopy.budget} <span className="form-optional">{formCopy.optional}</span>
                    <select onChange={setField("budget")} value={formData.budget}>
                      <option value="">
                        {language === "cs" ? "Vyber rozpočet" : language === "de" ? "Budget auswählen" : "Select budget"}
                      </option>
                      <option value="do-20000">
                        {language === "cs" ? "do\u00a020\u00a0000\u00a0Kč" : language === "de" ? "bis 20.000 CZK" : "up to CZK 20,000"}
                      </option>
                      <option value="20000-30000">
                        {language === "cs" ? "20\u00a0000 – 30\u00a0000\u00a0Kč" : language === "de" ? "20.000 – 30.000 CZK" : "CZK 20,000 – 30,000"}
                      </option>
                      <option value="30000-50000">
                        {language === "cs" ? "30\u00a0000 – 50\u00a0000\u00a0Kč" : language === "de" ? "30.000 – 50.000 CZK" : "CZK 30,000 – 50,000"}
                      </option>
                      <option value="50000-100000">
                        {language === "cs" ? "50\u00a0000 – 100\u00a0000\u00a0Kč" : language === "de" ? "50.000 – 100.000 CZK" : "CZK 50,000 – 100,000"}
                      </option>
                      <option value="nad-100000">
                        {language === "cs" ? "nad\u00a0100\u00a0000\u00a0Kč" : language === "de" ? "über 100.000 CZK" : "over CZK 100,000"}
                      </option>
                    </select>
                  </label>
                </div>

                {formData.category === "eventove-videa" && (
                  <div className="form-row">
                    <label>
                      {formCopy.deadline} <span className="form-optional">{formCopy.optional}</span>
                      <input onChange={setField("deadline")} type="date" value={formData.deadline} />
                    </label>
                  </div>
                )}

                <label>
                  {formCopy.message} <span className="form-optional">{formCopy.optional}</span>
                  <textarea onChange={setField("message")} rows={5} value={formData.message} />
                </label>

                <input
                  aria-hidden
                  autoComplete="off"
                  className="honeypot"
                  onChange={setField("website")}
                  tabIndex={-1}
                  type="text"
                  value={formData.website}
                />

                {formStatus !== "idle" && (
                  <p
                    aria-live="polite"
                    className={`form-feedback mt-5 ${formStatus === "success" ? "is-success" : "is-error"}`}
                  >
                    {formMessage}
                  </p>
                )}

                <button className="btn-primary btn-fx mt-5" disabled={formStatus === "submitting"} type="submit">
                  {formStatus === "submitting" ? "Sending..." : formCopy.submit}
                  <span aria-hidden>↗</span>
                </button>
                <p className="form-privacy">
                  {formCopy.privacy}{" "}
                  <Link href="/ochrana-osobnich-udaju">{formCopy.privacyLink}</Link>
                </p>
              </form>
            </div>
          </article>
        </section>
      </main>

      <StickyContactBar callLabel={formCopy.call} ctaHref="#contact-form" ctaLabel={formCopy.stickyCta} />

      {showreelOpen && (
        <div
          className="showreel-modal"
          onClick={() => setShowreelOpen(false)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setShowreelOpen(false);
            }
          }}
        >
          <div className="showreel-modal-shell" onClick={(event) => event.stopPropagation()}>
            <button className="showreel-close" onClick={() => setShowreelOpen(false)} type="button">
              {language === "cs" ? "Zavřít" : language === "de" ? "Schließen" : "Close"}
            </button>
            <video autoPlay className="showreel-modal-video" controls playsInline preload="auto" src="/video/showreel.mp4" />
          </div>
        </div>
      )}
    </>
  );
}
