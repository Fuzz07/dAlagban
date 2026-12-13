"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  alpha: number;
}

export default function GlowCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -200, y: -200, tx: -200, ty: -200, active: false };
    const trail: TrailPoint[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
      trail.push({ x: e.clientX, y: e.clientY, alpha: 0.42 });
      if (trail.length > 16) trail.shift();
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.24;
        pointer.y += (pointer.ty - pointer.y) * 0.24;

        const mainGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          44,
        );
        mainGrad.addColorStop(0, "rgba(112, 65, 181, 0.22)");
        mainGrad.addColorStop(0.55, "rgba(199, 92, 16, 0.10)");
        mainGrad.addColorStop(1, "rgba(112, 65, 181, 0)");
        ctx.fillStyle = mainGrad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 44, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const pt = trail[i];
        pt.alpha *= 0.87;
        if (pt.alpha < 0.02) {
          trail.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 26);
        g.addColorStop(0, `rgba(112, 65, 181, ${pt.alpha * 0.28})`);
        g.addColorStop(1, "rgba(112, 65, 181, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return <canvas aria-hidden="true" className="glow-cursor" ref={canvasRef} />;
}
