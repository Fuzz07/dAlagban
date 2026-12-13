import { ABOUT_CONTENT, SITE_CONFIG } from "../data/portfolio";

export default function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="about-section" id="about">
      <div aria-hidden="true" className="sec-dots" />
      <div
        aria-hidden="true"
        className="ambient-glow"
        style={{
          top: "-8rem",
          right: "-8rem",
          width: "36rem",
          height: "36rem",
          background: "radial-gradient(closest-side, var(--accent-purple-glow), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="ambient-glow"
        style={{
          bottom: "-10rem",
          left: "-10rem",
          width: "32rem",
          height: "32rem",
          background: "radial-gradient(closest-side, var(--accent-orange-glow), transparent)",
        }}
      />

      <div className="container-6xl">
        <h2 className="about-title" id="about-heading">
          {ABOUT_CONTENT.headlineLead}{" "}
          <span className="accent-italic">{ABOUT_CONTENT.headlineAccent}</span>
        </h2>

        <div className="about-grid">
          <div>
            <div className="about-paragraphs">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-stats">
              {ABOUT_CONTENT.stats.map((item) => (
                <div key={item.label}>
                  <span className="about-stat-val">{item.value}</span>
                  <span className="about-stat-label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <a className="pill-btn pill-btn--white" href="#work">
                <span>View projects</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                className="pill-btn pill-btn--white"
                download="Dave-Alagban-CV.pdf"
                href={SITE_CONFIG.cvHref}
              >
                <span>Download CV</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a className="pill-btn pill-btn--ghost" href="#contact">
                Contact me
              </a>
            </div>
          </div>

          <aside aria-label="Profile overview" className="profile-card">
            <div className="profile-card-head">
              <span>PROFILE</span>
              <span className="profile-available">
                <span aria-hidden="true" className="profile-available-dot" />
                AVAILABLE
              </span>
            </div>
            <dl className="profile-dl">
              {ABOUT_CONTENT.profile.map((row) => (
                <div className="profile-row" key={row.key}>
                  <dt>{row.key}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
