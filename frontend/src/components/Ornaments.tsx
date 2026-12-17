type Props = { className?: string };

export function Flourish({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 240 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      className={className}
      aria-hidden
    >
      <path d="M0 12H90M150 12H240" />
      <circle cx="88" cy="12" r="1.4" fill="currentColor" />
      <circle cx="152" cy="12" r="1.4" fill="currentColor" />
      <path d="M110 12C104 12 101 6 96 7.5C92 9 93.5 14 97.5 13.2" />
      <path d="M110 12C104 12 101 18 96 16.5C92 15 93.5 10 97.5 10.8" />
      <path d="M130 12C136 12 139 6 144 7.5C148 9 146.5 14 142.5 13.2" />
      <path d="M130 12C136 12 139 18 144 16.5C148 15 146.5 10 142.5 10.8" />
      <path d="M120 2L130 12L120 22L110 12Z" />
      <path d="M120 7L125 12L120 17L115 12Z" fill="currentColor" />
    </svg>
  );
}

export function Corner({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
      aria-hidden
    >
      <path d="M1 47V12Q1 1 12 1H47" />
      <path d="M7 47V16Q7 7 16 7H47" opacity="0.45" />
      <path d="M13 22C13 16 16 13 22 13C26 13 27 17 24.5 18.5C22.5 19.5 21 17.5 22.5 16.5" />
      <circle cx="1" cy="1" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Frame({
  className = "text-gold/70",
  size = "h-8 w-8",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    >
      <Corner className={`absolute left-2 top-2 ${size}`} />
      <Corner className={`absolute right-2 top-2 ${size} -scale-x-100`} />
      <Corner className={`absolute bottom-2 left-2 ${size} -scale-y-100`} />
      <Corner className={`absolute bottom-2 right-2 ${size} -scale-100`} />
    </div>
  );
}

export function Monogram({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path d="M24 1L47 24L24 47L1 24Z" stroke="currentColor" strokeWidth="1" />
      <path
        d="M24 5L43 24L24 43L5 24Z"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.5"
      />
      <text
        x="24"
        y="29.5"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 17,
          fontWeight: 500,
        }}
      >
        AM
      </text>
    </svg>
  );
}

export function Crest({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <defs>
        <path
          id="crest-ring"
          d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"
        />
      </defs>
      <g className="spin-slow">
        <circle
          cx="100"
          cy="100"
          r="96"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="1 5"
        />
        <text
          fill="currentColor"
          style={{ fontFamily: "var(--font-caps)", fontSize: 10.5 }}
        >
          <textPath href="#crest-ring" textLength="484" lengthAdjust="spacing">
            VERITAS IN SILICIO &#8226; ZURICH &#8226; MMXXVI &#8226;
          </textPath>
        </text>
      </g>
      <circle cx="100" cy="100" r="66" stroke="currentColor" strokeWidth="0.8" />
      <circle
        cx="100"
        cy="100"
        r="61"
        stroke="currentColor"
        strokeWidth="0.4"
        opacity="0.6"
      />
      <path
        d="M100 48L152 100L100 152L48 100Z"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.5"
      />
      <text
        x="100"
        y="114"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 44,
          fontWeight: 400,
        }}
      >
        AM
      </text>
    </svg>
  );
}

const CIRCUIT_TRACES = [
  { d: "M0 140H120L160 180V290L200 330H240", via: [240, 330] },
  { d: "M0 220H70L110 260V430L150 470H220", via: [220, 470] },
  { d: "M0 540H100L140 500V400", via: [140, 400] },
  { d: "M0 620H170L210 660V760", via: [210, 760] },
  { d: "M0 700H50L90 740H160", via: [160, 740] },
  { d: "M30 0V50L70 90H200", via: [200, 90] },
];

export function Circuitry({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 400 800"
      fill="none"
      className={className}
      aria-hidden
      preserveAspectRatio="xMinYMid slice"
    >
      {CIRCUIT_TRACES.map((t, i) => (
        <g key={i}>
          <path
            d={t.d}
            className="trace"
            stroke="currentColor"
            strokeWidth="1"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
          <path
            d={t.d}
            className="pulse"
            stroke="#f5e7bf"
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ animationDelay: `${2 + i * 0.9}s` }}
          />
          <circle
            cx={t.via[0]}
            cy={t.via[1]}
            r="4"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx={t.via[0]} cy={t.via[1]} r="1.5" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
