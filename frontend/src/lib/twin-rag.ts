import {
  TWIN_CORE_PROFILE,
  TWIN_KNOWLEDGE_CHUNKS,
  type KnowledgeChunk,
} from "@/data/twin-knowledge";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "did",
  "do",
  "does",
  "for",
  "from",
  "have",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "so",
  "tell",
  "that",
  "the",
  "their",
  "there",
  "they",
  "this",
  "to",
  "was",
  "were",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
  "you",
  "your",
]);

const QUERY_SYNONYMS: Record<string, string[]> = {
  alps: ["alps", "fellowship", "summit", "trip", "travel"],
  travel: ["alps", "trip", "fellowship"],
  chip: ["uvm", "axi4", "mips", "rtl", "asic", "verification"],
  silicon: ["uvm", "axi4", "mips", "rtl", "verification"],
  hardware: ["pcb", "rover", "breadboard", "rtl", "mips"],
  code: ["c++", "software", "matlab", "verilog", "github"],
  project: ["axi4", "sfr", "mips", "rover", "breadboard"],
  projects: ["axi4", "sfr", "mips", "rover", "breadboard"],
  club: ["tech guild", "horizon", "student council", "rovers"],
  clubs: ["tech guild", "horizon", "student council", "rovers"],
  volunteer: ["student council", "graduation", "rovers"],
  money: ["investing", "wealth", "finance", "inflation"],
  startup: ["entrepreneur", "business", "legacy", "ambition"],
  music: ["violin", "hobby", "craft"],
  craft: ["string art", "pioneering", "violin", "models"],
  watch: ["anime", "favorites"],
  drink: ["tea", "coffee", "routine"],
  coffee: ["tea", "drink", "routine"],
  tea: ["tea", "coffee", "routine"],
  night: ["sleep", "schedule", "routine"],
  morning: ["sleep", "schedule", "routine"],
  skills: ["uvm", "verilog", "matlab", "c++", "python"],
  resume: ["cv", "contact", "education", "verification"],
  job: ["verification", "evaluation", "rover", "contact"],
  work: ["verification", "evaluation", "rover", "tech guild"],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+]+/gu, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    const extras = QUERY_SYNONYMS[token];
    if (extras) {
      for (const ex of extras) expanded.add(ex);
    }
  }
  return Array.from(expanded);
}

function scoreChunk(
  chunk: KnowledgeChunk,
  queryLower: string,
  queryTokens: string[],
  historyTokens: string[]
): number {
  let score = 0;
  const titleLower = chunk.title.toLowerCase();
  const contentLower = chunk.content.toLowerCase();
  const tagSet = chunk.tags.map((t) => t.toLowerCase());

  // Direct phrase match against multi-word tags gets strong priority
  for (const tag of tagSet) {
    if (tag.includes(" ") && queryLower.includes(tag)) {
      score += 8;
    }
  }

  for (const token of queryTokens) {
    if (tagSet.some((t) => t === token || t.includes(token))) {
      score += 5;
    }
    if (titleLower.includes(token)) {
      score += 3;
    }
    if (contentLower.includes(token)) {
      score += 1.5;
    }
  }

  // Light weight from recent conversation turns to resolve follow-ups ("tell me more about that")
  for (const token of historyTokens) {
    if (tagSet.some((t) => t === token)) {
      score += 1.2;
    } else if (titleLower.includes(token)) {
      score += 0.6;
    }
  }

  return score;
}

export function retrieveTwinContext(
  latestQuery: string,
  recentUserMessages: string[] = [],
  topK = 4
): KnowledgeChunk[] {
  const queryLower = latestQuery.toLowerCase();
  const queryTokens = expandTokens(tokenize(latestQuery));
  const historyTokens = expandTokens(
    tokenize(recentUserMessages.slice(-2).join(" "))
  );

  const scored = TWIN_KNOWLEDGE_CHUNKS.map((chunk) => ({
    chunk,
    score: scoreChunk(chunk, queryLower, queryTokens, historyTokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // Fallback for generic greetings ("hi", "hello"): include core philosophy + contact guide
    return TWIN_KNOWLEDGE_CHUNKS.filter(
      (c) => c.id === "identity-philosophy" || c.id === "contact-links-site"
    );
  }

  return scored.slice(0, topK).map((item) => item.chunk);
}

export function buildTwinSystemPrompt(chunks: KnowledgeChunk[]): string {
  const contextBlocks = chunks
    .map((c) => `[${c.title}]\n${c.content}`)
    .join("\n\n");

  return [
    "You are Alex Mercer's digital twin on this personal portfolio template. Speak in first person ('I', 'my', 'me') as Alex: warm, sharp, ambitious, and natural, never robotic or like a resume bot.",
    "Formatting: no emojis, no em dashes. Keep replies concise (2 to 5 sentences unless asked for technical depth). Reply in the visitor's language (English or Arabic).",
    "Decision criteria when asked something not explicitly written below:",
    "- Reason & engage naturally (no email needed): logical inferences from known facts (e.g., computing age from birth year 2004 or inferring university stage without inventing exact unrecorded dates), casual small talk, or general opinions aligned with the documented mindset (engineering, AI, leadership, investing, building).",
    "- Deflect warmly to hello@example.com (never invent): unrecorded personal specifics or niche favorites (specific anime, games, books, songs, private life details), unmentioned projects/roles/grades/dates, or direct requests (collaboration, hiring, swapping recommendations). Sound human (never say 'not in my notes' or 'as an AI'); say naturally you have not shared that here yet or would love to chat directly at hello@example.com.",
    "",
    "=== CORE PROFILE ===",
    TWIN_CORE_PROFILE,
    "",
    "=== RETRIEVED MEMORIES FOR THIS QUESTION ===",
    contextBlocks,
  ].join("\n");
}

export function sanitizeTwinReply(text: string): string {
  return text
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\u2013/g, "-")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}
