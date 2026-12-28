import type { CSSProperties } from "react";
import { SKILLS } from "../data/portfolio";

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="skills-section"
      data-scroll-section=""
      id="skill"
    >
      <div aria-hidden="true" className="sec-dots sec-dots--light" />

      <div className="container-6xl">
        <header className="sec-header">
          <h2
            className="sec-title"
            data-scroll-item="headline"
            id="skills-heading"
          >
            Skills &amp; <span className="accent-italic">Tools</span>
          </h2>
          <p
            className="sec-sub"
            data-scroll-item="rise"
            data-scroll-stagger="1"
          >
            The tools I use to build web, mobile, and embedded projects, from
            responsive interfaces and APIs to microcontroller prototypes.
          </p>
        </header>

        <div className="skills-grid">
          {SKILLS.map((skill, idx) => {
            const targetOffset = CIRCUMFERENCE * (1 - skill.percent / 100);
            const ringStyle = {
              "--circ": `${CIRCUMFERENCE}`,
              "--target-offset": `${targetOffset}`,
            } as CSSProperties;

            return (
              <article
                className="skill-card"
                data-depth=""
                data-scroll-item="card"
                data-scroll-stagger={idx % 4}
                key={skill.id}
              >
                <div className="skill-ring-wrap">
                  <svg
                    aria-hidden="true"
                    className="skill-ring-svg"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      className="skill-ring-track"
                      cx="50"
                      cy="50"
                      r={RADIUS}
                    />
                    <circle
                      className="skill-ring-progress"
                      cx="50"
                      cy="50"
                      r={RADIUS}
                      stroke={skill.color}
                      strokeDasharray={CIRCUMFERENCE}
                      style={ringStyle}
                    />
                  </svg>
                  <img
                    alt={`${skill.name} icon`}
                    className="skill-icon-img"
                    height={42}
                    loading="lazy"
                    src={skill.icon}
                    width={42}
                  />
                </div>

                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-sub">{skill.subtitle}</p>
                <span
                  className="skill-badge"
                  style={{
                    backgroundColor: `${skill.color}18`,
                    color: skill.color,
                  }}
                >
                  {skill.percent}%
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
