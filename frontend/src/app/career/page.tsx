"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Award, CheckCircle2, Compass } from "lucide-react";
import {
  CAREER_TRACKS,
  type CareerTrackId,
} from "@/data/career";
import { Circuitry, Flourish, Frame } from "@/components/Ornaments";
import { SectionHeading } from "@/components/SectionHeading";

export default function CareerPage() {
  const [activeTrackId, setActiveTrackId] = useState<CareerTrackId>(
    "digital-verification"
  );
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  const track =
    CAREER_TRACKS.find((t) => t.id === activeTrackId) ?? CAREER_TRACKS[0];
  const activeProject =
    track.projects[selectedProjectIndex] ?? track.projects[0];

  const handleTrackSwitch = (id: CareerTrackId) => {
    setActiveTrackId(id);
    setSelectedProjectIndex(0);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Track Hero Banner */}
      <section className="relative overflow-hidden border-b border-gold/25 bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={track.bannerImage}
          alt={track.bannerAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-30 transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/85 via-maroon-dark/45 to-ink"
        />
        <Circuitry className="pointer-events-none absolute right-0 top-0 hidden h-full w-[22vw] max-w-xs -scale-x-100 text-gold/20 lg:block" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <p className="font-caps text-[0.7rem] tracking-[0.42em] text-gold">
            Track {track.numeral} &nbsp;&#9670;&nbsp;{" "}
            {track.id === "digital-verification"
              ? "Primary Focus"
              : "Alternate Track"}
          </p>
          <h1
            data-testid="active-track-heading"
            className="mt-4 font-display text-4xl font-light leading-[1.02] text-parchment sm:text-6xl"
          >
            {track.name}
          </h1>
          <Flourish className="mt-5 w-44 text-gold" />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-bone/80">
            {track.tagline}
          </p>

          <p className="mt-6 font-mono text-xs tracking-wider text-gold/75">
            {track.readout}
          </p>

          <dl className="mt-10 grid grid-cols-2 border border-gold/25 bg-ink-2/70 backdrop-blur-sm md:grid-cols-4">
            {track.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-4 py-5 text-center ${
                  idx % 2 ? "border-l" : ""
                } ${idx > 1 ? "border-t md:border-t-0" : ""} ${
                  idx === 2 ? "md:border-l" : ""
                } border-gold/20`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-3xl text-gold-light sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block font-caps text-[0.58rem] tracking-[0.22em] text-bone/65">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Interactive Specimen Workbench (Not a flat list!) */}
      <section className="relative overflow-hidden bg-ink-2 py-18 md:py-24">
        <div className="damask absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="I"
            label="Selected Builds"
            title={
              <>
                The <em className="text-gilded">Workbench</em>
              </>
            }
            subtitle="Pick any specimen on the left to inspect its numbers, architecture, and source."
          />

          <div
            data-testid="project-workbench"
            className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.45fr]"
          >
            {/* Left Selector Rail */}
            <div
              role="tablist"
              aria-label="Select a project specimen"
              className="flex flex-col gap-2.5"
            >
              {track.projects.map((proj, index) => {
                const selected = index === selectedProjectIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedProjectIndex(index)}
                    className={`sheen group relative border p-5 text-left transition-all duration-300 cursor-pointer ${
                      selected
                        ? "border-gold bg-gradient-to-r from-maroon-dark/80 to-ink-3"
                        : "border-gold/20 bg-ink/80 hover:border-gold/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.68rem] tracking-widest text-gold/80">
                        {proj.code}
                      </span>
                      <span className="font-mono text-xs text-gold-light">
                        {proj.metric}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl text-parchment group-hover:text-gold-light">
                      {proj.title}
                    </p>
                    <p className="mt-1 font-mono text-[0.68rem] text-bone/55">
                      {proj.period}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Live Specimen Plate */}
            <div className="relative border border-gold/45 bg-ink p-7 sm:p-10">
              <Frame className="text-gold/65" size="h-7 w-7" />
              <motion.article
                key={activeProject.id}
                data-testid="active-specimen-plate"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="relative flex h-full flex-col justify-between"
              >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-gold">
                        {activeProject.code} &middot; {activeProject.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 border border-gold/40 bg-maroon-dark/60 px-3 py-1 font-mono text-[0.65rem] tracking-widest text-gold-light">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        />
                        {activeProject.status}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                      <h3 className="font-display text-3xl text-parchment sm:text-5xl">
                        {activeProject.title}
                      </h3>
                      <div className="shrink-0 border-l border-gold/40 pl-4">
                        <p className="font-display text-4xl text-gilded">
                          {activeProject.metric}
                        </p>
                        <p className="font-mono text-[0.65rem] text-bone/65">
                          {activeProject.metricLabel}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-lg leading-relaxed text-bone/85">
                      {activeProject.summary}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-gold/15 pt-5 text-base leading-relaxed text-bone/75">
                      {activeProject.details.map((line) => (
                        <li key={line} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-6">
                    <ul className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-gold/20 bg-ink-2 px-3 py-1 font-mono text-[0.68rem] text-gold-light/90"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {activeProject.linkUrl ? (
                      <a
                        href={activeProject.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-burgundy px-5 py-2.5 font-caps text-[0.68rem] tracking-[0.22em] text-parchment border border-gold/50 transition-colors hover:bg-maroon"
                      >
                        {activeProject.linkLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-bone/50">
                        In progress for B.Sc. 2027
                      </span>
                    )}
                  </div>
                </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* Track Experience (when relevant to active track) + Training & Tools on Parchment */}
      <section className="paper relative overflow-hidden py-18 md:py-24">
        <div className="damask absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="II"
            label="Credentials & Toolkit"
            tone="light"
            title={
              <>
                Training &amp; <em>Tools</em>
              </>
            }
          />

          {track.experience && (
            <div className="mb-10 border border-gold-dim/45 bg-parchment-2/50 p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-caps text-[0.65rem] tracking-[0.32em] text-burgundy">
                    Hands-On Role
                  </p>
                  <h3 className="mt-1 font-display text-3xl text-maroon-dark sm:text-4xl">
                    {track.experience.role}
                  </h3>
                  <p className="text-base italic text-steel">
                    {track.experience.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-maroon-dark">
                  {track.experience.period}
                </span>
              </div>
              <p className="mt-4 text-lg leading-relaxed text-[#3b2a2e]">
                {track.experience.summary}
              </p>
              <ul className="mt-4 space-y-2 text-base text-[#4a3a3e]">
                {track.experience.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-burgundy"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {track.trainings.map((item, idx) => (
                <article
                  key={item.title}
                  className="flex flex-col gap-5 border border-gold-dim/40 bg-parchment p-6 sm:flex-row sm:items-start"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgundy font-display text-xl italic text-gold-light shadow-[inset_0_0_0_3px_#800f2f,inset_0_0_0_4px_rgba(233,212,156,0.55)]">
                    {["i", "ii", "iii"][idx] ?? "i"}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-maroon-dark">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs text-steel">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-caps text-[0.62rem] tracking-[0.22em] text-burgundy">
                      {item.provider}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#3b2a2e]">
                      {item.note}
                    </p>
                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-caps text-[0.65rem] tracking-[0.22em] text-burgundy hover:underline"
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.credentialLabel}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="space-y-5 lg:col-span-5">
              {track.accentImage && (
                <div className="relative h-40 overflow-hidden border border-gold-dim/50 bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={track.accentImage}
                    alt={track.accentAlt ?? track.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"
                  />
                </div>
              )}

              <div className="border border-gold-dim/45 bg-parchment p-6">
                <p className="font-caps text-[0.65rem] tracking-[0.3em] text-burgundy">
                  Tools Used in This Track
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {track.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-gold-dim/40 bg-parchment-2/60 px-3 py-1 font-mono text-xs text-maroon-dark"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Track Switcher: Explore Other Tracks on Demand */}
      <section
        aria-label="Switch career track"
        className="relative overflow-hidden border-t border-gold/25 bg-ink py-18 md:py-24"
      >
        <div className="damask absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="III"
            label="Switch Lane"
            title={
              <>
                Explore Other <em className="text-gilded">Tracks</em>
              </>
            }
            subtitle="Digital verification is my primary track. Pick another lane below to swap this page and see what else I have built."
          />

          <div
            data-testid="track-switcher"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CAREER_TRACKS.map((t) => {
              const active = t.id === activeTrackId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTrackSwitch(t.id)}
                  aria-pressed={active}
                  className={`sheen group relative overflow-hidden border p-5 text-left transition-all duration-300 cursor-pointer ${
                    active
                      ? "border-gold bg-maroon-dark/80"
                      : "border-gold/25 bg-ink-2 hover:border-gold/70"
                  }`}
                >
                  <div className="relative mb-4 h-24 w-full overflow-hidden border border-gold/25 bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.bannerImage}
                      alt={t.bannerAlt}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-95"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent"
                    />
                    <span className="absolute bottom-2 left-2 font-mono text-[0.62rem] tracking-widest text-gold-light">
                      {active ? "ACTIVE" : `TRACK ${t.numeral}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl text-parchment group-hover:text-gold-light">
                      {t.shortName}
                    </span>
                    <Compass
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-gold" : "text-gold/50"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[0.68rem] text-bone/60">
                    {t.projects.length} builds
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
