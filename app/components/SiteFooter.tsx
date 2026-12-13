import { NAV_ITEMS, SITE_CONFIG } from "../data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-scroll-section="">
      <div aria-hidden="true" className="sec-dots" />
      <div
        aria-hidden="true"
        className="ambient-glow"
        data-scroll-glow="a"
        style={{
          top: "-12rem",
          left: "50%",
          transform: "translateX(-50%)",
          width: "46rem",
          height: "24rem",
          background: "radial-gradient(closest-side, var(--accent-purple-glow), transparent)",
        }}
      />

      <div className="container-6xl" style={{ position: "relative", zIndex: 2 }}>
        <div>
          <h2 className="footer-cta-title" data-scroll-item="headline">
            Have an AI problem?
            <br />
            <span className="accent-italic">Let&apos;s solve it.</span>
          </h2>
          <p
            className="footer-cta-sub"
            data-scroll-item="rise"
            data-scroll-stagger="1"
          >
            Open to AI/ML roles, research collaborations, and ambitious builds —
            from RAG systems to production LLM apps.
          </p>
          <div
            className="footer-cta-actions"
            data-scroll-item="rise"
            data-scroll-stagger="2"
          >
            <a className="footer-cta-pill" href="#contact">
              <span>Start a conversation</span>
              <span aria-hidden="true" className="footer-cta-circle">
                ↗
              </span>
            </a>
            <a
              className="pill-btn pill-btn--ghost"
              href={SITE_CONFIG.githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>View GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="footer-links-grid">
          <div
            className="footer-col"
            data-scroll-item="rise"
            data-scroll-stagger="0"
          >
            <h3>MENU</h3>
            <div className="footer-col-list">
              {NAV_ITEMS.map((item) => (
                <a href={item.href} key={item.id}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div
            className="footer-col"
            data-scroll-item="rise"
            data-scroll-stagger="1"
          >
            <h3>SOCIAL</h3>
            <div className="footer-col-list">
              <a
                href={SITE_CONFIG.githubUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.kaggleUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Kaggle
              </a>
            </div>
          </div>

          <div
            className="footer-col"
            data-scroll-item="rise"
            data-scroll-stagger="2"
          >
            <h3>CONTACT</h3>
            <div className="footer-col-list">
              <a href="#contact">Send a message</a>
              <span style={{ color: "rgba(255,255,255,0.65)" }}>
                {SITE_CONFIG.location}
              </span>
              <span className="ct-avail-pill">
                <span aria-hidden="true" className="ct-avail-dot" />
                {SITE_CONFIG.availability}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-copy-bar" data-scroll-item="rise">
          <span>
            © {SITE_CONFIG.year} {SITE_CONFIG.fullName.toUpperCase()} — All
            rights reserved
          </span>
          <div className="footer-copy-right">
            <span>
              Designed &amp; built by {SITE_CONFIG.fullName}{" "}
              <span aria-hidden="true" style={{ color: "#e11d48" }}>
                ♥
              </span>
            </span>
            <a href="#hero">Back to top ↑</a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-wordmark-wrap"
        data-scroll-item="wordmark"
      >
        <p className="footer-wordmark">{SITE_CONFIG.fullName.toUpperCase()}</p>
      </div>
    </footer>
  );
}
