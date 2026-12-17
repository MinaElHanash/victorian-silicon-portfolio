import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import {
  buildTwinSystemPrompt,
  retrieveTwinContext,
  sanitizeTwinReply,
} from "@/lib/twin-rag";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const FREE_MODEL_CHAIN = [
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "google/gemma-4-31b-it:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "openrouter/free",
];

const BUSY_REPLIES = [
  "I am on a quick tea break right now. Give me a moment and ask again, I will get right back to you.",
  "I am working on an important project right now. Give me a minute and I will answer you soon.",
  "Stepped away from my desk for a quick minute. Send your question again shortly and I will be right here.",
];

function pickBusyReply(): string {
  return BUSY_REPLIES[Math.floor(Math.random() * BUSY_REPLIES.length)];
}

function resolveOpenRouterApiKey(): string | null {
  if (process.env.OPENROUTER_API_KEY?.trim()) {
    return process.env.OPENROUTER_API_KEY.trim();
  }

  // Fallback for local dev when .env lives in the repository root above frontend/
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  const candidates = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "../.env"),
  ];

  for (const envFile of candidates) {
    if (!fs.existsSync(/*turbopackIgnore: true*/ envFile)) continue;
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ envFile, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      if (trimmed.startsWith("OPENROUTER_API_KEY=")) {
        const value = trimmed
          .slice("OPENROUTER_API_KEY=".length)
          .trim()
          .replace(/^["']|["']$/g, "");
        if (value) return value;
      }
    }
  }

  return null;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Please send at least one message." },
        { status: 400 }
      );
    }

    const sanitizedHistory: ChatMessage[] = body.messages
      .filter(
        (m): m is ChatMessage =>
          typeof m === "object" &&
          m !== null &&
          ("role" in m && (m.role === "user" || m.role === "assistant")) &&
          "content" in m &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-10)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1200),
      }));

    const latestUserMessage = [...sanitizedHistory]
      .reverse()
      .find((m) => m.role === "user");

    if (!latestUserMessage) {
      return NextResponse.json(
        { error: "No user question found." },
        { status: 400 }
      );
    }

    const apiKey = resolveOpenRouterApiKey();
    if (!apiKey) {
      return NextResponse.json(
        { error: pickBusyReply() },
        { status: 503 }
      );
    }

    // Retrieve only the top relevant memory chunks to keep context lean and sharp
    const priorUserQuestions = sanitizedHistory
      .filter((m) => m.role === "user")
      .slice(0, -1)
      .map((m) => m.content);

    const retrievedChunks = retrieveTwinContext(
      latestUserMessage.content,
      priorUserQuestions,
      4
    );
    const systemPrompt = buildTwinSystemPrompt(retrievedChunks);
    const topics = retrievedChunks.map((c) => c.title);

    let lastStatus = 502;
    for (const model of FREE_MODEL_CHAIN) {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:3000",
            "X-Title": "Victorian Silicon Portfolio Digital Twin",
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              ...sanitizedHistory,
            ],
            temperature: 0.55,
            max_tokens: 700,
          }),
        }
      );

      lastStatus = response.status;
      if (!response.ok) {
        continue;
      }

      const data = (await response.json()) as {
        model?: string;
        choices?: { message?: { content?: string | null } }[];
      };
      const rawContent = data.choices?.[0]?.message?.content?.trim() ?? "";
      if (!rawContent) {
        continue;
      }

      return NextResponse.json({
        reply: sanitizeTwinReply(rawContent),
        model: data.model ?? model,
        topics,
      });
    }

    return NextResponse.json(
      { error: pickBusyReply() },
      { status: lastStatus === 429 ? 429 : 503 }
    );
  } catch {
    return NextResponse.json({ error: pickBusyReply() }, { status: 500 });
  }
}
