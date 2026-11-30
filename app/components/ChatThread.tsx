"use client";

import { useEffect, useRef, useState } from "react";

/** Milliseconds between a question appearing and the participant's typing dots starting, and how long the dots show. */
const PAUSE_BEFORE_TYPING = 1800;
const TYPING_TIME = 1500;

export type ChatMessage = { from: "interviewer" | "participant"; text: string; name: string };

/**
 * A short text-message exchange that plays once when it scrolls into view: the interviewer "sends" a question,
 * the participant's three typing dots bounce, then their answer appears, and so on. Every message is in the page
 * from the start (hidden only visually), so screen readers get the whole conversation, and visitors who prefer
 * reduced motion see it all at once.
 */
export function ChatThread({ messages, label }: { messages: ChatMessage[]; label: string }) {
  const root = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState(0); // how many messages have been sent
  const [typing, setTyping] = useState(-1); // index of the message being "typed"
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(messages.length);
      setStarted(true);
      return;
    }
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [messages.length]);

  useEffect(() => {
    if (!started || shown >= messages.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = messages[shown];
    const timers: number[] = [];
    if (next.from === "participant") {
      // A beat after the question lands, then the typing dots, then the answer.
      timers.push(
        window.setTimeout(() => setTyping(shown), PAUSE_BEFORE_TYPING),
        window.setTimeout(() => {
          setTyping(-1);
          setShown(shown + 1);
        }, PAUSE_BEFORE_TYPING + TYPING_TIME),
      );
    } else {
      timers.push(window.setTimeout(() => setShown(shown + 1), shown === 0 ? 500 : 900));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [started, shown, messages]);

  return (
    <ul ref={root} aria-label={label} className="chat-thread mx-auto mt-5 max-w-[520px] space-y-1">
      {messages.map((m, i) => {
        const mine = m.from === "participant";
        const sent = i < shown;
        const typingNow = typing === i;
        const visible = sent || typingNow;
        return (
          <li key={m.text} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
            <span
              aria-hidden="true"
              className={`px-3 text-[12px] font-semibold leading-snug text-muted transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
            >
              {m.name}
            </span>
            {/* The typing dots and the message share one cell, so the row is exactly as big as the message. */}
            <div className="grid max-w-[85%]">
              <div
                aria-hidden="true"
                style={{ gridArea: "1 / 1" }}
                className={`chat-bubble self-start ${mine ? "chat-bubble--me" : ""} flex items-center gap-1.5 !px-4 !py-3.5 ${typingNow ? "chat-in" : "chat-out"}`}
              >
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
              <div
                style={{ gridArea: "1 / 1" }}
                className={`chat-bubble ${mine ? "chat-bubble--me" : ""} ${m.text.length <= 4 ? "min-w-[4.5rem] text-center" : ""} ${sent ? "chat-in" : "chat-out"} ${mine ? "origin-bottom-right" : "origin-bottom-left"}`}
              >
                <span className="sr-only">{m.name}: </span>
                {m.text}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 26 17"
                  className={`absolute top-full -mt-px h-[14px] w-[21px] overflow-visible ${mine ? "right-5 -scale-x-100" : "left-5"}`}
                >
                  <path d="M0 0H25C17 3 10 9 2 16C3.5 10 1 4 0 0Z" fill="currentColor" className={mine ? "text-teal-deep" : "text-[var(--bubble-to,#ccd8c7)]"} />
                </svg>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
