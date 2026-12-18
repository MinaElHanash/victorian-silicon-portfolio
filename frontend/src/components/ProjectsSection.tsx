import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Frame } from "./Ornaments";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  return (
    <section className="relative overflow-hidden border-t border-gold/20 bg-ink-2 py-20 md:py-24">
      <div className="damask absolute inset-0 opacity-[0.04]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          numeral="III"
          label="Portfolio"
          title={
            <>
              Selected <em className="text-gilded">Work</em>
            </>
          }
          subtitle="Three projects you can open right now: a deployed full-stack application, a live research deck, and a hardware verification environment."
        />

        <div
          data-testid="project-cards"
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {PROJECTS.map((project, index) => (
            <Reveal key={project.href} delay={index * 0.08}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen group flex h-full flex-col border border-gold/30 bg-gradient-to-br from-ink-3 to-ink transition-all duration-500 hover:-translate-y-1 hover:border-gold/70"
              >
                <div className="relative overflow-hidden border-b border-gold/25">
                  <Frame className="z-10 text-gold/70" size="h-5 w-5" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top saturate-[0.9] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-2xl italic text-gold/75">
                        {project.numeral}.
                      </span>
                      <span className="text-right font-mono text-[0.62rem] tracking-[0.14em] text-gold/70">
                        {project.meta}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl text-parchment sm:text-[1.65rem]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-bone/70">
                      {project.line}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 font-caps text-[0.65rem] tracking-[0.3em] text-gold transition-colors group-hover:text-gold-light">
                    {project.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
