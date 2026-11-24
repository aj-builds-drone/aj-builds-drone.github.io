"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { title: string; youtubeId: string; poster: string };

export default function ProjectVideo({ title, youtubeId, poster }: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        title={title}
        className="aspect-video w-full bg-black"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      aria-label={`Play ${title}`}
      onClick={() => setPlaying(true)}
      className="relative block aspect-video w-full cursor-pointer overflow-hidden bg-black group"
    >
      <Image fill sizes="(max-width: 768px) 100vw, 900px" src={poster} alt="" className="object-contain" />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/15">
        <span className="grid size-14 place-items-center rounded-full bg-accent-orange text-black shadow-lg group-hover:scale-105">▶</span>
      </span>
    </button>
  );
}
