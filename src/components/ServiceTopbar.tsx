"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONTACT_PHONE } from "@/lib/company";

// Top bar of the subpages: logo, the same menu as the homepage, and the phone
// number. On phones the menu folds into the same button as on the homepage.
const LINKS: Array<[string, string]> = [
  ["/foto-videoprodukce", "Videoprodukce"],
  ["/podcast", "Podcast"],
  ["/pronajem-studia", "Pronájem studia"],
  ["/portfolio", "Portfolio"],
  ["#kontakt", "Kontakt"],
];

export function ServiceTopbar({ brand }: { brand: "studio" | "media" }) {
  const [open, setOpen] = useState(false);
  const phone = CONTACT_PHONE.replace(/ /g, " ");

  return (
    <header className="topbar studio-topbar">
      <Link className="brand-lockup" href="/" aria-label="KUKIN Media, úvodní stránka">
        {brand === "studio" ? (
          <Image
            alt="KUKIN Studio"
            className="brand-logo studio-brand-logo"
            height={145}
            priority
            src="/studio/logo/kukin-studio-white.png"
            width={579}
          />
        ) : (
          <Image alt="KUKIN Media" className="brand-logo" height={159} priority src="/logo/kukin-media-logo-white.png" width={583} />
        )}
      </Link>
      <nav aria-label="Hlavní navigace" className={`top-nav ${open ? "is-open" : ""}`}>
        {LINKS.map(([href, label]) =>
          href.startsWith("#") ? (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ) : (
            <Link href={href} key={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ),
        )}
      </nav>
      <div className="topbar-actions">
        <a className="studio-topbar-phone" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
          {phone}
        </a>
        <button
          aria-expanded={open}
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          className={`menu-toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
