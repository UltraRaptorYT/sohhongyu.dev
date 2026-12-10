"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { track } from "../lib/analytics";
import { Avatar } from "./avatar";
import { BrushUnderline, InkRays } from "./paper-details";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Laptop, Gamepad2, Sparkles, Users } from "lucide-react";
import { archiveProjects } from "../lib/project-archive";
import { ProjectBookButton } from "./project-book-button";

type Message = { role: "you" | "hong"; text: string };
const CHAT_STORAGE_KEY = "portfolio-chat-history-v1";
const CHAT_RATE_KEY = "portfolio-chat-rate-v1";
const CHAT_MAX_MESSAGES = 20;
const CHAT_TTL_MS = 24 * 60 * 60 * 1000;
const CHAT_RATE_WINDOW_MS = 10 * 60 * 1000;
const CHAT_RATE_LIMIT = 12;

const prompts = [
  "What have you built?",
  "Show me something cool.",
  "What are you working on?",
  "Can we collaborate?",
];
const promptIcons = [Laptop, Gamepad2, Sparkles, Users];
const chatProjectDescriptions: Record<string, string> = {
  overcooked: "A real-life cooking game for 80+ campers.",
  "shape-up": "A platformer where you are the platform.",
};

function projectCardDescription(project: { id: string; description: string }) {
  const text =
    chatProjectDescriptions[project.id] ?? project.description.trim();
  if (text.length <= 72) return text;
  const excerpt = text
    .slice(0, 72)
    .replace(/\s+\S*$/, "")
    .replace(/[\s,;:.!?]+$/, "");
  return `${excerpt}…`;
}

function mentionedProjects(text: string) {
  const lower = text.toLocaleLowerCase();
  return archiveProjects
    .map((project) => ({
      project,
      position: lower.indexOf(project.name.toLocaleLowerCase()),
    }))
    .filter(({ project, position }) => {
      if (position < 0) return false;
      const before = lower[position - 1] ?? " ";
      const after = lower[position + project.name.length] ?? " ";
      return !/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after);
    })
    .sort((a, b) => a.position - b.position)
    .slice(0, 2)
    .map(({ project }) => project);
}
const greetings = [
  "Eh, you made it this far! Got a question for me?",
  "Hey there! Curious about a project? Ask away.",
  "Hello! Looking for something fun to try? Ask me!",
  "Psst... want to know how something was built?",
  "Welcome! Pick a question or surprise me with your own.",
];
const thinkingMessages = [
  "Let me dig through the notes…",
  "Hang on, finding the good bits…",
  "One moment, putting the pieces together…",
  "Let me have a think…",
];

function questionTopic(question: string) {
  const q = question.toLowerCase();
  if (/working on|current|building/.test(q)) return "current_work";
  if (/technical|hardest|challeng|complex|camera|pose/.test(q))
    return "technical_work";
  if (/interact|play|game|cursor/.test(q)) return "interactive_work";
  if (/stack|tech|language|tool/.test(q)) return "technology";
  if (/contact|email|hire|intern/.test(q)) return "contact";
  return "projects";
}

export function PortfolioChat({
  loggingAvailable = false,
}: {
  loggingAvailable?: boolean;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [limitMessage, setLimitMessage] = useState("");
  const requestTimes = useRef<number[]>([]);
  const sending = useRef(false);
  const skipRestoredWrite = useRef(true);
  const conversationId = useRef<string | null>(null);
  const [greeting, setGreeting] = useState("");
  const [thinking, setThinking] = useState(thinkingMessages[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const lastThinkingRef = useRef(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored = JSON.parse(
          localStorage.getItem(CHAT_STORAGE_KEY) ?? "null",
        );
        if (
          stored &&
          typeof stored.savedAt === "number" &&
          Date.now() - stored.savedAt < CHAT_TTL_MS &&
          Array.isArray(stored.messages)
        ) {
          setMessages(
            stored.messages
              .filter(
                (item: Message) =>
                  item &&
                  (item.role === "you" || item.role === "hong") &&
                  typeof item.text === "string" &&
                  item.text.length <= 4000,
              )
              .slice(-CHAT_MAX_MESSAGES),
          );
        } else {
          localStorage.removeItem(CHAT_STORAGE_KEY);
        }
        const times: unknown = JSON.parse(
          localStorage.getItem(CHAT_RATE_KEY) ?? "[]",
        );
        if (Array.isArray(times))
          requestTimes.current = times
            .filter(
              (time): time is number =>
                typeof time === "number" &&
                time <= Date.now() &&
                time > Date.now() - CHAT_RATE_WINDOW_MS,
            )
            .slice(-CHAT_RATE_LIMIT);
      } catch {
        // The chat still works if storage is unavailable or contains invalid data.
      }
      setHistoryLoaded(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!historyLoaded || busy) return;
    if (skipRestoredWrite.current) {
      skipRestoredWrite.current = false;
      return;
    }
    try {
      if (messages.length)
        localStorage.setItem(
          CHAT_STORAGE_KEY,
          JSON.stringify({
            savedAt: Date.now(),
            messages: messages.slice(-CHAT_MAX_MESSAGES),
          }),
        );
      else localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      /* Keep the current conversation in memory. */
    }
  }, [messages, busy, historyLoaded]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (!transcript) return;

    const frame = requestAnimationFrame(() => {
      transcript.scrollTo({
        top: transcript.scrollHeight,
        behavior: "instant",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [messages, busy]);

  async function sendQuestion(value: string) {
    const clean = value.trim();
    if (!clean || busy || sending.current || !historyLoaded) return;
    const now = Date.now();
    requestTimes.current = requestTimes.current.filter(
      (time) => time > now - CHAT_RATE_WINDOW_MS && time <= now,
    );
    if (requestTimes.current.length >= CHAT_RATE_LIMIT) {
      setLimitMessage(
        "That’s a lot of questions! Please give me a few minutes before trying again.",
      );
      return;
    }
    sending.current = true;
    requestTimes.current.push(now);
    try {
      localStorage.setItem(CHAT_RATE_KEY, JSON.stringify(requestTimes.current));
    } catch {
      /* Use the in-memory limit instead. */
    }
    setLimitMessage("");
    const nextThinking =
      (lastThinkingRef.current +
        1 +
        Math.floor(Math.random() * (thinkingMessages.length - 1))) %
      thinkingMessages.length;
    lastThinkingRef.current = nextThinking;
    setThinking(thinkingMessages[nextThinking]);
    setQuestion("");
    setBusy(true);
    if (loggingAvailable && !conversationId.current)
      conversationId.current = crypto.randomUUID();
    setMessages(
      (current) =>
        [
          ...current,
          { role: "you", text: clean },
          { role: "hong", text: "" },
        ].slice(-CHAT_MAX_MESSAGES) as Message[],
    );
    track("portfolio_chat_question", { topic: questionTopic(clean) });
    let answer = "";
    const updateAnswer = (text: string) =>
      setMessages((current) =>
        current.map((message, index) =>
          index === current.length - 1 ? { ...message, text } : message,
        ),
      );
    {
      try {
        const response = await fetch("/api/portfolio-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: clean,
            history: messages.slice(-6),
            conversationId: conversationId.current,
          }),
        });
        if (response.status === 429) {
          answer =
            "That’s a lot of questions! Please give me a few minutes before trying again.";
          updateAnswer(answer);
        }
        if (
          response.ok &&
          response.headers.get("content-type")?.includes("application/json")
        ) {
          const data = (await response.json()) as { answer?: string };
          answer = data.answer?.trim() ?? "";
          updateAnswer(answer);
        } else if (response.ok && response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          while (true) {
            const { value, done } = await reader.read();
            buffer += decoder.decode(value, { stream: !done });
            const lines = buffer.split("\n");
            buffer = done ? "" : (lines.pop() ?? "");
            for (const line of lines) {
              if (!line) continue;
              const event = JSON.parse(line) as {
                delta?: string;
                replace?: string;
                error?: string;
              };
              if (event.error) throw new Error(event.error);
              if (event.replace !== undefined) answer = event.replace;
              else if (event.delta) answer += event.delta;
              updateAnswer(answer);
            }
            if (done) break;
          }
        }
      } catch {
        if (answer)
          answer += "\n\nThe answer was interrupted. Please try again.";
      }
      if (!answer.trim())
        answer =
          "Oops, my brain took a little break. Give me a moment and try again?";
      updateAnswer(answer);
    }
    setBusy(false);
    sending.current = false;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(question);
  }

  return (
    <section
      ref={sectionRef}
      className="portfolio-chat-section"
      aria-labelledby="chat-heading"
    >
      <div className="chat-side-intro">
        <h2 id="chat-heading">
          Curious about
          <br />a{" "}
          <em>
            build?
            <BrushUnderline />
          </em>
        </h2>
        <p>
          Chat with my AI about my projects, how they work, or what I’m building
          next.
        </p>
        <div
          className="chat-side-avatar"
          data-state={
            !greeting
              ? "waiting"
              : busy
                ? messages.at(-1)?.text
                  ? "speaking"
                  : "thinking"
                : "idle"
          }
          aria-hidden="true"
        >
          <Avatar size={160} />
          <InkRays />
        </div>
      </div>
      <div className="portfolio-chat paper-note">
        <div className="chat-notebook-heading">
          <h3>
            Ask Hong Yu AI <Sparkles aria-hidden="true" />
            <BrushUnderline />
          </h3>
        </div>

        <div
          ref={transcriptRef}
          className="chat-transcript"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {greeting && (
            <div className="chat-message chat-message-hong chat-welcome">
              <span>Hong Yu</span>
              <p>{greeting}</p>
            </div>
          )}
          {messages.map(
            (message, index) =>
              message.text && (
                <div
                  className={`chat-message-group chat-message-group-${message.role}`}
                  key={`${index}-${message.role}`}
                >
                  <div className={`chat-message chat-message-${message.role}`}>
                    <span>
                      {message.role === "you" ? "YOU" : "Hong Yu"}
                    </span>
                    {message.role === "hong" ? (
                      <div className="chat-answer-markdown">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p>{message.text}</p>
                    )}
                  </div>
                  {message.role === "hong" &&
                    !(busy && index === messages.length - 1) &&
                    mentionedProjects(message.text).map((project) => (
                      <div className="chat-project-card" key={project.id}>
                        <Sparkles aria-hidden="true" />
                        <div>
                          <strong>{project.name}</strong>
                          <p>{projectCardDescription(project)}</p>
                        </div>
                        <ProjectBookButton
                          project={project}
                          className="chat-project-open"
                        />
                      </div>
                    ))}
                </div>
              ),
          )}
          {busy && !messages.at(-1)?.text && (
            <p className="chat-typing" role="status">
              {thinking}
            </p>
          )}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="portfolio-question">
            Ask Hong Yu a question
          </label>
          <Pencil aria-hidden="true" />
          <Input
            ref={inputRef}
            id="portfolio-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={
              messages.length
                ? "Ask another question…"
                : "Ask me anything about my work…"
            }
            maxLength={240}
            autoComplete="off"
          />
          <Button
            type="submit"
            disabled={!question.trim() || busy || !historyLoaded}
          >
            Send <span aria-hidden="true">↗</span>
          </Button>
        </form>
        {limitMessage && (
          <p className="chat-memory-notice" role="status">
            {limitMessage}
          </p>
        )}
        {messages.length > 0 && (
          <p className="chat-memory-notice">
            <Button
              variant="link"
              type="button"
              className="chat-clear-history"
              disabled={busy}
              onClick={() => {
                setMessages([]);
                conversationId.current = null;
              }}
            >
              Clear this browser’s chat
            </Button>
          </p>
        )}
        {messages.length === 0 && (
          <div className="chat-suggestions">
            <p>Or try one of these:</p>
            <div className="chat-prompts" aria-label="Suggested questions">
              {prompts.map((prompt, index) => {
                const Icon = promptIcons[index];
                return (
                  <Button
                    variant="outline"
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    disabled={busy}
                  >
                    <Icon aria-hidden="true" />
                    {prompt}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
