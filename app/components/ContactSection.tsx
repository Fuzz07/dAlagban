"use client";

import { useState, type FormEvent } from "react";
import {
  INFERENCE_LOGS,
  SITE_CONFIG,
  SUBJECT_OPTIONS,
} from "../data/portfolio";
import ContactMessenger, { type ChatTelemetryEvent } from "./ContactMessenger";

type ContactMode = "messenger" | "email";

export default function ContactSection() {
  const [mode, setMode] = useState<ContactMode>("messenger");
  const [logs, setLogs] = useState<ChatTelemetryEvent[]>(() =>
    INFERENCE_LOGS.map((item) => ({ ...item })),
  );
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [formMessage, setFormMessage] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
    recipient: string;
    provider?: string;
  } | null>(null);

  const handleTelemetry = (event: ChatTelemetryEvent) => {
    setLogs((prev) => [...prev.slice(-9), event]);
  };

  const handleHandoffToEmail = (transcript: string, guestName: string) => {
    if (guestName) setFormName(guestName);
    setFormSubject("Direct Messenger Transcript");
    setFormMessage(transcript);
    setSendError(null);
    setMode("email");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingEmail) return;

    const name = formName.trim();
    const email = formEmail.trim();
    const subject = formSubject || SUBJECT_OPTIONS[0];
    const message = formMessage.trim();

    setSendingEmail(true);
    setSendError(null);

    handleTelemetry({
      tag: "MAIL",
      tone: "indigo",
      text: `dispatching to ${SITE_CONFIG.email}...`,
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        recipient?: string;
        provider?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        const errMsg =
          data.error ||
          "Direct send failed. You can open your mail app below as a fallback.";
        setSendError(errMsg);
        handleTelemetry({
          tag: "WARN",
          tone: "amber",
          text: errMsg.slice(0, 48),
        });
        return;
      }

      handleTelemetry({
        tag: "DONE",
        tone: "orange",
        text: `delivered via ${data.provider || "mail"} -> ${data.recipient || SITE_CONFIG.email}`,
      });

      setSubmitted({
        name,
        email,
        subject,
        message,
        recipient: data.recipient || SITE_CONFIG.email,
        provider: data.provider,
      });
      setFormName("");
      setFormEmail("");
      setFormSubject(SUBJECT_OPTIONS[0]);
      setFormMessage("");
    } catch {
      const errMsg =
        "Network error while sending. You can retry or open your mail app below.";
      setSendError(errMsg);
      handleTelemetry({
        tag: "WARN",
        tone: "amber",
        text: "mail network request failed",
      });
    } finally {
      setSendingEmail(false);
    }
  };

  const draftMailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `${formSubject || SUBJECT_OPTIONS[0]}: note from ${formName || "Guest"}`,
  )}&body=${encodeURIComponent(
    `${formMessage}\n\nReply to: ${formEmail}`,
  )}`;

  return (
    <section
      aria-labelledby="contact-heading"
      className="ct-section"
      data-scroll-section=""
      id="contact"
    >
      <div aria-hidden="true" className="sec-dots" />
      <div
        aria-hidden="true"
        className="ambient-glow"
        data-scroll-glow="a"
        style={{
          top: "-6rem",
          right: "-8rem",
          width: "34rem",
          height: "34rem",
          background: "radial-gradient(closest-side, var(--accent-purple-glow), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="ambient-glow"
        data-scroll-glow="b"
        style={{
          bottom: "-8rem",
          left: "-8rem",
          width: "30rem",
          height: "30rem",
          background: "radial-gradient(closest-side, var(--accent-orange-glow), transparent)",
        }}
      />

      <div className="container-6xl">
        <header className="sec-header">
          <h2
            className="sec-title"
            data-scroll-item="headline"
            id="contact-heading"
            style={{ color: "#ffffff" }}
          >
            Let&apos;s build{" "}
            <span className="accent-italic">something useful.</span>
          </h2>
          <p
            className="sec-sub"
            data-scroll-item="rise"
            data-scroll-stagger="1"
            style={{ color: "rgba(255,255,255,0.56)" }}
          >
            Have a website, Laravel application, or e-commerce idea in mind?
            Send a message. I read every one myself.
          </p>
        </header>

        <div className="ct-grid">
          <div>
            <div className="ct-console" data-depth="" data-scroll-item="panel-left">
              <div className="ct-console-head">
                <div aria-hidden="true" className="ct-lights">
                  <span style={{ background: "#ff5f57" }} />
                  <span style={{ background: "#febc2e" }} />
                  <span style={{ background: "#28c840" }} />
                </div>
                <span>application.log</span>
                <span className="ct-live">
                  <span aria-hidden="true" className="ct-live-dot" />
                  LIVE
                </span>
              </div>

              <div aria-label="Application activity log" className="ct-console-body">
                {logs.map((line, idx) => (
                  <div
                    className="ct-log-line"
                    data-scroll-item="row"
                    data-scroll-stagger={(idx * 0.45).toFixed(2)}
                    key={`${line.tag}-${idx}`}
                  >
                    <span className={`ct-tag ct-tag--${line.tone}`}>
                      [{line.tag}]
                    </span>
                    <span>{line.text}</span>
                  </div>
                ))}
                <span aria-hidden="true" className="ct-caret" />
              </div>

              <div className="ct-console-foot">
                <div className="ct-progress-meta">
                  <span>APP SERVICES READY</span>
                  <span className="ct-progress-pct">84%</span>
                </div>
                <div className="ct-progress-track">
                  <div className="ct-progress-fill" />
                </div>
                <div className="ct-progress-sub">SERVICES READY</div>
              </div>
            </div>

            <div className="ct-meta-block" data-scroll-item="rise">
              <h3 className="ct-meta-heading">Reviewing your project brief...</h3>
              <p className="ct-meta-copy">
                Tell me what you are building and the outcome you need. A little
                context helps me understand your project.
              </p>

              <div
                className="ct-meta-row"
                data-scroll-item="row"
                data-scroll-stagger="0"
              >
                <span>RESPONSE TIME</span>
                <span>{SITE_CONFIG.responseTime}</span>
              </div>
              <div
                className="ct-meta-row"
                data-scroll-item="row"
                data-scroll-stagger="1"
              >
                <span>AVAILABILITY</span>
                <span className="ct-avail-pill">
                  <span aria-hidden="true" className="ct-avail-dot" />
                  {SITE_CONFIG.availability}
                </span>
              </div>
            </div>
          </div>

          <div className="ct-card" data-depth="" data-scroll-item="panel-right">
            <div aria-hidden="true" className="ct-card__scan" />

            <div className="ct-card-head">
              <div
                aria-label="Choose contact channel"
                className="ct-mode-tabs"
                role="tablist"
              >
                <button
                  aria-selected={mode === "messenger"}
                  className={`ct-mode-tab${mode === "messenger" ? " is-active" : ""}`}
                  onClick={() => setMode("messenger")}
                  role="tab"
                  type="button"
                >
                  <span aria-hidden="true" className="ct-mode-dot" />
                  <span>Direct Messenger</span>
                </button>
                <button
                  aria-selected={mode === "email"}
                  className={`ct-mode-tab${mode === "email" ? " is-active" : ""}`}
                  onClick={() => setMode("email")}
                  role="tab"
                  type="button"
                >
                  <span>Email Form</span>
                </button>
              </div>
              <span className="ct-mode-hint">
                {mode === "messenger" ? "INSTANT REPLY" : "DIRECT INBOX"}
              </span>
            </div>

            {mode === "messenger" ? (
              <ContactMessenger
                onHandoffToEmail={handleHandoffToEmail}
                onTelemetry={handleTelemetry}
              />
            ) : (
              <form className="ct-form" onSubmit={handleSubmit}>
                <div className="ct-row-2">
                  <div className="ct-field">
                    <input
                      autoComplete="name"
                      className="ct-input"
                      id="ct-name"
                      name="name"
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder=" "
                      required
                      value={formName}
                    />
                    <label className="ct-float-label" htmlFor="ct-name">
                      Full name
                    </label>
                  </div>
                  <div className="ct-field">
                    <input
                      autoComplete="email"
                      className="ct-input"
                      id="ct-email"
                      name="email"
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder=" "
                      required
                      type="email"
                      value={formEmail}
                    />
                    <label className="ct-float-label" htmlFor="ct-email">
                      Email address
                    </label>
                  </div>
                </div>

                <div className="ct-field">
                  <span className="ct-select-label">SUBJECT</span>
                  <select
                    aria-label="Subject"
                    className="ct-select"
                    name="subject"
                    onChange={(e) => setFormSubject(e.target.value)}
                    value={formSubject}
                  >
                    <option disabled value="">
                      Select a subject
                    </option>
                    <option value="Direct Messenger Transcript">
                      Direct Messenger Transcript
                    </option>
                    {SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true" className="ct-select-chevron">
                    ▼
                  </span>
                </div>

                <div className="ct-field">
                  <textarea
                    className="ct-textarea"
                    id="ct-message"
                    name="message"
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder=" "
                    required
                    rows={5}
                    value={formMessage}
                  />
                  <label className="ct-float-label" htmlFor="ct-message">
                    Your message
                  </label>
                </div>

                {sendError && (
                  <div className="ct-form-error" role="alert">
                    <p>{sendError}</p>
                    <a
                      className="ct-form-fallback-link"
                      href={draftMailtoUrl}
                    >
                      Open in Mail app instead ↗
                    </a>
                  </div>
                )}

                <button
                  className="ct-submit"
                  disabled={sendingEmail}
                  type="submit"
                >
                  <span>
                    {sendingEmail
                      ? `Sending to ${SITE_CONFIG.email}...`
                      : "Send message"}
                  </span>
                  <span aria-hidden="true" className="ct-submit-icon">
                    <svg
                      fill="none"
                      height="16"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="16"
                    >
                      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                    </svg>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {submitted && (
        <div
          aria-modal="true"
          className="ct-success-overlay"
          onClick={() => setSubmitted(null)}
          role="dialog"
        >
          <div
            className="ct-success-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                margin: "0 auto 1rem",
                borderRadius: "9999px",
                background: "rgba(52, 211, 153, 0.14)",
                color: "#34d399",
                display: "grid",
                placeItems: "center",
                fontSize: "1.4rem",
              }}
            >
              ✓
            </div>
            <h3
              style={{
                margin: "0 0 0.5rem",
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "1.35rem",
              }}
            >
              Email sent, {submitted.name}
            </h3>
            <p
              style={{
                margin: "0 0 1.4rem",
                fontSize: "0.9rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.64)",
              }}
            >
              Your message about{" "}
              <strong style={{ color: "#fff" }}>{submitted.subject}</strong> was
              delivered directly to{" "}
              <strong style={{ color: "#fff" }}>{submitted.recipient}</strong>.
              Dave can reply to {submitted.email}.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.65rem",
                justifyContent: "center",
              }}
            >
              <button
                className="pill-btn pill-btn--white"
                onClick={() => setSubmitted(null)}
                type="button"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
