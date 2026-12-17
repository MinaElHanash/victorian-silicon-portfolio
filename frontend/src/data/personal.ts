export interface FilmstripImage {
  id: string;
  src: string;
  alt: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  tag: string;
  note: string;
}

export interface PersonalThought {
  id: string;
  numeral: string;
  topic: string;
  date: string;
  title: string;
  body: string[];
  closing: string;
}

const PERSONAL_FILES: string[] = Array.from(
  { length: 13 },
  (_, i) => `/media/personal/strip-${String(i + 1).padStart(2, "0")}.svg`
);

export const PERSONAL_FILMSTRIP: FilmstripImage[] = PERSONAL_FILES.map(
  (src, index) => ({
    id: `personal-frame-${index + 1}`,
    src,
    alt: `Personal frame ${index + 1}`,
  })
);

export const HOBBIES_AND_CRAFT: HobbyItem[] = [
  {
    id: "violin",
    title: "Violin",
    tag: "Beginner",
    note: "Still learning how to make it sing instead of screech. With no frets to hide behind, every millimeter on the fingerboard counts.",
  },
  {
    id: "string-art",
    title: "String Art",
    tag: "Craft",
    note: "Hammering pins in geometry and pulling thread across wood until an image slowly appears out of straight lines.",
  },
  {
    id: "scouting-pioneering",
    title: "Miniature Pioneering Models",
    tag: "Scouting",
    note: "Building tabletop towers, bridges, and camp gates using real scouting knots and lashings scaled down to hand size.",
  },
  {
    id: "anime",
    title: "Anime",
    tag: "Stories",
    note: "Big fan of long story arcs, memorable soundtracks, and characters who actually earn their growth.",
  },
  {
    id: "gaming",
    title: "Gaming",
    tag: "Play",
    note: "My favorite way to switch off, test strategy, and compete with friends in co-op sessions after a long week.",
  },
];

export const PERSONAL_THOUGHTS: PersonalThought[] = [
  {
    id: "thought-progression",
    numeral: "I",
    topic: "Growth",
    date: "Dec 2026",
    title: "Titles Fade, the Progression Stays",
    body: [
      "Starting out taking small tasks nobody noticed taught me more than any title ever did. Year by year, responsibility grows when you consistently close the loop on what you own.",
      "Standing on stage feels great for an evening, but the real reward is the progression in between and the teammates who stood beside you when plans went sideways.",
    ],
    closing: "Go alone if you want speed. Bring the right people if you want distance.",
  },
  {
    id: "thought-summit",
    numeral: "II",
    topic: "Perspective",
    date: "Aug 2026",
    title: "What a Week Abroad Changed",
    body: [
      "Touring global research centers and pitching an AI energy project alongside fellows from five countries shrunk the distance between a university lab and global engineering.",
      "Values like courage, curiosity, and collaboration sound abstract on slides. Spending a week with dozens of peers from everywhere makes them real.",
    ],
    closing: "Arrive expecting a formal week, leave with friends in ten time zones.",
  },
  {
    id: "thought-leadership",
    numeral: "III",
    topic: "Leadership",
    date: "Jun 2026",
    title: "Ask Better Questions, Make Room for People",
    body: [
      "Structured problem-solving frameworks sharpen how you dissect messy work. Even more than tools, they change how you run a room.",
      "Good teams do not need a leader who pretends to know every answer. They need psychological safety so someone can speak up, take a smart risk, or admit a mistake early.",
    ],
    closing: "Leadership is creating the space where other people can do their best work.",
  },
  {
    id: "thought-time-value",
    numeral: "IV",
    topic: "Money & Time",
    date: "Jul 2025",
    title: "Why Idle Money Quietly Shrinks",
    body: [
      "A single cash flow diagram in an Engineering Economy lecture made compounding unforgettable: borrow 10,000, pay back 3,000 after three years, and at 10% compounding you still owe more than 12,475 by year five.",
      "Inflation works quietly in the same direction. Leaving cash untouched does not keep it safe; it slowly trades away your purchasing power.",
    ],
    closing: "Time multiplies whatever system you put your money into.",
  },
  {
    id: "thought-wealth-ladder",
    numeral: "V",
    topic: "Finance",
    date: "Jul 2025",
    title: "Knowing Where You Stand on the Financial Ladder",
    body: [
      "Breaking personal finance into clear stages (Survival, Struggle, Stability, Security, Independence, Freedom, and Abundance) turns vague ambition into a map.",
      "You do not jump from step two to step six overnight. You figure out your current rung, build real savings and skills, and focus on climbing one tier at a time.",
    ],
    closing: "Financial freedom is not about flash. It is about owning your own calendar.",
  },
  {
    id: "thought-small-teams",
    numeral: "VI",
    topic: "Execution",
    date: "Sep 2026",
    title: "Small Teams Win on Execution",
    body: [
      "Running a small technical society taught me that headcount is overrated. When everyone cares, a compact team can automate its own systems and punch far above its weight.",
      "Real partnerships happen when you deliver something tangible, not just a logo on a poster.",
    ],
    closing: "Small team, big room.",
  },
];
