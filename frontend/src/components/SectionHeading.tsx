import { Flourish } from "./Ornaments";
import { Reveal } from "./Reveal";

type Props = {
  numeral: string;
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  tone?: "dark" | "light";
};

export function SectionHeading({
  numeral,
  label,
  title,
  subtitle,
  tone = "dark",
}: Props) {
  const light = tone === "light";
  return (
    <Reveal className="mb-12 text-center md:mb-16">
      <p
        className={`font-caps text-xs tracking-[0.42em] uppercase ${
          light ? "text-burgundy" : "text-gold"
        }`}
      >
        <span className="mr-3 opacity-70">&sect; {numeral}</span>
        {label}
      </p>
      <h2
        className={`mt-4 text-balance font-display text-4xl font-light leading-[1.06] md:text-6xl ${
          light ? "text-maroon-dark" : "text-parchment"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-xl text-base md:text-lg leading-relaxed ${
            light ? "text-steel" : "text-bone/70"
          }`}
        >
          {subtitle}
        </p>
      )}
      <Flourish
        className={`mx-auto mt-6 w-48 ${light ? "text-gold-dim" : "text-gold"}`}
      />
    </Reveal>
  );
}
