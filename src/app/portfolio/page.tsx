import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, ServiceTopbar } from "@/components/ServicePage";
import { SHOWREEL_CATEGORIES } from "@/lib/showreel";
import { pageMetadata } from "@/lib/seo";
import { PortfolioVideoCard } from "./PortfolioVideoCard";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio – reklamní, eventová a firemní videa",
  description:
    "Ukázky naší práce: reklamní spoty, aftermovie z eventů a firemní videa. Videoprodukce KUKIN Media z Brna.",
  path: "/portfolio",
});

// All our work on one page, one section per category. The old
// /showreel/<category> pages redirect to the matching section here.
export default function PortfolioPage() {
  return (
    <main className="studio-page category-page pb-18">
      <div className="page-topbar">
        <ServiceTopbar brand="media" />
      </div>
      <section className="mx-auto w-full max-w-6xl px-5 pt-10">
        <Eyebrow>Portfolio</Eyebrow>
        <h1 className="headline mt-3 text-6xl md:text-8xl">Co jsme natočili.</h1>
        <p className="mt-5 max-w-2xl text-zinc-200">
          Reklamy, eventy i&nbsp;firemní videa. Vyber si kategorii, nebo&nbsp;projeď všechno.
        </p>
        <nav aria-label="Kategorie" className="portfolio-chips">
          {SHOWREEL_CATEGORIES.map((category) => (
            <a className="category-chip" href={`#${category.slug}`} key={category.slug}>
              {category.titleCs}
            </a>
          ))}
        </nav>

        {SHOWREEL_CATEGORIES.map((category) => (
          <section className="portfolio-category" id={category.slug} key={category.slug}>
            <h2 className="headline text-4xl md:text-6xl">{category.titleCs}</h2>
            <p className="mt-3 max-w-2xl text-zinc-300">{category.introCs}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {category.videos.map((video) => (
                <PortfolioVideoCard key={video.youtubeId} video={video} />
              ))}
            </div>
          </section>
        ))}

        <div className="portfolio-cta" id="kontakt">
          <h2 className="headline text-4xl md:text-6xl">Chceš podobné video?</h2>
          <p className="mt-3 text-zinc-300">Napiš pár vět o&nbsp;tom, co potřebuješ. Ozveme se do&nbsp;24&nbsp;hodin.</p>
          <Link className="btn-primary btn-fx mt-6" href="/foto-videoprodukce#kontakt">
            Nezávazně poptat <span aria-hidden>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
