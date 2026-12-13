"use client";

import { useEffect, useRef, useState } from "react";
import { SKILLS } from "../data/portfolio";

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="skills-heading"
      className="skills-section"
      id="skill"
      ref={sectionRef}
    >
      <div aria-hidden="true" className="sec-dots sec-dots--light" />

      <div className="container-6xl">
        <header className="sec-header">
          <h2 className="sec-title" id="skills-heading">
            Skills &amp; <span className="accent-italic">Tools</span>
          </h2>
          <p className="sec-sub">
            The stack I use to take an idea from prototype to a deployed,
            evaluated AI system.
          </p>
        </header>

        <div className="skills-grid">
          {SKILLS.map((skill) => {
            const targetOffset = CIRCUMFERENCE * (1 - skill.percent / 100);
            return (
              <article className="skill-card" key={skill.id}>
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
                      strokeDashoffset={revealed ? targetOffset : CIRCUMFERENCE}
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
