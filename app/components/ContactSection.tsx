"use client";

import { useState, type FormEvent } from "react";
import {
  INFERENCE_LOGS,
  SITE_CONFIG,
  SUBJECT_OPTIONS,
} from "../data/portfolio";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || SUBJECT_OPTIONS[0]);
    const message = String(formData.get("message") || "").trim();

    setSubmitted({ name, email, subject, message });
    e.currentTarget.reset();
  };

  const mailtoUrl = submitted
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `${submitted.subject}: note from ${submitted.name}`,
      )}&body=${encodeURIComponent(
        `${submitted.message}\n\nReply to: ${submitted.email}`,
      )}`
    : "#";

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
            <span className="accent-italic">something intelligent.</span>
          </h2>
          <p
            className="sec-sub"
            data-scroll-item="rise"
            data-scroll-stagger="1"
            style={{ color: "rgba(255,255,255,0.56)" }}
          >
            Have a model to train, an agent to ship, or an idea to
            pressure-test? Send a message — I read every one myself.
          </p>
        </header>

        <div className="ct-grid">
          <div>
            <div className="ct-console" data-scroll-item="panel-left">
              <div className="ct-console-head">
                <div aria-hidden="true" className="ct-lights">
                  <span style={{ background: "#ff5f57" }} />
                  <span style={{ background: "#febc2e" }} />
                  <span style={{ background: "#28c840" }} />
                </div>
                <span>inference.log</span>
                <span className="ct-live">
                  <span aria-hidden="true" className="ct-live-dot" />
                  LIVE
                </span>
              </div>

              <div aria-label="Inference pipeline telemetry" className="ct-console-body">
                {INFERENCE_LOGS.map((line, idx) => (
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
                  <span>PIPELINE READY</span>
                  <span className="ct-progress-pct">84%</span>
                </div>
                <div className="ct-progress-track">
                  <div className="ct-progress-fill" />
                </div>
                <div className="ct-progress-sub">CONTEXT INDEXED</div>
              </div>
            </div>

            <div className="ct-meta-block" data-scroll-item="rise">
              <h3 className="ct-meta-heading">Analyzing your request...</h3>
              <p className="ct-meta-copy">
                While the pipeline warms up, tell me what you are building. The
                more context you give, the better the answer.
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

          <div className="ct-card" data-scroll-item="panel-right">
            <div aria-hidden="true" className="ct-card__scan" />
            <form className="ct-form" onSubmit={handleSubmit}>
              <div
                className="ct-row-2"
                data-scroll-item="rise"
                data-scroll-stagger="0"
              >
                <div className="ct-field">
                  <input
                    autoComplete="name"
                    className="ct-input"
                    id="ct-name"
                    name="name"
                    placeholder=" "
                    required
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
                    placeholder=" "
                    required
                    type="email"
                  />
                  <label className="ct-float-label" htmlFor="ct-email">
                    Email address
                  </label>
                </div>
              </div>

              <div
                className="ct-field"
                data-scroll-item="rise"
                data-scroll-stagger="1"
              >
                <span className="ct-select-label">SUBJECT</span>
                <select
                  aria-label="Subject"
                  className="ct-select"
                  defaultValue={SUBJECT_OPTIONS[0]}
                  name="subject"
                >
                  <option disabled value="">
                    Select a subject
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

              <div
                className="ct-field"
                data-scroll-item="rise"
                data-scroll-stagger="2"
              >
                <textarea
                  className="ct-textarea"
                  id="ct-message"
                  name="message"
                  placeholder=" "
                  required
                  rows={5}
                />
                <label className="ct-float-label" htmlFor="ct-message">
                  Your message
                </label>
              </div>

              <button
                className="ct-submit"
                data-scroll-item="rise"
                data-scroll-stagger="3"
                type="submit"
              >
                <span>Send message</span>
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
              Message queued, {submitted.name}
            </h3>
            <p
              style={{
                margin: "0 0 1.4rem",
                fontSize: "0.9rem",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.64)",
              }}
            >
              Thanks for reaching out about{" "}
              <strong style={{ color: "#fff" }}>{submitted.subject}</strong>. You
              can also launch your mail client directly below.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.65rem",
                justifyContent: "center",
              }}
            >
              <a className="pill-btn pill-btn--white" href={mailtoUrl}>
                Open in Mail app ↗
              </a>
              <button
                className="pill-btn pill-btn--ghost"
                onClick={() => setSubmitted(null)}
                type="button"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
