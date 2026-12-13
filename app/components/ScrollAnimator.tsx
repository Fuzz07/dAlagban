"use client";

import { useEffect } from "react";

interface SectionState {
  el: HTMLElement;
  sp: number;
  sc: number;
}

interface ItemState {
  el: HTMLElement;
  stagger: number;
  enter: number;
  travel: number;
  exit: number;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export default function ScrollAnimator() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sectionEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-section]"),
    );
    const itemEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-item]"),
    );

    const sections: SectionState[] = sectionEls.map((el) => ({
      el,
      sp: 0.5,
      sc: 0,
    }));

    const items: ItemState[] = itemEls.map((el) => ({
      el,
      stagger: clamp(Number(el.dataset.scrollStagger || 0), 0, 8),
      enter: 1,
      travel: 0,
      exit: 0,
    }));

    const applyRestingState = () => {
      for (const s of sections) {
        s.sp = 0.5;
        s.sc = 0;
        s.el.style.setProperty("--sp", "0.500");
        s.el.style.setProperty("--sc", "0.000");
      }
      for (const item of items) {
        item.enter = 1;
        item.travel = 0;
        item.exit = 0;
        item.el.style.setProperty("--enter", "1.000");
        item.el.style.setProperty("--travel", "0.000");
        item.el.style.setProperty("--exit", "0.000");
      }
    };

    if (reducedQuery.matches) {
      applyRestingState();
      root.dataset.scrollReady = "true";
      return;
    }

    let rafId = 0;
    let needsTick = false;

    const tick = (instant = false) => {
      rafId = 0;

      const vh = window.innerHeight || 900;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, docHeight - vh);
      const scrollY = window.scrollY;
      const remainingScroll = Math.max(0, maxScroll - scrollY);
      const bottomZone =
        maxScroll > 0 ? smoothstep(1 - remainingScroll / (vh * 0.44)) : 1;

      // Batch all layout reads before any style writes to prevent thrashing.
      const sectionRects = sections.map((s) => s.el.getBoundingClientRect());
      const itemRects = items.map((item) => item.el.getBoundingClientRect());

      const lerp = instant ? 1 : 0.16;
      let moving = false;

      for (let i = 0; i < sections.length; i += 1) {
        const s = sections[i];
        const rect = sectionRects[i];
        const total = Math.max(rect.height + vh, 1);
        const targetSp = clamp((vh - rect.top) / total, 0, 1);
        const targetSc = targetSp * 2 - 1;

        const nextSp = s.sp + (targetSp - s.sp) * lerp;
        const nextSc = s.sc + (targetSc - s.sc) * lerp;

        if (
          instant ||
          Math.abs(targetSp - nextSp) > 0.0006 ||
          Math.abs(targetSc - nextSc) > 0.0006
        ) {
          moving = !instant;
        }

        s.sp = Math.abs(targetSp - nextSp) < 0.0004 ? targetSp : nextSp;
        s.sc = Math.abs(targetSc - nextSc) < 0.0004 ? targetSc : nextSc;

        s.el.style.setProperty("--sp", s.sp.toFixed(4));
        s.el.style.setProperty("--sc", s.sc.toFixed(4));
      }

      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        const rect = itemRects[i];
        const staggerPx = item.stagger * Math.min(26, vh * 0.028);

        const startY = vh * 1.03 + staggerPx * 0.35;
        const baseEndY = vh * 0.62 - staggerPx * 0.35;
        const effectiveEndY = baseEndY + (vh * 0.96 - baseEndY) * bottomZone;

        const rawEnter = clamp(
          (startY - rect.top) / Math.max(startY - effectiveEndY, 40),
          0,
          1,
        );
        const targetEnter = smoothstep(rawEnter);

        const effectiveH = Math.min(rect.height, vh * 0.85);
        const elCenter = rect.top + effectiveH * 0.5;
        const targetTravel = clamp(
          (vh * 0.5 - elCenter) / (vh * 0.65),
          -1,
          1,
        );

        const rawExit = clamp(
          (vh * 0.18 - rect.bottom) / (vh * 0.32),
          0,
          1,
        );
        const targetExit = smoothstep(rawExit);

        const nextEnter = item.enter + (targetEnter - item.enter) * lerp;
        const nextTravel = item.travel + (targetTravel - item.travel) * lerp;
        const nextExit = item.exit + (targetExit - item.exit) * lerp;

        if (
          !instant &&
          (Math.abs(targetEnter - nextEnter) > 0.0006 ||
            Math.abs(targetTravel - nextTravel) > 0.0006 ||
            Math.abs(targetExit - nextExit) > 0.0006)
        ) {
          moving = true;
        }

        item.enter =
          Math.abs(targetEnter - nextEnter) < 0.0004 ? targetEnter : nextEnter;
        item.travel =
          Math.abs(targetTravel - nextTravel) < 0.0004
            ? targetTravel
            : nextTravel;
        item.exit =
          Math.abs(targetExit - nextExit) < 0.0004 ? targetExit : nextExit;

        item.el.style.setProperty("--enter", item.enter.toFixed(4));
        item.el.style.setProperty("--travel", item.travel.toFixed(4));
        item.el.style.setProperty("--exit", item.exit.toFixed(4));
      }

      if (moving || needsTick) {
        needsTick = false;
        rafId = window.requestAnimationFrame(() => tick(false));
      }
    };

    const scheduleTick = () => {
      needsTick = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => tick(false));
      }
    };

    // Snap initial state synchronously before enabling scroll-driven styles.
    tick(true);
    root.dataset.scrollReady = "true";

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => scheduleTick());
      resizeObserver.observe(document.body);
    }

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        applyRestingState();
      } else {
        scheduleTick();
      }
    };
    reducedQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
      resizeObserver?.disconnect();
      reducedQuery.removeEventListener("change", handleMotionChange);
      delete root.dataset.scrollReady;
    };
  }, []);

  return null;
}
