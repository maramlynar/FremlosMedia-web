"use client";

import { useEffect, useState } from "react";
import { CONTACT_PHONE } from "@/lib/company";

// Bar at the bottom of the screen on phones: call, or jump to the form.
// It hides while an inquiry form is on screen, where it would only cover it.
export function StickyContactBar({
  callLabel,
  ctaLabel,
  ctaHref,
}: {
  callLabel: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const forms = document.querySelectorAll("form[data-track-form]");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setFormVisible(visible.size > 0);
    });
    forms.forEach((form) => observer.observe(form));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Rychlý kontakt" className={`sticky-contact ${formVisible ? "is-hidden" : ""}`}>
      <a className="sticky-contact-call" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
        <span aria-hidden>☎</span> {callLabel}
      </a>
      <a className="sticky-contact-cta" href={ctaHref}>
        {ctaLabel} <span aria-hidden>↗</span>
      </a>
    </nav>
  );
}
