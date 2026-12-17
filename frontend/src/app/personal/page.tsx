"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Gamepad2,
  Music,
  Sparkles,
  Tv,
} from "lucide-react";
import {
  HOBBIES_AND_CRAFT,
  PERSONAL_FILMSTRIP,
  PERSONAL_THOUGHTS,
} from "@/data/personal";
import { PersonalFilmstrip } from "@/components/PersonalFilmstrip";
import { Frame } from "@/components/Ornaments";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const HOBBY_ICONS: Record<string, typeof Music> = {
  violin: Music,
  "string-art": Sparkles,
  "scouting-pioneering": Compass,
  anime: Tv,
  gaming: Gamepad2,
};

export default function PersonalPage() {
  const [noteIndex, setNoteIndex] = useState(0);
  const currentNote = PERSONAL_THOUGHTS[noteIndex];

  const prevNote = () =>
    setNoteIndex(
      (prev) => (prev - 1 + PERSONAL_THOUGHTS.length) % PERSONAL_THOUGHTS.length
    );

  const nextNote = () =>
    setNoteIndex((prev) => (prev + 1) % PERSONAL_THOUGHTS.length);

  return (
    <div>
      {/* 13-Image Horizontal Filmstrip Cover */}
      <PersonalFilmstrip images={PERSONAL_FILMSTRIP} />

      {/* Hobbies & Craft on Warm Parchment */}
      <section className="paper relative overflow-hidden py-20 md:py-28">
        <div className="damask absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="I"
            label="Off the Clock"
            tone="light"
            title={
              <>
                What I Do for <em>Fun</em>
              </>
            }
          />

          <div
            data-testid="hobbies-grid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {HOBBIES_AND_CRAFT.map((hobby, idx) => {
              const Icon = HOBBY_ICONS[hobby.id] ?? Sparkles;
              return (
                <Reveal key={hobby.id} delay={(idx % 3) * 0.08}>
                  <article className="sheen group relative flex h-full flex-col justify-between border border-gold-dim/45 bg-parchment-2/45 p-7 transition-all duration-400 hover:-translate-y-1 hover:border-burgundy/60">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-gold-light shadow-[inset_0_0_0_3px_#800f2f,inset_0_0_0_4px_rgba(233,212,156,0.5)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-steel">
                          {hobby.tag}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl text-maroon-dark">
                        {hobby.title}
                      </h3>
                      <div className="my-3 h-px w-10 bg-gold" />
                      <p className="text-base leading-relaxed text-[#3b2a2e]">
                        {hobby.note}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Notebook of Thoughts (NOT a list, NOT LinkedIn links, NO reactions) */}
      <section
        id="notebook"
        className="relative overflow-hidden border-t border-gold/25 bg-ink-2 py-20 md:py-28"
      >
        <div className="damask absolute inset-0 opacity-[0.045]" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="II"
            label="Notebook"
            title={
              <>
                A Few <em className="text-gilded">Thoughts</em>
              </>
            }
            subtitle="Pages from my notes on leadership, money, travel, and building things with good people. Flip through."
          />

          {/* Interactive Wax-Seal Note Selector */}
          <div
            role="tablist"
            aria-label="Select a thought page"
            className="mb-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {PERSONAL_THOUGHTS.map((note, idx) => {
              const active = idx === noteIndex;
              return (
                <button
                  key={note.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setNoteIndex(idx)}
                  className={`inline-flex items-center gap-2 border px-4 py-2 font-caps text-[0.65rem] tracking-[0.22em] transition-all cursor-pointer ${
                    active
                      ? "border-gold bg-burgundy text-parchment"
                      : "border-gold/25 bg-ink text-bone/75 hover:border-gold/60 hover:text-gold-light"
                  }`}
                >
                  <span className="font-display text-base italic text-gold-light">
                    {note.numeral}
                  </span>
                  <span>{note.topic}</span>
                </button>
              );
            })}
          </div>

          {/* Open Notebook Page */}
          <div
            data-testid="thoughts-notebook"
            className="paper relative mx-auto border border-gold/70 p-8 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)] sm:p-12 md:p-14"
          >
            <Frame className="text-gold-dim/75" size="h-8 w-8" />

            <motion.article
              key={currentNote.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="relative"
            >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-dim/35 pb-4">
                  <span className="font-caps text-[0.68rem] tracking-[0.35em] text-burgundy">
                    Note {currentNote.numeral} &middot; {currentNote.topic}
                  </span>
                  <span className="font-mono text-xs text-steel">
                    {currentNote.date}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl text-maroon-dark sm:text-5xl">
                  {currentNote.title}
                </h3>

                <div className="mt-6 space-y-5 text-lg leading-relaxed text-[#2f2024]">
                  {currentNote.body.map((paragraph, pIdx) => (
                    <p key={paragraph} className={pIdx === 0 ? "drop-cap" : ""}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                <p className="mt-8 border-l-2 border-burgundy pl-4 font-display text-2xl italic text-maroon-dark">
                  &ldquo;{currentNote.closing}&rdquo;
                </p>
              </motion.article>

            <div className="mt-10 flex items-center justify-between border-t border-gold-dim/35 pt-5">
              <button
                type="button"
                onClick={prevNote}
                className="inline-flex items-center gap-2 border border-gold-dim/60 px-4 py-2 font-caps text-[0.65rem] tracking-[0.24em] text-maroon-dark transition-colors hover:bg-burgundy hover:text-parchment cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous Note
              </button>

              <span className="font-mono text-xs text-steel">
                Page {noteIndex + 1} of {PERSONAL_THOUGHTS.length}
              </span>

              <button
                type="button"
                onClick={nextNote}
                className="inline-flex items-center gap-2 border border-gold-dim/60 px-4 py-2 font-caps text-[0.65rem] tracking-[0.24em] text-maroon-dark transition-colors hover:bg-burgundy hover:text-parchment cursor-pointer"
              >
                Next Note
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
