"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function YouTubeNote() {
  return (
    <p className="youtube-note">
      Po&nbsp;kliknutí se&nbsp;načte přehrávač YouTube a&nbsp;Google získá technické údaje o&nbsp;tvém zařízení.{" "}
      <Link href="/cookies">Více</Link>
    </p>
  );
}

// Shows our own picture first. YouTube loads only after a click.
export function YouTubeVideo({ id, poster, title }: { id: string; poster: string; title: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
        title={title}
      />
    );
  }

  return (
    <>
      <button
        aria-label={`Přehrát video: ${title}`}
        className="youtube-thumbnail youtube-poster"
        onClick={() => setIsPlaying(true)}
        type="button"
      >
        <Image alt="" fill sizes="(max-width: 1200px) 100vw, 1150px" src={poster} />
        <span aria-hidden="true" className="youtube-play" />
      </button>
      <YouTubeNote />
    </>
  );
}
