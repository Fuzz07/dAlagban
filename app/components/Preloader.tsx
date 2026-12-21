"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../data/portfolio";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDone(true);
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden={done}
      className={`preloader${done ? " is-done" : ""}`}
    >
      <div className="preloader-mark">{SITE_CONFIG.monogram}</div>
    </div>
  );
}
