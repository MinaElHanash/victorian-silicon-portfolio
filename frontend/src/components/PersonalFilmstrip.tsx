"use client";

import type { FilmstripImage } from "@/data/personal";
import { Flourish } from "./Ornaments";

interface PersonalFilmstripProps {
  images: FilmstripImage[];
}

export function PersonalFilmstrip({ images }: PersonalFilmstripProps) {
  return (
    <section
      aria-label="Personal visual filmstrip"
      className="relative w-full border-b border-gold/30 bg-ink"
    >
      {/* Sleek horizontal filmstrip: side-by-side equal panels on desktop, smooth scroll on mobile */}
      <div
        data-testid="personal-filmstrip"
        className="filmstrip-scroll flex w-full snap-x snap-mandatory overflow-x-auto divide-x divide-gold/45 md:overflow-x-hidden"
      >
        {images.map((img) => (
          <div
            key={img.id}
            data-testid="filmstrip-frame"
            className="group relative h-56 w-36 flex-none snap-start overflow-hidden transition-[flex-grow] duration-500 ease-out sm:h-64 sm:w-44 md:h-80 md:w-auto md:flex-1 md:hover:flex-[2.4]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover saturate-[0.55] brightness-[0.75] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100 group-hover:brightness-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-maroon-dark/25 to-ink/20 transition-opacity duration-500 group-hover:opacity-0"
            />
          </div>
        ))}
      </div>

      <div className="border-t border-gold/25 bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-8 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="font-caps text-[0.68rem] tracking-[0.42em] text-gold">
              Personal
            </p>
            <h1 className="mt-2 font-display text-4xl font-light text-parchment sm:text-6xl">
              Hobbies &amp; <em className="text-gilded">Notebook</em>
            </h1>
            <Flourish className="mt-4 w-44 text-gold" />
          </div>
          <p className="font-mono text-xs text-bone/60">
            {images.length} frames &middot; hover any strip for color
          </p>
        </div>
      </div>
    </section>
  );
}
