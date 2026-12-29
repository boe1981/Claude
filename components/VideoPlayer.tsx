"use client";
import { useState } from "react";

/** Shows a still picture; YouTube loads only after the visitor presses play. Without scripts it is a plain link to YouTube. */
export default function VideoPlayer({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-wine">
      {play ? (
        <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener" aria-label={`Play video: ${title}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); setPlay(true); }} className="group absolute inset-0">
          <img src={poster} alt="" className="size-full object-cover" loading="lazy" />
          <span className="absolute bottom-4 left-4 grid size-14 place-items-center md:bottom-6 md:left-6 md:size-20 rounded-full bg-white/95 text-brand shadow-lg transition group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-1 size-7 md:size-9" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
          </span>
        </a>
      )}
    </div>
  );
}
