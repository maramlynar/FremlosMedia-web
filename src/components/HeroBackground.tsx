"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Darkened photo behind the hero of a service page. A video can play over it
// on wider screens; phones never download the video, because the darkened
// photo does the same job.
export function HeroBackground({
  image,
  position = "center",
  video,
}: {
  image: string;
  // object-position of the photo, e.g. "76% center" to keep a face in view
  // on a narrow phone screen.
  position?: string;
  video?: string;
}) {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (!video) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const update = () => setShowVideo(wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, [video]);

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
      {showVideo && video ? (
        <video autoPlay className="video-bg studio-hero-video" loop muted playsInline src={video} />
      ) : null}
      <div className="video-overlay" />
    </div>
  );
}
