"use client";

import { useEffect } from "react";

export default function PointerDepth() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>("[data-depth]"),
    );

    const reset = (surface: HTMLElement) => {
      surface.style.removeProperty("--depth-rx");
      surface.style.removeProperty("--depth-ry");
    };

    const listeners = surfaces.map((surface) => {
      const onMove = (event: PointerEvent) => {
        const rect = surface.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

        surface.style.setProperty("--depth-rx", `${(0.5 - y) * 8}deg`);
        surface.style.setProperty("--depth-ry", `${(x - 0.5) * 10}deg`);
      };

      const onLeave = () => reset(surface);

      surface.addEventListener("pointermove", onMove);
      surface.addEventListener("pointerleave", onLeave);
      surface.addEventListener("pointercancel", onLeave);
      return () => {
        surface.removeEventListener("pointermove", onMove);
        surface.removeEventListener("pointerleave", onLeave);
        surface.removeEventListener("pointercancel", onLeave);
      };
    });

    return () => {
      listeners.forEach((removeListeners) => removeListeners());
    };
  }, []);

  return null;
}
