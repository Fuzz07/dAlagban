"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { NAV_ITEMS, SITE_CONFIG } from "../data/portfolio";
import ThemeControl from "./ThemeControl";

interface PillRect {
  left: number;
  width: number;
}

export default function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pill, setPill] = useState<PillRect>({ left: 5, width: 72 });
  const [burstKey, setBurstKey] = useState(0);
  const [liquidPulse, setLiquidPulse] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updatePillTo = useCallback((id: string) => {
    const nav = navRef.current;
    const el = linkRefs.current[id];
    if (!nav || !el) return;
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setPill({
      left: elRect.left - navRect.left,
      width: elRect.width,
    });
  }, []);

  useEffect(() => {
    updatePillTo(activeId);
    const onResize = () => updatePillTo(activeId);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, updatePillTo]);

  useEffect(() => {
    if (burstKey === 0) return;
    setLiquidPulse(true);
    const timeout = window.setTimeout(() => setLiquidPulse(false), 760);
    return () => window.clearTimeout(timeout);
  }, [burstKey]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.36;
      let current = NAV_ITEMS[0].id as string;
      for (const sec of sections) {
        if (sec.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId((prev) => {
        if (prev !== current) {
          setBurstKey((k) => k + 1);
        }
        return current;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactPointerMove = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <header className="site-header">
        <a
          aria-label={`${SITE_CONFIG.fullName}: back to top`}
          className="brand-circle"
          href="#hero"
        >
          {SITE_CONFIG.monogram}
        </a>

        <nav
          aria-label="Main navigation"
          className={`gn-nav${liquidPulse ? " is-liquid-pulsing" : ""}`}
          ref={navRef}
        >
          <svg aria-hidden="true" className="gn-svg-defs">
            <defs>
              <filter id="gn-goo">
                <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="5" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  result="goo"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>

          <div aria-hidden="true" className="gn-goo-layer">
            <span
              className="gn-blob"
              style={{
                transform: `translate3d(${pill.left}px, 0, 0)`,
                width: `${pill.width}px`,
              }}
            />
            <span
              className="gn-pill"
              style={{
                transform: `translate3d(${pill.left}px, 0, 0)`,
                width: `${pill.width}px`,
              }}
            />
            {burstKey > 0 && (
              <span
                className="gn-particle is-bursting"
                key={`p1-${burstKey}`}
                style={{
                  left: `${pill.left + pill.width * 0.5}px`,
                  ["--dx" as string]: "-14px",
                  ["--dy" as string]: "-12px",
                }}
              />
            )}
            {burstKey > 0 && (
              <span
                className="gn-particle is-bursting"
                key={`p2-${burstKey}`}
                style={{
                  left: `${pill.left + pill.width * 0.5}px`,
                  ["--dx" as string]: "16px",
                  ["--dy" as string]: "11px",
                }}
              />
            )}
          </div>

          <div className="gn-links">
            {NAV_ITEMS.map((item) => (
              <a
                className={`gn-link${activeId === item.id ? " is-active" : ""}`}
                href={item.href}
                key={item.id}
                onClick={() => {
                  setActiveId(item.id);
                  setBurstKey((k) => k + 1);
                }}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="header-right">
          <ThemeControl />

          <a
            className="sb"
            href="#contact"
            onPointerMove={handleContactPointerMove}
          >
            <span aria-hidden="true" className="sb-rim" />
            <span aria-hidden="true" className="sb-sweep" />
            <span>Contact me</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            type="button"
          >
            {menuOpen ? (
              <svg fill="none" height="18" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" width="18">
                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg fill="none" height="18" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" width="18">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="header-menu">
          {NAV_ITEMS.map((item) => (
            <a
              className={`header-menu-link${activeId === item.id ? " is-active" : ""}`}
              href={item.href}
              key={item.id}
              onClick={() => {
                setActiveId(item.id);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
