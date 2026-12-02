"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// The hero background is darkened to 35 % brightness, so on phones a photo
// does the same job as the 10 MB video. The video is added only on wider
// screens, so phones never download it.
export function StudioHeroBackground() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const update = () => setShowVideo(wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  return (
    <div className="studio-video-bg" aria-hidden="true">
      <Image alt="" className="video-bg studio-hero-photo" fill priority quality={60} sizes="100vw" src="/studio/images/gallery/podcast-sirka.jpg" />
      {showVideo ? (
        <video autoPlay className="video-bg studio-hero-video" loop muted playsInline src="/studio/video/herovideo1.mp4" />
      ) : null}
      <div className="video-overlay" />
    </div>
  );
}
