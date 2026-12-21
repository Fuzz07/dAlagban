"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { SITE_CONFIG } from "../data/portfolio";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

export interface ChatTelemetryEvent {
  tag: string;
  tone: "indigo" | "slate" | "violet" | "purple" | "orange" | "amber";
  text: string;
}

interface ContactMessengerProps {
  onTelemetry?: (event: ChatTelemetryEvent) => void;
  onHandoffToEmail?: (transcript: string, guestName: string) => void;
}

const STORAGE_KEY = "portfolio-direct-chat-v1";

const DEFAULT_PROMPTS = [
  "What projects have you built?",
  "What's your Laravel and PHP stack?",
  "Are you open to opportunities?",
  "How can I reach Dave directly?",
];

function formatTime(date = new Date()): string {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderMessageContent(content: string) {
  return content.split(/(https?:\/\/[^\s]+)/gi).map((part, index) => {
    if (!/^https?:\/\//i.test(part)) return part;

    const url = part.replace(/[.,!?;:]+$/, "");
    const punctuation = part.slice(url.length);
    return (
      <Fragment key={`${index}-${url}`}>
        <a href={url} rel="noreferrer noopener" target="_blank">
          {url}
        </a>
        {punctuation}
      </Fragment>
    );
  });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-1",
    role: "assistant",
    content: `Hey! Welcome to ${SITE_CONFIG.fullName}'s direct messenger. Ask me about his Laravel and PHP projects, full-stack toolkit, or availability, or type a message to send straight to him.`,
    time: "Now",
  };
}

export default function ContactMessenger({
  onTelemetry,
  onHandoffToEmail,
}: ContactMessengerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [prompts, setPrompts] = useState<string[]>(DEFAULT_PROMPTS);
  const [suggestHandoff, setSuggestHandoff] = useState(false);
  const [engineLabel, setEngineLabel] = useState("AI Assistant");
  const [input, setInput] = useState("");
  const [guestName, setGuestName] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [sending, setSending] = useState(false);

  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          messages?: ChatMessage[];
          guestName?: string;
        };
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
        }
        if (typeof parsed.guestName === "string") {
          setGuestName(parsed.guestName);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, guestName }),
      );
    } catch {
      // Ignore quota/storage errors.
    }
  }, [messages, guestName]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    feed.scrollTo({
      top: feed.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sending]);

  const sendMessage = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "user",
      content: text,
      time: formatTime(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!rawText) setInput("");
    setSending(true);

    onTelemetry?.({
      tag: "CHAT",
      tone: "indigo",
      text: `${guestName || "guest"} -> "${text.slice(0, 34)}${text.length > 34 ? "..." : ""}"`,
    });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          guestName: guestName || undefined,
          history: nextHistory
            .filter((m) => m.id !== "welcome-1")
            .slice(-10)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        topic?: string;
        suggestions?: string[];
        suggestHandoff?: boolean;
        mode?: string;
        model?: string;
        latencyMs?: number;
        error?: string;
      };

      const replyText =
        res.ok && data.reply
          ? data.reply
          : data.error ||
            `I couldn't reach the chat service right now; you can still reach Dave at ${SITE_CONFIG.email}.`;

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "assistant",
          content: replyText,
          time: formatTime(),
        },
      ]);

      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setPrompts(data.suggestions);
      }
      setSuggestHandoff(Boolean(data.suggestHandoff));
      if (data.mode === "openai") {
        setEngineLabel(`OpenAI · ${data.model || "gpt-4o-mini"}`);
      } else {
        setEngineLabel("Portfolio Assistant");
      }

      onTelemetry?.({
        tag: data.mode === "openai" ? "OPENAI" : "LOCAL",
        tone: data.mode === "openai" ? "orange" : "purple",
        text: `${data.model ? `${data.model} · ` : ""}${data.topic || "general"} · ${data.latencyMs ?? 12}ms`,
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: `Connection interrupted. You can forward this note via the Email Form tab or email ${SITE_CONFIG.email} directly.`,
          time: formatTime(),
        },
      ]);
      onTelemetry?.({
        tag: "WARN",
        tone: "amber",
        text: "chat request failed · fallback active",
      });
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const handleClear = () => {
    const welcome = createWelcomeMessage();
    setMessages([welcome]);
    setPrompts(DEFAULT_PROMPTS);
    setSuggestHandoff(false);
    onTelemetry?.({
      tag: "INFO",
      tone: "slate",
      text: "messenger session reset",
    });
    inputRef.current?.focus();
  };

  const handleForwardChat = () => {
    const userTurns = messages.filter((m) => m.id !== "welcome-1");
    const transcript = userTurns
      .map((m) => `${m.role === "user" ? guestName || "Guest" : "Messenger"}: ${m.content}`)
      .join("\n\n");
    onHandoffToEmail?.(transcript, guestName);
  };

  const hasGuestMessages = messages.some((m) => m.role === "user");

  return (
    <div className="ct-messenger">
      <div className="ct-msg-head">
        <div className="ct-msg-peer">
          <div className="ct-msg-avatar">
            <span>{SITE_CONFIG.monogram}</span>
            <span aria-hidden="true" className="ct-msg-online-dot" />
          </div>
          <div>
            <div className="ct-msg-title-row">
              <h3 className="ct-msg-name">{SITE_CONFIG.fullName}</h3>
              <span className="ct-msg-badge">LIVE CHAT</span>
            </div>
            <p className="ct-msg-status">
              Active now · {engineLabel}
            </p>
          </div>
        </div>

        <div className="ct-msg-actions">
          {editingName ? (
            <form
              className="ct-msg-name-form"
              onSubmit={(e) => {
                e.preventDefault();
                setEditingName(false);
              }}
            >
              <input
                aria-label="Your display name"
                autoFocus
                className="ct-msg-name-input"
                maxLength={40}
                onBlur={() => setEditingName(false)}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your name..."
                value={guestName}
              />
            </form>
          ) : (
            <button
              className="ct-msg-chip-btn"
              onClick={() => setEditingName(true)}
              title="Set your display name"
              type="button"
            >
              {guestName ? `As: ${guestName}` : "Set name"}
            </button>
          )}

          {hasGuestMessages && (
            <button
              className="ct-msg-chip-btn ct-msg-chip-btn--accent"
              onClick={handleForwardChat}
              title="Forward this conversation to Dave's email form"
              type="button"
            >
              Send to Dave ↗
            </button>
          )}

          <button
            aria-label="Reset conversation"
            className="ct-msg-chip-btn"
            onClick={handleClear}
            type="button"
          >
            Clear
          </button>
        </div>
      </div>

      <div
        aria-live="polite"
        aria-label="Direct chat conversation"
        className="ct-chat-feed"
        ref={feedRef}
      >
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              className={`ct-bubble-row${isUser ? " is-user" : " is-bot"}`}
              key={msg.id}
            >
              {!isUser && (
                <span aria-hidden="true" className="ct-bubble-mini-avatar">
                  {SITE_CONFIG.monogram}
                </span>
              )}
              <div className={`ct-bubble${isUser ? " is-user" : " is-bot"}`}>
                <p className="ct-bubble-text">
                  {renderMessageContent(msg.content)}
                </p>
                <div className="ct-bubble-meta">
                  <span>{msg.time}</span>
                  {isUser && <span>· Delivered</span>}
                </div>
              </div>
            </div>
          );
        })}

        {sending && (
          <div className="ct-bubble-row is-bot">
            <span aria-hidden="true" className="ct-bubble-mini-avatar">
              {SITE_CONFIG.monogram}
            </span>
            <div className="ct-bubble is-bot ct-bubble--typing">
              <span className="ct-typing-dots" aria-label="Typing reply">
                <span />
                <span />
                <span />
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="ct-msg-prompts" aria-label="Suggested chat prompts">
        {prompts.map((prompt) => (
          <button
            className="ct-msg-prompt"
            disabled={sending}
            key={prompt}
            onClick={() => void sendMessage(prompt)}
            type="button"
          >
            {prompt}
          </button>
        ))}
        {suggestHandoff && hasGuestMessages && (
          <button
            className="ct-msg-prompt ct-msg-prompt--handoff"
            onClick={handleForwardChat}
            type="button"
          >
            Forward chat to Dave ↗
          </button>
        )}
      </div>

      <form className="ct-msg-composer" onSubmit={handleSubmit}>
        <textarea
          aria-label="Type a message"
          className="ct-msg-input"
          disabled={sending}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Dave directly..."
          ref={inputRef}
          rows={1}
          value={input}
        />
        <button
          aria-label="Send chat message"
          className="ct-msg-send"
          disabled={sending || !input.trim()}
          type="submit"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="16"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.1"
            viewBox="0 0 24 24"
            width="16"
          >
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
          </svg>
        </button>
      </form>
    </div>
  );
}
