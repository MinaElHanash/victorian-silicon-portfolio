"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { CHAPTER_PORTALS, LIFE_MILESTONES, PROFILE } from "@/data/profile";
import { Circuitry, Flourish, Frame } from "@/components/Ornaments";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function QuoteBoxMountains() {
  return (
    <svg
      viewBox="0 0 900 220"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Distant backlit mountain triangles */}
      <polygon points="0,220 135,74 280,220" fill="#4a0e1e" fillOpacity="0.42" />
      <polygon points="180,220 350,48 530,220" fill="#6a1a30" fillOpacity="0.36" />
      <polygon points="410,220 595,34 775,220" fill="#4a0e1e" fillOpacity="0.46" />
      <polygon points="645,220 790,68 900,195 900,220" fill="#6a1a30" fillOpacity="0.38" />

      {/* Subtle warm gilded facet highlights on peak slopes */}
      <polygon points="350,48 394,98 336,84" fill="#c9a55c" fillOpacity="0.16" />
      <polygon points="595,34 646,94 580,78" fill="#e9d49c" fillOpacity="0.18" />

      {/* Mid-ground sharper silhouette peaks */}
      <polygon points="-20,220 105,126 235,220" fill="#1d0e14" fillOpacity="0.82" />
      <polygon points="150,220 295,108 450,220" fill="#150a0e" fillOpacity="0.86" />
      <polygon points="370,220 520,118 675,220" fill="#1d0e14" fillOpacity="0.82" />
      <polygon points="585,220 745,104 920,220" fill="#150a0e" fillOpacity="0.88" />

      {/* Subtle antique gold ridge contour */}
      <polyline
        points="0,204 135,74 240,178 350,48 480,176 595,34 730,178 790,68 900,192"
        stroke="#c9a55c"
        strokeOpacity="0.26"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function HomePage() {
  const introStoryRef = useRef<HTMLElement | null>(null);

  // Track scroll over the opening quote + portrait transition into the "Who I Am" spread
  const { scrollYProgress } = useScroll({
    target: introStoryRef,
    offset: ["start start", "start -340px"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  // Phase 1 (0 -> 0.58): portrait glides from center to its final left column.
  // Phase 2 (0.62 -> 1): only after portrait settles on the left, the bio and motto fade in.
  const portraitShiftX = useTransform(smoothProgress, [0, 0.58], ["88%", "0%"]);
  const bioOpacity = useTransform(smoothProgress, [0, 0.6, 1], [0, 0, 1]);
  const bioShiftY = useTransform(smoothProgress, [0.6, 1], [24, 0]);
  const mottoOpacity = useTransform(smoothProgress, [0, 0.62, 1], [0, 0, 1]);

  return (
    <div>
      {/* Unified Opening: Compact Quote Banner with Subtle Circuitry + Centered Portrait that Shifts Left into "Who I Am" */}
      <section
        ref={introStoryRef}
        id="story"
        className="paper relative overflow-x-clip"
      >
        {/* Top Velvet Quote Band (pushed high up, compact spacing, subtle circuitry lines) */}
        <div
          data-testid="quote-cover-banner"
          aria-label="Opening quote"
          className="relative overflow-hidden border-b border-gold/35 bg-ink pb-20 pt-5 sm:pb-24 sm:pt-7"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_80%_95%_at_50%_0%,rgba(201,165,92,0.22),rgba(128,15,47,0.34)_48%,rgba(12,7,8,0.96)_92%)]"
          />
          <div className="damask absolute inset-0 opacity-[0.05]" />
          <Circuitry className="pointer-events-none absolute left-0 top-0 hidden h-full w-[19vw] max-w-xs text-gold/22 lg:block" />
          <Circuitry className="pointer-events-none absolute right-0 top-0 hidden h-full w-[19vw] max-w-xs -scale-x-100 text-gold/22 lg:block" />

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
            {/* Quote Rectangle with Stylized Mountain Triangles Inside */}
            <div className="relative mx-auto overflow-hidden border border-gold/40 bg-ink/70 px-6 py-7 shadow-[0_24px_60px_-24px_rgba(12,7,8,0.95)] sm:px-12 sm:py-9">
              <QuoteBoxMountains />
              <Frame className="z-10 text-gold/75" size="h-5 w-5" />

              <blockquote className="relative z-10 font-display text-2xl font-light italic leading-snug text-parchment drop-shadow-[0_2px_12px_rgba(12,7,8,0.9)] sm:text-4xl md:text-[2.65rem]">
                &ldquo;{PROFILE.coverQuote}&rdquo;
              </blockquote>
              <div className="relative z-10 mt-4 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-gold/65" aria-hidden="true" />
                <p className="font-caps text-[0.64rem] tracking-[0.36em] text-gold-light">
                  {PROFILE.coverQuoteAuthor}
                </p>
                <span className="h-px w-8 bg-gold/65" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Parchment "Who I Am" Spread Directly Below Quote */}
        <div className="relative pb-20 sm:pb-24 md:pb-28">
          <div className="damask pointer-events-none absolute inset-0 opacity-[0.06]" />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.35fr] lg:gap-16">
              {/* Left Column: Portrait starts centered directly below quote, glides left on scroll & stays sticky beside bio */}
              <div className="relative z-20 -mt-14 sm:-mt-16 lg:sticky lg:top-24">
                <motion.div
                  data-testid="side-portrait-column"
                  style={{ x: portraitShiftX }}
                  className="max-lg:!transform-none"
                >
                  <div className="mx-auto max-w-sm border border-gold-dim/75 bg-maroon-dark p-2 shadow-[0_28px_60px_-24px_rgba(74,14,30,0.8)]">
                    <div className="relative overflow-hidden">
                      <Frame className="z-10 text-gold/85" size="h-6 w-6" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={PROFILE.portraitImage}
                        alt={PROFILE.fullName}
                        className="aspect-square w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/25 px-3.5 py-2.5 text-gold-light">
                      <span className="font-caps text-[0.64rem] tracking-[0.24em]">
                        {PROFILE.displayName}
                      </span>
                      <span className="font-mono text-[0.64rem] text-gold/85">
                        {PROFILE.portraitLocation}
                      </span>
                    </div>
                  </div>

                  {/* Dark red slogan & quote box below portrait */}
                  <motion.figure
                    style={{ opacity: mottoOpacity }}
                    className="relative mx-auto mt-6 max-w-sm bg-maroon-dark px-7 py-8 text-center shadow-[0_22px_50px_-24px_rgba(74,14,30,0.7)] max-lg:!opacity-100"
                  >
                    <div className="damask absolute inset-0 opacity-[0.08]" />
                    <div className="absolute inset-2 border border-gold/30" />
                    <div className="relative flex items-center justify-center gap-3">
                      <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
                      <figcaption className="font-caps text-xs tracking-[0.34em] text-gold-light">
                        {PROFILE.mottoCaption}
                      </figcaption>
                      <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
                    </div>
                    <blockquote className="relative mt-4 font-display text-2xl italic leading-snug text-parchment">
                      &ldquo;{PROFILE.motto}&rdquo;
                    </blockquote>
                  </motion.figure>
                </motion.div>
              </div>

              {/* Right Column: "Who I Am" Bio + Communication Links Directly Underneath */}
              <motion.div
                data-testid="home-bio-content"
                style={{ opacity: bioOpacity, y: bioShiftY }}
                className="relative z-10 pt-4 max-lg:!opacity-100 max-lg:!transform-none lg:pt-14"
              >
                <p className="font-caps text-xs tracking-[0.4em] text-burgundy">
                  <span className="mr-3 opacity-70">&sect; I</span>
                  The Person
                </p>
                <h1 className="mt-3 font-display text-5xl font-light leading-[1.02] text-maroon-dark sm:text-6xl">
                  Who I <em>Am</em>
                </h1>
                <Flourish className="my-6 w-44 text-gold-dim" />

                <div className="space-y-6 text-lg leading-relaxed text-[#332226] sm:text-[1.18rem]">
                  {PROFILE.bioParagraphs.map((paragraph, index) => (
                    <p
                      key={paragraph.slice(0, 28)}
                      className={
                        index === 0
                          ? "drop-cap font-display text-2xl leading-snug text-maroon-dark sm:text-[1.75rem]"
                          : ""
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Communication Links & Digital Twin CTA Directly Under Bio */}
                <div
                  data-testid="bio-contact-links"
                  className="mt-9 flex flex-wrap items-center gap-3 border-t border-gold-dim/40 pt-7"
                >
                  <Link
                    href="/twin"
                    data-testid="home-twin-button"
                    className="inline-flex items-center gap-2 bg-burgundy px-6 py-3 font-caps text-xs tracking-[0.24em] text-parchment shadow-[0_0_0_1px_rgba(201,165,92,0.65)] transition-colors hover:bg-maroon"
                  >
                    <MessageSquare className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    Talk to My Digital Twin
                  </Link>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-maroon-dark/45 bg-parchment-2/60 px-5 py-3 font-caps text-xs tracking-[0.22em] text-maroon-dark transition-colors hover:border-burgundy hover:bg-burgundy hover:text-parchment"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-maroon-dark/45 bg-parchment-2/60 px-5 py-3 font-caps text-xs tracking-[0.22em] text-maroon-dark transition-colors hover:border-burgundy hover:bg-burgundy hover:text-parchment"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 border border-maroon-dark/45 bg-parchment-2/60 px-5 py-3 font-caps text-xs tracking-[0.22em] text-maroon-dark transition-colors hover:border-burgundy hover:bg-burgundy hover:text-parchment"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                </div>

                {/* Personal Life Milestones */}
                <div className="mt-12 border-t border-gold-dim/40 pt-10">
                  <p className="font-caps text-[0.65rem] tracking-[0.34em] text-burgundy">
                    Moments That Shaped Me
                  </p>
                  <div
                    data-testid="life-milestones"
                    className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    {LIFE_MILESTONES.map((item) => (
                      <article
                        key={item.title}
                        className="sheen flex flex-col justify-between border border-gold-dim/45 bg-parchment-2/45 p-5"
                      >
                        <div>
                          <span className="font-display text-2xl italic text-burgundy">
                            {item.numeral}.
                          </span>
                          <h2 className="mt-1 font-display text-2xl text-maroon-dark">
                            {item.title}
                          </h2>
                          <p className="mt-2 text-base leading-relaxed text-[#463438]">
                            {item.story}
                          </p>
                        </div>
                        {item.href && (
                          <Link
                            href={item.href}
                            className="mt-4 inline-flex items-center gap-1 font-caps text-[0.62rem] tracking-[0.24em] text-burgundy hover:underline"
                          >
                            {item.linkLabel}
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Chapter Portals */}
      <section className="relative overflow-hidden border-t border-gold/20 bg-ink-2 py-20 md:py-24">
        <div className="damask absolute inset-0 opacity-[0.04]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            numeral="II"
            label="Explore"
            title={
              <>
                Pick a <em className="text-gilded">Chapter</em>
              </>
            }
          />

          <div
            data-testid="chapter-portals"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CHAPTER_PORTALS.map((portal, idx) => (
              <Reveal key={portal.href} delay={idx * 0.08}>
                <Link
                  href={portal.href}
                  className="sheen group relative flex h-full flex-col justify-between border border-gold/30 bg-gradient-to-br from-ink-3 to-ink p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/70"
                >
                  <Frame
                    className="text-gold/0 transition-colors duration-500 group-hover:text-gold/70"
                    size="h-6 w-6"
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl italic text-gold/75 transition-colors group-hover:text-gold-light">
                        {portal.numeral}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-3xl text-parchment sm:text-4xl">
                      {portal.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-bone/70">
                      {portal.line}
                    </p>
                  </div>

                  <span className="mt-8 inline-block font-caps text-[0.65rem] tracking-[0.3em] text-gold group-hover:text-gold-light">
                    Enter Chapter
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectsSection />
    </div>
  );
}
