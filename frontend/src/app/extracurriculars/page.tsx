"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import {
  ACTIVITY_PHOTOS,
  FEATURED_TRIP,
  JOURNEY_CHAPTERS,
  ORGANIZATION_SEALS,
} from "@/data/extracurriculars";
import { ActivityCoverGrid } from "@/components/ActivityCoverGrid";
import { Frame } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export default function ExtracurricularsPage() {
  const [tripIndex, setTripIndex] = useState(0);
  const [chapterIndex, setChapterIndex] = useState(0);

  const activeTripPhoto = FEATURED_TRIP.photos[tripIndex];
  const chapter = JOURNEY_CHAPTERS[chapterIndex];

  const prevTrip = () =>
    setTripIndex(
      (prev) =>
        (prev - 1 + FEATURED_TRIP.photos.length) %
        FEATURED_TRIP.photos.length
    );

  const nextTrip = () =>
    setTripIndex((prev) => (prev + 1) % FEATURED_TRIP.photos.length);

  const prevChapter = () =>
    setChapterIndex(
      (prev) => (prev - 1 + JOURNEY_CHAPTERS.length) % JOURNEY_CHAPTERS.length
    );

  const nextChapter = () =>
    setChapterIndex((prev) => (prev + 1) % JOURNEY_CHAPTERS.length);

  return (
    <div>
      {/* Cover Photo Mosaic Grid */}
      <ActivityCoverGrid photos={ACTIVITY_PHOTOS} coverCount={16} />

      {/* Featured Story: One Week in the Alps with 6-Photo Interactive Scrapbook */}
      <section
        id="featured-trip"
        className="paper relative overflow-hidden py-20 md:py-28"
      >
        <div className="damask absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="I"
            label="Featured Trip"
            tone="light"
            title={
              <>
                One Week in <em>the Alps</em>
              </>
            }
            subtitle={`${FEATURED_TRIP.subtitle} · ${FEATURED_TRIP.date}`}
          />

          <div
            data-testid="featured-trip-section"
            className="grid items-start gap-10 lg:grid-cols-[1.05fr_1.15fr] lg:gap-14"
          >
            {/* Interactive 6-Photo Featured Trip Gallery */}
            <Reveal>
              <div className="relative border border-gold-dim/60 bg-maroon-dark p-2 shadow-[0_28px_60px_-24px_rgba(74,14,30,0.7)]">
                <Frame className="text-gold/80" size="h-7 w-7" />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <motion.img
                    key={activeTripPhoto.id}
                    src={activeTripPhoto.src}
                    alt={activeTripPhoto.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Previous featured trip photo"
                    onClick={prevTrip}
                    className="absolute left-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-gold/70 bg-ink/80 text-gold transition-colors hover:bg-gold hover:text-ink cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured trip photo"
                    onClick={nextTrip}
                    className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-gold/70 bg-ink/80 text-gold transition-colors hover:bg-gold hover:text-ink cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-3 pb-1 text-gold-light">
                  <span
                    data-testid="featured-trip-caption"
                    className="text-sm italic text-parchment/90"
                  >
                    {activeTripPhoto.caption}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[0.66rem] text-gold/80">
                    <MapPin className="h-3 w-3 text-gold" aria-hidden="true" />
                    {tripIndex + 1} / {FEATURED_TRIP.photos.length}
                  </span>
                </div>
              </div>

              {/* 6-Tile Thumbnail Strip */}
              <div
                data-testid="featured-trip-thumbnails"
                className="mt-3 grid grid-cols-6 gap-1.5"
              >
                {FEATURED_TRIP.photos.map((photo, idx) => {
                  const selected = idx === tripIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setTripIndex(idx)}
                      aria-label={`View featured trip photo ${idx + 1}`}
                      aria-pressed={selected}
                      className={`relative aspect-square overflow-hidden border transition-all cursor-pointer ${
                        selected
                          ? "border-burgundy ring-1 ring-burgundy"
                          : "border-gold-dim/40 opacity-70 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="drop-cap font-display text-2xl leading-snug text-maroon-dark md:text-[1.7rem]">
                {FEATURED_TRIP.intro}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FEATURED_TRIP.moments.map((moment) => (
                  <div
                    key={moment.place}
                    className="border border-gold-dim/40 bg-parchment-2/45 p-5"
                  >
                    <p className="font-caps text-[0.64rem] tracking-[0.22em] text-burgundy">
                      {moment.place}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-[#3b2a2e]">
                      {moment.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-l-2 border-burgundy pl-4 font-display text-2xl italic text-maroon-dark">
                &ldquo;{FEATURED_TRIP.closing}&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Campus Journey (Highlights, not a list) */}
      <section className="relative overflow-hidden border-t border-gold/25 bg-ink-2 py-20 md:py-28">
        <div className="damask absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="II"
            label="Campus Highlights"
            title={
              <>
                Four Years in <em className="text-gilded">Chapters</em>
              </>
            }
            subtitle="Just a few highlights from 2023 to 2026, not the entire log. Flip through the chapters to see how things grew."
          />

          <div
            role="tablist"
            aria-label="Campus journey chapters"
            className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4"
          >
            {JOURNEY_CHAPTERS.map((ch, idx) => {
              const active = idx === chapterIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapterIndex(idx)}
                  className={`sheen border p-4 text-left transition-all duration-300 cursor-pointer ${
                    active
                      ? "border-gold bg-maroon-dark/80"
                      : "border-gold/20 bg-ink/80 hover:border-gold/55"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl italic text-gold">
                      {ch.numeral}
                    </span>
                    <span className="font-mono text-[0.65rem] text-bone/60">
                      {ch.period}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-xl text-parchment">
                    {ch.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            data-testid="journey-chapter-folio"
            className="relative border border-gold/45 bg-ink p-7 sm:p-10 md:p-12"
          >
            <Frame className="text-gold/65" size="h-7 w-7" />

            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28 }}
              className="relative"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
                <span className="font-caps text-[0.68rem] tracking-[0.3em] text-gold">
                  Chapter {chapter.numeral} &middot; {chapter.period}
                </span>
                <span className="font-mono text-xs text-bone/65">
                  {chapter.roleLine}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl text-parchment sm:text-5xl">
                {chapter.title}
              </h3>

              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-bone/80">
                {chapter.story}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {chapter.moments.map((m) => (
                  <div
                    key={m.title}
                    className="border border-gold/25 bg-ink-2/90 p-5"
                  >
                    <h4 className="font-display text-2xl text-gold-light">
                      {m.title}
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-bone/75">
                      {m.note}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="mt-8 flex items-center justify-between border-t border-gold/20 pt-5">
              <button
                type="button"
                onClick={prevChapter}
                className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2 font-caps text-[0.65rem] tracking-[0.24em] text-gold-light transition-colors hover:border-gold hover:bg-gold/10 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <span className="font-mono text-xs text-gold/75">
                {chapterIndex + 1} / {JOURNEY_CHAPTERS.length}
              </span>
              <button
                type="button"
                onClick={nextChapter}
                className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2 font-caps text-[0.65rem] tracking-[0.24em] text-gold-light transition-colors hover:border-gold hover:bg-gold/10 cursor-pointer"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Four Organizations Seal Strip on Parchment */}
      <section className="paper relative overflow-hidden py-18 md:py-24">
        <div className="damask absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="III"
            label="Communities"
            tone="light"
            title={
              <>
                Where I Spent My <em>Time</em>
              </>
            }
          />

          <ul className="grid gap-px bg-gold-dim/35 md:grid-cols-2">
            {ORGANIZATION_SEALS.map((org, idx) => (
              <li key={org.name} className="bg-parchment">
                <Reveal
                  delay={(idx % 2) * 0.08}
                  className="group flex h-full items-start gap-5 p-7 sm:p-8"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-burgundy font-display text-2xl italic text-gold-light shadow-[inset_0_0_0_3px_#800f2f,inset_0_0_0_4px_rgba(233,212,156,0.55),0_8px_20px_-8px_rgba(74,14,30,0.8)] transition-transform duration-700 group-hover:rotate-[18deg]">
                    {org.numeral}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-maroon-dark sm:text-3xl">
                        {org.name}
                      </h3>
                      <span className="font-mono text-[0.68rem] text-steel">
                        {org.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-caps text-[0.62rem] tracking-[0.24em] text-burgundy">
                      {org.role}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#3b2a2e]">
                      {org.summary}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
