import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  CHAPTER_PORTALS,
  LIFE_MILESTONES,
  NAV_ITEMS,
  PROFILE,
} from "@/data/profile";
import { CAREER_MEDIA, CAREER_TRACKS } from "@/data/career";
import {
  ACTIVITY_PHOTOS,
  FEATURED_TRIP,
  JOURNEY_CHAPTERS,
  ORGANIZATION_SEALS,
} from "@/data/extracurriculars";
import {
  HOBBIES_AND_CRAFT,
  PERSONAL_FILMSTRIP,
  PERSONAL_THOUGHTS,
} from "@/data/personal";
import { TWIN_KNOWLEDGE_CHUNKS } from "@/data/twin-knowledge";
import {
  buildTwinSystemPrompt,
  retrieveTwinContext,
  sanitizeTwinReply,
} from "@/lib/twin-rag";

const PUBLIC_DIR = path.resolve(__dirname, "../../public");
const SRC_DIR = path.resolve(__dirname, "..");
const EMOJI_REGEX = /\p{Extended_Pictographic}/u;
const EM_DASH_REGEX = /\u2014|&mdash;/;

function assertPublicAssetExists(webPath: string) {
  const fullPath = path.join(PUBLIC_DIR, webPath.replace(/^\//, ""));
  expect(fs.existsSync(fullPath), `Missing public asset: ${webPath}`).toBe(
    true
  );
}

function listSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listSourceFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe("Data, Asset, RAG & Style Integrity", () => {
  it("resolves CV.pdf and portrait asset on disk", () => {
    assertPublicAssetExists(PROFILE.cvPath);
    assertPublicAssetExists(PROFILE.portraitImage);
  });

  it("resolves all 5 career media assets on disk", () => {
    const careerValues = Object.values(CAREER_MEDIA);
    expect(careerValues).toHaveLength(5);
    careerValues.forEach(assertPublicAssetExists);
  });

  it("resolves all 20 activity photos and all 6 featured trip photos on disk", () => {
    expect(ACTIVITY_PHOTOS).toHaveLength(20);
    ACTIVITY_PHOTOS.forEach((photo) => assertPublicAssetExists(photo.src));
    expect(FEATURED_TRIP.photos).toHaveLength(6);
    FEATURED_TRIP.photos.forEach((photo) =>
      assertPublicAssetExists(photo.src)
    );
  });

  it("resolves all 13 personal filmstrip images on disk", () => {
    expect(PERSONAL_FILMSTRIP).toHaveLength(13);
    PERSONAL_FILMSTRIP.forEach((img) => assertPublicAssetExists(img.src));
  });

  it("keeps core personal identity, tracks, chapters, and Twin routes structured cleanly", () => {
    expect(PROFILE.headline).toBe("Built to Build");
    expect(PROFILE.bioParagraphs).toHaveLength(5);
    expect(LIFE_MILESTONES).toHaveLength(4);
    expect(CAREER_TRACKS[0].id).toBe("digital-verification");
    expect(CAREER_TRACKS).toHaveLength(4);
    expect(NAV_ITEMS.map((n) => n.href)).toEqual([
      "/",
      "/career",
      "/extracurriculars",
      "/personal",
      "/twin",
    ]);
    expect(CHAPTER_PORTALS).toHaveLength(4);
    expect(JOURNEY_CHAPTERS).toHaveLength(4);
    expect(ORGANIZATION_SEALS).toHaveLength(4);
    expect(HOBBIES_AND_CRAFT).toHaveLength(5);
    expect(PERSONAL_THOUGHTS).toHaveLength(6);
    expect(TWIN_KNOWLEDGE_CHUNKS.length).toBeGreaterThanOrEqual(15);
  });

  it("retrieves relevant compact memory chunks without blowing up context window", () => {
    const alps = retrieveTwinContext("Tell me about your trip to the Alps", [], 4);
    expect(alps[0].id).toBe("fellowship-alps-trip");

    const axi = retrieveTwinContext("How many RTL bugs did you find in AXI4 UVM?", [], 4);
    expect(axi[0].id).toBe("verification-axi4-sfr");

    const hobby = retrieveTwinContext("Do you play violin or make string art?", [], 4);
    expect(hobby[0].id).toBe("hobbies-craft-personal");

    // Ensure full prompt stays lean compared to dumping the full knowledge base
    const fullKbSize = TWIN_KNOWLEDGE_CHUNKS.map((c) => c.content).join("\n").length;
    const prompt = buildTwinSystemPrompt(alps);
    expect(prompt.length).toBeLessThan(fullKbSize);

    // Ensure reply sanitizer strips em dashes and emojis cleanly
    expect(sanitizeTwinReply("Hello \u2014 world!")).toBe("Hello, world!");
  });

  it("contains zero emojis and zero em dashes across all source files", () => {
    const files = listSourceFiles(SRC_DIR);
    for (const file of files) {
      if (file.endsWith("data-integrity.test.ts")) continue;
      const content = fs.readFileSync(file, "utf8");
      expect(EMOJI_REGEX.test(content), `Emoji found in ${file}`).toBe(false);
      expect(EM_DASH_REGEX.test(content), `Em dash found in ${file}`).toBe(
        false
      );
    }
  });
});
