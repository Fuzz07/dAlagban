"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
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
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.3;
        pointer.y += (pointer.ty - pointer.y) * 0.3;

        const lastPoint = trail[trail.length - 1];
        if (
          !lastPoint ||
          Math.hypot(pointer.x - lastPoint.x, pointer.y - lastPoint.y) > 2
        ) {
          trail.push({ x: pointer.x, y: pointer.y, life: 1 });
        }
      }

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const pt = trail[i];
        pt.life *= 0.965;
        if (pt.life < 0.035) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 1) {
        const start = trail[0];
        const end = trail[trail.length - 1];
        const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
        gradient.addColorStop(0, "rgba(111, 65, 181, 0.64)");
        gradient.addColorStop(0.38, "rgba(111, 65, 181, 0.43)");
        gradient.addColorStop(0.78, "rgba(39, 160, 235, 0.7)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0.88)");

        const drawTrail = (lineWidth: number, color: CanvasGradient | string) => {
          ctx.beginPath();
          ctx.moveTo(trail[0].x, trail[0].y);
          for (let i = 1; i < trail.length - 1; i += 1) {
            const current = trail[i];
            const next = trail[i + 1];
            ctx.quadraticCurveTo(
              current.x,
              current.y,
              (current.x + next.x) / 2,
              (current.y + next.y) / 2,
            );
          }
          ctx.lineTo(end.x, end.y);
          ctx.strokeStyle = color;
          ctx.lineWidth = lineWidth;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
        };

        const tailFade = trail[0].life;
        ctx.globalAlpha = tailFade;
        drawTrail(20, "rgba(112, 65, 181, 0.12)");
        drawTrail(8, gradient);
        drawTrail(2, "rgba(255, 255, 255, 0.72)");
        ctx.globalAlpha = 1;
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
