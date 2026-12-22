"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Darkened photo behind the hero of a service page. A video can play over it
// on wider screens. Phones only get a video when a smaller `videoMobile` file
// is given; otherwise the darkened photo does the same job. Visitors who
// prefer reduced motion always see just the photo.
export function HeroBackground({
  image,
  position = "center",
  video,
  videoMobile,
}: {
  image: string;
  // object-position of the photo, e.g. "76% center" to keep a face in view
  // on a narrow phone screen.
  position?: string;
  video?: string;
  videoMobile?: string;
}) {
  const [videoSrc, setVideoSrc] = useState<string>();

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (reducedMotion.matches) setVideoSrc(undefined);
      else setVideoSrc(wide.matches ? video : videoMobile);
    };
    update();
    wide.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, [video, videoMobile]);

  return (
    <div className="studio-video-bg" aria-hidden="true">
      <Image
        alt=""
        className="video-bg studio-hero-photo"
        fill
        priority
        quality={60}
        sizes="100vw"
        src={image}
        style={{ objectPosition: position }}
      />
      {videoSrc ? (
        <video
          autoPlay
          className="video-bg studio-hero-video"
          key={videoSrc}
          loop
          muted
          playsInline
          preload="metadata"
          src={videoSrc}
        />
      ) : null}
      <div className="video-overlay" />
    </div>
  );
}
