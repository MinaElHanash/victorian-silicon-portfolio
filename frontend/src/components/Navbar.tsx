"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { Download } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { Monogram } from "./Ornaments";

const NUMERALS = ["I", "II", "III", "IV", "V"];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-gold"
          onClick={() => setMobileOpen(false)}
          aria-label="Alex Mercer, home"
        >
          <Monogram className="h-9 w-9 transition-transform duration-700 group-hover:rotate-90" />
          <span className="font-caps text-sm tracking-[0.28em] text-parchment">
            Mercer
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item, idx) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 font-caps text-[0.72rem] tracking-[0.26em] transition-colors ${
                  active ? "text-gold-light" : "text-bone/80 hover:text-gold-light"
                }`}
              >
                <span className="mr-1.5 text-gold/60">{NUMERALS[idx]}.</span>
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-500 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-2 border border-gold/60 bg-burgundy px-4 py-2 font-caps text-[0.68rem] tracking-[0.26em] text-parchment transition-all duration-300 hover:bg-maroon hover:border-gold"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CV
          </a>
        </nav>

        <button
          type="button"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-gold/30 md:hidden"
        >
          <span
            className={`h-px w-5 bg-gold transition-transform ${
              mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-gold transition-transform ${
              mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="border-t border-gold/15 bg-ink px-6 pb-6 pt-3 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block border-b border-gold/10 py-3.5 font-caps text-xs tracking-[0.28em] transition-colors ${
                      active ? "text-gold-light" : "text-bone/85 hover:text-gold"
                    }`}
                  >
                    <span className="mr-3 text-gold/60">{NUMERALS[idx]}.</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={PROFILE.cvPath}
            download
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-gold/60 bg-burgundy px-4 py-3 font-caps text-xs tracking-[0.26em] text-parchment"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </nav>
      )}

      <motion.div
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-gold-dim via-gold-light to-gold"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
