import Link from "next/link";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { Monogram } from "./Ornaments";

export function Footer() {
  return (
    <footer className="relative border-t border-gold/25 bg-ink text-bone/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <Monogram className="mt-0.5 h-9 w-9 shrink-0 text-gold" />
            <div>
              <p className="font-display text-2xl text-parchment">
                {PROFILE.displayName}
              </p>
              <p className="mt-1 font-mono text-xs text-gold/75">
                {PROFILE.location}
              </p>
            </div>
          </div>

          <div>
            <p className="font-caps text-[0.65rem] tracking-[0.35em] text-gold">
              Chapters
            </p>
            <ul className="mt-3 space-y-2 text-base">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-bone/75 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-caps text-[0.65rem] tracking-[0.35em] text-gold">
              Reach Out
            </p>
            <ul className="mt-3 space-y-2 text-base">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-gold-light transition-colors hover:underline"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone/75 transition-colors hover:text-gold-light"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone/75 transition-colors hover:text-gold-light"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.cvPath}
                  download
                  className="text-gold transition-colors hover:text-gold-light"
                >
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
