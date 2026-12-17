"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { TWIN_STARTER_PROMPTS } from "@/data/twin-knowledge";
import { Circuitry, Flourish, Frame } from "@/components/Ornaments";

interface TwinMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  topics?: string[];
  model?: string;
}

const WELCOME_MESSAGE: TwinMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey, I am Alex's digital twin (sample persona for this public Victorian Silicon portfolio template). Ask me anything about digital verification, the Alps fellowship week, campus leadership, hobbies, or how this template works.",
};

const FALLBACK_BUSY_REPLY =
  "I am on a quick tea break right now. Give me a moment and ask again, I will get right back to you.";

export default function DigitalTwinPage() {
  const [messages, setMessages] = useState<TwinMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: TwinMessage = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json()) as {
        reply?: string;
        topics?: string[];
        model?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${nextIdRef.current++}`,
            role: "assistant",
            content: data.error ?? FALLBACK_BUSY_REPLY,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${nextIdRef.current++}`,
          role: "assistant",
          content: data.reply as string,
          topics: data.topics,
          model: data.model,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${nextIdRef.current++}`,
          role: "assistant",
          content: FALLBACK_BUSY_REPLY,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput("");
  };

  const hasConversation = messages.length > 1;

  return (
    <div className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-ink">
      <div className="damask pointer-events-none absolute inset-0 opacity-[0.045]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(128,15,47,0.36),transparent_70%)]"
      />
      <Circuitry className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[18vw] max-w-xs text-gold/20 lg:block" />
      <Circuitry className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[18vw] max-w-xs -scale-x-100 text-gold/20 lg:block" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {/* Compact Header */}
        <header className="mb-8 text-center">
          <p className="font-caps text-[0.68rem] tracking-[0.42em] text-gold">
            &sect; V &nbsp; Digital Twin
          </p>
          <h1 className="mt-3 font-display text-4xl font-light leading-tight text-parchment sm:text-6xl">
            Talk to <em className="text-gilded font-normal">Alex</em>
          </h1>
          <Flourish className="mx-auto mt-4 w-44 text-gold" />
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
            Ask me anything about engineering projects, the Alpine fellowship,
            leadership, hobbies, or this template.
          </p>
        </header>

        {/* Interactive Chat Folio */}
        <section
          aria-label="Digital twin conversation"
          data-testid="twin-chat-folio"
          className="relative border border-gold/45 bg-ink-2/95 shadow-[0_30px_80px_-30px_rgba(128,15,47,0.7)]"
        >
          <Frame className="text-gold/55" size="h-6 w-6" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 bg-ink/80 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portraitImage}
                alt={PROFILE.displayName}
                className="h-10 w-10 border border-gold/70 object-cover"
              />
              <div>
                <p className="font-display text-xl leading-none text-parchment">
                  {PROFILE.displayName}
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.65rem] text-gold/80">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  Digital Twin &middot; Online
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-1.5 border border-gold/35 px-3.5 py-2 font-caps text-[0.62rem] tracking-[0.22em] text-gold-light transition-colors hover:border-gold hover:bg-gold/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              New Chat
            </button>
          </div>

          {/* Messages Viewport */}
          <div
            ref={listRef}
            data-testid="twin-messages"
            className="relative z-10 max-h-[52vh] min-h-[320px] space-y-4 overflow-y-auto px-5 py-6 sm:px-7"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  data-testid={
                    isUser ? "twin-message-user" : "twin-message-assistant"
                  }
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] border p-4 sm:max-w-[80%] sm:p-5 ${
                      isUser
                        ? "border-gold/50 bg-maroon-dark/85 text-parchment"
                        : "border-gold/25 bg-ink/90 text-bone"
                    }`}
                  >
                    <p className="mb-1.5 font-caps text-[0.6rem] tracking-[0.28em] text-gold/85">
                      {isUser ? "You" : PROFILE.displayName}
                    </p>
                    <div className="space-y-2.5 whitespace-pre-wrap text-base leading-relaxed sm:text-[1.06rem]">
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div
                data-testid="twin-loading"
                className="flex justify-start"
                aria-live="polite"
              >
                <div className="border border-gold/25 bg-ink/90 px-5 py-4 text-bone/80">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-gold-light">
                    <Sparkles
                      className="h-3.5 w-3.5 animate-pulse text-gold"
                      aria-hidden="true"
                    />
                    Mina is thinking...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Starter Prompt Chips */}
          {!hasConversation && (
            <div
              data-testid="twin-starter-prompts"
              className="relative z-10 border-t border-gold/15 bg-ink/50 px-5 py-4 sm:px-7"
            >
              <p className="mb-2.5 font-caps text-[0.6rem] tracking-[0.3em] text-gold/80">
                Try Asking
              </p>
              <div className="flex flex-wrap gap-2">
                {TWIN_STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(prompt)}
                    className="border border-gold/30 bg-ink-2 px-3.5 py-2 text-left text-sm text-bone/85 transition-colors hover:border-gold hover:bg-maroon-dark/70 hover:text-parchment disabled:opacity-50 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="relative z-10 flex items-center gap-3 border-t border-gold/25 bg-ink px-5 py-4 sm:px-7"
          >
            <label htmlFor="twin-input" className="sr-only">
              Ask Mina a question
            </label>
            <input
              id="twin-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about my projects, Switzerland, clubs, hobbies, or vision..."
              disabled={loading}
              maxLength={1000}
              className="flex-1 border border-gold/30 bg-ink-2 px-4 py-3 text-base text-parchment placeholder:text-bone/45 focus:border-gold focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 border border-gold/60 bg-burgundy px-5 py-3 font-caps text-xs tracking-[0.24em] text-parchment transition-colors hover:bg-maroon disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
