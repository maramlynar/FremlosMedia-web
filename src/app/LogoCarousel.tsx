"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Auto-scroll speed of the strip, in pixels per second.
const SPEED = 90;

type Client = {
  name: string;
  // Path under /public, a logo on a transparent background. CSS turns every
  // logo pure white so the strip looks uniform. Without one the client's name
  // is shown as a text wordmark.
  logo?: string;
  // Round or square marks need more height to read as big as wide wordmarks.
  badge?: boolean;
};

// Only clients who agreed to be shown. Source files are in /loga, the
// prepared copies in public/logos/clients/.
const CLIENTS: Client[] = [
  { name: "Dormer Pramet", logo: "/logos/clients/dormer-pramet.svg" },
  { name: "Digisemestr", logo: "/logos/clients/digisemestr.svg", badge: true },
  { name: "Fatfuck", logo: "/logos/clients/fatfuck-alpha.png" },
  { name: "Partners", logo: "/logos/clients/partners.svg" },
  { name: "Botas", logo: "/logos/clients/botas.svg" },
  { name: "Strange Training", logo: "/logos/clients/strange.png" },
  { name: "Liftor", logo: "/logos/clients/liftor.svg" },
  { name: "Hook & Tell", logo: "/logos/clients/hook-and-tell.svg" },
  { name: "How to Brand", logo: "/logos/clients/howtobrand.svg" },
  { name: "Drz volant", logo: "/logos/clients/drzvolant.png" },
  { name: "Vitom", logo: "/logos/clients/vitom.svg", badge: true },
  { name: "Na\u00a0Páka", logo: "/logos/clients/napana.png", badge: true },
  { name: "NIKK Services", logo: "/logos/clients/nikk.svg" },
  { name: "Yerb.", logo: "/logos/clients/yerb.png", badge: true },
  { name: "Solárko", logo: "/logos/clients/solarko.png", badge: true },
  { name: "Nejkola", logo: "/logos/clients/nejkola-alpha.png" },
  { name: "Benefit", logo: "/logos/clients/benefit-mark.png", badge: true },
  { name: "Meet&Deal", logo: "/logos/clients/meetdeal.svg" },
];

function ClientMark({ client }: { client: Client }) {
  if (client.logo) {
    return (
      <Image
        alt={client.name}
        draggable={false}
        className={`logo-carousel__img${client.badge ? " logo-carousel__img--badge" : ""}`}
        height={64}
        // The strip moves, so logos must be ready before they slide in.
        loading="eager"
        src={client.logo}
        width={200}
      />
    );
  }
  return <span className="logo-carousel__wordmark">{client.name}</span>;
}

export function LogoCarousel({ label, className = "" }: { label: string; className?: string }) {
  // The list is rendered twice and the offset wraps at exactly half the
  // track's width, which makes the loop seamless.
  const track = [...CLIENTS, ...CLIENTS];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  // The strip moves on its own and can be dragged with the mouse or a
  // finger. After a drag it keeps the throw speed for a moment and then
  // eases back to the normal auto-scroll.
  useEffect(() => {
    const viewport = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewport || !trackEl) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoSpeed = reduceMotion ? 0 : SPEED;
    let offset = 0;
    let velocity = autoSpeed;
    let dragging = false;
    let pointerId = -1;
    let lastX = 0;
    let lastMoveTime = 0;
    let lastFrame = performance.now();
    let frame = 0;

    const wrap = () => {
      const half = trackEl.scrollWidth / 2;
      if (half > 0) offset = ((offset % half) + half) % half;
      trackEl.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (!dragging) {
        velocity += (autoSpeed - velocity) * Math.min(dt * 2.5, 1);
        offset += velocity * dt;
      }
      wrap();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastMoveTime = performance.now();
      velocity = 0;
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      offset -= dx;
      const dt = Math.max((now - lastMoveTime) / 1000, 0.001);
      velocity = velocity * 0.6 + (-dx / dt) * 0.4;
      lastX = e.clientX;
      lastMoveTime = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      // A pause before letting go means no throw.
      if (performance.now() - lastMoveTime > 80) velocity = 0;
      velocity = Math.max(-2500, Math.min(2500, velocity));
      viewport.classList.remove("is-dragging");
    };

    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <section aria-label={label} className={`logo-carousel ${className}`}>
      <p className="logo-carousel__label">{label}</p>
      <div className="logo-carousel__viewport" ref={viewportRef}>
        <ul className="logo-carousel__track" ref={trackRef}>
          {track.map((client, i) => (
            <li aria-hidden={i >= CLIENTS.length} className="logo-carousel__item" key={`${client.name}-${i}`}>
              <ClientMark client={client} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
