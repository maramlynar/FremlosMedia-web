"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

// A work card on the video page. With a video, the card shows its first frame
// and plays the clip without sound while the pointer is over the card. The
// clip only downloads on the first hover, so phones load just the still.
export function WorkCard({
  title,
  text,
  href,
  label,
  image,
  video,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  image: string;
  video?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const element = videoRef.current;
    if (!element) return;
    element.play().catch(() => {});
  };
  const stop = () => {
    const element = videoRef.current;
    if (!element) return;
    element.pause();
    element.currentTime = 0;
  };

  const body = (
    <>
      <div className="studio-service-photo">
        {video ? (
          <video
            aria-label={title}
            className="work-card-video"
            loop
            muted
            playsInline
            poster={image}
            preload="none"
            ref={videoRef}
            src={video}
          />
        ) : (
          <Image alt={title} fill sizes="(max-width: 900px) 100vw, 25vw" src={image} />
        )}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </>
  );

  const props = {
    "aria-label": label,
    className: "studio-service studio-service-link",
    onBlur: stop,
    onFocus: play,
    onMouseEnter: play,
    onMouseLeave: stop,
  };

  return href.startsWith("#") ? (
    <a href={href} {...props}>
      {body}
    </a>
  ) : (
    <Link href={href} {...props}>
      {body}
    </Link>
  );
}
