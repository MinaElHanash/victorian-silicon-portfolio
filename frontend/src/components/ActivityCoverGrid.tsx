"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Grid2x2, X } from "lucide-react";
import type { ActivityPhoto } from "@/data/extracurriculars";
import { Flourish } from "./Ornaments";

interface ActivityCoverGridProps {
  photos: ActivityPhoto[];
  coverCount?: number;
}

export function ActivityCoverGrid({
  photos,
  coverCount = 16,
}: ActivityCoverGridProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = expanded ? photos : photos.slice(0, coverCount);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      aria-label="Campus activities photo mosaic cover"
      className="relative w-full border-b border-gold/30 bg-ink"
    >
      {/* Top Photo Mosaic Grid */}
      <div
        data-testid="activity-cover-grid"
        className="grid grid-cols-4 gap-px bg-gold/35 sm:grid-cols-6 lg:grid-cols-8"
      >
        {visiblePhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative aspect-square overflow-hidden bg-ink focus:outline-none focus:ring-1 focus:ring-gold cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover saturate-[0.55] brightness-[0.72] transition-all duration-500 group-hover:scale-110 group-hover:saturate-100 group-hover:brightness-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-maroon-dark/25 to-transparent transition-opacity duration-500 group-hover:opacity-0"
            />
            <span className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center border border-gold/60 bg-ink/85 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Expand className="h-3 w-3" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {/* Cover Caption Bar */}
      <div className="border-t border-gold/25 bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-4 py-8 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="font-caps text-[0.68rem] tracking-[0.42em] text-gold">
              Campus Life &amp; Travels
            </p>
            <h1 className="mt-2 font-display text-4xl font-light text-parchment sm:text-6xl">
              Stories Outside the <em className="text-gilded">Lab</em>
            </h1>
            <Flourish className="mt-4 w-44 text-gold" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-gold/60 bg-burgundy px-5 py-3 font-caps text-[0.68rem] tracking-[0.24em] text-parchment transition-colors hover:bg-maroon cursor-pointer"
            >
              <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              {expanded
                ? `Show Cover Grid (${coverCount})`
                : `Open All ${photos.length} Photos`}
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Activity Photograph Lightbox"
          data-testid="activity-lightbox"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/95 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-parchment">
              <span className="font-mono text-xs tracking-[0.2em] text-gold">
                Frame {activeIndex + 1} of {photos.length}
              </span>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={closeLightbox}
                className="inline-flex items-center gap-1.5 border border-gold/60 px-3 py-1.5 font-caps text-[0.65rem] tracking-[0.25em] text-parchment transition-colors hover:bg-gold hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Close
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center overflow-hidden border border-gold/70 bg-ink-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[74vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                aria-label="Previous photograph"
                onClick={showPrev}
                className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gold/70 bg-ink/85 text-gold transition-colors hover:bg-gold hover:text-ink sm:left-4 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next photograph"
                onClick={showNext}
                className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gold/70 bg-ink/85 text-gold transition-colors hover:bg-gold hover:text-ink sm:right-4 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
