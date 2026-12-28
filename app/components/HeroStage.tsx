"use client";

import { useEffect, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { HERO_COPY, SITE_CONFIG } from "../data/portfolio";

interface Ripple {
  x: number;
  y: number;
  start: number;
}

const STUDIO_CUTOUT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1178">
  <defs>
    <linearGradient id="suit" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#1d3557"/>
      <stop offset="48%" stop-color="#14233c"/>
      <stop offset="100%" stop-color="#0b1322"/>
    </linearGradient>
    <linearGradient id="suitLapel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#244068"/>
      <stop offset="100%" stop-color="#111d32"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8f8f6"/>
      <stop offset="100%" stop-color="#e5e7eb"/>
    </linearGradient>
    <linearGradient id="tie" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#4e4039"/>
      <stop offset="100%" stop-color="#29211d"/>
    </linearGradient>
    <linearGradient id="skin" x1="0.2" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stop-color="#e0a987"/>
      <stop offset="55%" stop-color="#c98b68"/>
      <stop offset="100%" stop-color="#a86b4d"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1c1917"/>
      <stop offset="100%" stop-color="#0d0c0b"/>
    </linearGradient>
  </defs>

  <!-- Shoulders & Suit Jacket (transparent backdrop cutout) -->
  <path d="M135 1178 C150 935 210 780 355 715 L445 685 L579 685 L669 715 C814 780 874 935 889 1178 Z" fill="url(#suit)"/>

  <!-- Subtle shoulder highlight -->
  <path d="M210 865 C255 785 320 742 390 715" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="5" stroke-linecap="round"/>
  <path d="M814 865 C769 785 704 742 634 715" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="5" stroke-linecap="round"/>

  <!-- White Dress Shirt V -->
  <path d="M402 702 L512 965 L622 702 L582 678 L442 678 Z" fill="url(#shirt)"/>

  <!-- Neck & Collar Shadow -->
  <path d="M438 565 L438 712 C465 744 559 744 586 712 L586 565 Z" fill="#b47556"/>
  <path d="M438 565 C468 625 556 625 586 565 L586 620 C548 654 476 654 438 620 Z" fill="rgba(45,18,10,0.28)"/>

  <!-- Shirt Collar -->
  <path d="M432 664 L486 756 L402 742 Z" fill="#ffffff"/>
  <path d="M592 664 L538 756 L622 742 Z" fill="#f3f4f6"/>

  <!-- Tie -->
  <path d="M482 744 L542 744 L528 784 L496 784 Z" fill="url(#tie)"/>
  <path d="M496 784 L528 784 L554 1178 L470 1178 Z" fill="url(#tie)"/>
  <path d="M506 792 L516 1178" stroke="rgba(255,255,255,0.08)" stroke-width="4"/>

  <!-- Suit Lapels -->
  <path d="M355 715 L408 696 L488 995 L388 865 L418 845 L335 765 Z" fill="url(#suitLapel)"/>
  <path d="M669 715 L616 696 L536 995 L636 865 L606 845 L689 765 Z" fill="url(#suitLapel)"/>

  <!-- Ears -->
  <ellipse cx="378" cy="435" rx="22" ry="44" fill="#bd7d5b"/>
  <ellipse cx="646" cy="435" rx="22" ry="44" fill="#b0704e"/>

  <!-- Head -->
  <path d="M380 355 C380 232 436 185 512 185 C588 185 644 232 644 355 L636 472 C628 565 574 624 512 624 C450 624 396 565 388 472 Z" fill="url(#skin)"/>

  <!-- Hair -->
  <path d="M378 378 C372 280 400 185 512 180 C624 185 652 280 646 378 C639 320 626 285 604 270 C556 248 468 248 420 270 C398 285 385 320 378 378 Z" fill="url(#hair)"/>

  <!-- Beard & Stubble Shade -->
  <path d="M388 468 C395 558 446 624 512 624 C578 624 629 558 636 468 C625 518 594 558 552 568 C525 574 499 574 472 568 C430 558 399 518 388 468 Z" fill="rgba(28,22,20,0.48)"/>

  <!-- Eyebrows -->
  <path d="M422 368 Q456 355 488 368" fill="none" stroke="#1c1917" stroke-width="11" stroke-linecap="round"/>
  <path d="M536 368 Q568 355 602 368" fill="none" stroke="#1c1917" stroke-width="11" stroke-linecap="round"/>

  <!-- Eyes -->
  <ellipse cx="456" cy="400" rx="22" ry="12" fill="#ffffff"/>
  <ellipse cx="568" cy="400" rx="22" ry="12" fill="#ffffff"/>
  <circle cx="457" cy="400" r="8.5" fill="#1c1917"/>
  <circle cx="567" cy="400" r="8.5" fill="#1c1917"/>
  <circle cx="460" cy="397" r="2.6" fill="#ffffff"/>
  <circle cx="570" cy="397" r="2.6" fill="#ffffff"/>

  <!-- Nose -->
  <path d="M512 392 L502 468 Q512 478 525 468" fill="none" stroke="#995b3d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Smile & Mustache -->
  <path d="M466 502 Q512 486 558 502" fill="none" stroke="#231c1a" stroke-width="9" stroke-linecap="round"/>
  <path d="M472 522 Q512 548 552 522" fill="#ffffff" stroke="#854534" stroke-width="4" stroke-linecap="round"/>
  <path d="M484 552 Q512 564 540 552" fill="none" stroke="#231c1a" stroke-width="7" stroke-linecap="round"/>
</svg>`;

export default function HeroStage() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const hoverOffsetRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let rafId = 0;
    let curP = 0;
    let targetP = 0;
    let initialized = false;

    const readTarget = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      targetP = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    };

    const applyVars = (p: number) => {
      const bgo = Math.min(1, p * 1.38);
      const sx = `${(p * 120).toFixed(1)}px`;
      const cty = `${(p * 125).toFixed(1)}px`;
      const cs = (1 + p * 0.14).toFixed(4);
      const fade = Math.max(0, 1 - p * 1.65).toFixed(3);

      stage.style.setProperty("--bgo", bgo.toFixed(3));
      stage.style.setProperty("--sx", sx);
      stage.style.setProperty("--cty", cty);
      stage.style.setProperty("--cs", cs);
      stage.style.setProperty("--fade", fade);
    };

    const tick = () => {
      rafId = 0;
      readTarget();
      if (!initialized) {
        curP = targetP;
        initialized = true;
      } else {
        curP += (targetP - curP) * 0.18;
      }

      if (Math.abs(targetP - curP) < 0.0004) {
        curP = targetP;
      }

      applyVars(curP);

      if (Math.abs(targetP - curP) >= 0.0004) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();
    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", scheduleTick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", scheduleTick);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1024;
    const H = 1178;
    canvas.width = W;
    canvas.height = H;

    let imgReady = false;
    const portraitImg = new Image();
    portraitImg.onload = () => {
      imgReady = true;
    };

    if (SITE_CONFIG.portraitImage) {
      portraitImg.src = SITE_CONFIG.portraitImage;
    } else {
      portraitImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(STUDIO_CUTOUT_SVG)}`;
    }

    let rafId = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H);

      const h = hoverOffsetRef.current;
      h.x += (h.tx - h.x) * 0.08;
      h.y += (h.ty - h.y) * 0.08;

      if (imgReady) {
        ctx.save();
        ctx.translate(h.x, h.y);
        const imageAspect = portraitImg.naturalWidth / portraitImg.naturalHeight;
        const canvasAspect = W / H;
        let sx = 0;
        let sy = 0;
        let sw = portraitImg.naturalWidth;
        let sh = portraitImg.naturalHeight;

        if (imageAspect > canvasAspect) {
          sw = portraitImg.naturalHeight * canvasAspect;
          sx = (portraitImg.naturalWidth - sw) / 2;
        } else {
          sh = portraitImg.naturalWidth / canvasAspect;
          sy = (portraitImg.naturalHeight - sh) / 2;
        }

        ctx.drawImage(portraitImg, sx, sy, sw, sh, 0, 0, W, H);
        ctx.restore();
      }

      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        const elapsed = (now - rip.start) / 1000;
        if (elapsed > 1.25) {
          ripples.splice(i, 1);
          continue;
        }
        const progress = elapsed / 1.25;
        const radius = 26 + progress * 380;
        const alpha = (1 - progress) * 0.55;

        ctx.save();
        const grad = ctx.createRadialGradient(
          rip.x,
          rip.y,
          Math.max(0, radius - 48),
          rip.x,
          rip.y,
          radius + 24,
        );
        grad.addColorStop(0, "rgba(112, 65, 181, 0)");
        grad.addColorStop(0.5, `rgba(112, 65, 181, ${alpha})`);
        grad.addColorStop(0.75, `rgba(199, 92, 16, ${alpha * 0.85})`);
        grad.addColorStop(1, "rgba(199, 92, 16, 0)");

        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, radius + 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(192, 132, 252, ${alpha * 0.85})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePortraitClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ripplesRef.current.push({ x, y, start: performance.now() });
  };

  const handlePointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoverOffsetRef.current.tx = nx * 10;
    hoverOffsetRef.current.ty = ny * 8;
    e.currentTarget.style.setProperty("--portrait-rx", `${-ny * 6}deg`);
    e.currentTarget.style.setProperty("--portrait-ry", `${nx * 8}deg`);
  };

  const handlePointerLeave = (e: ReactMouseEvent<HTMLDivElement>) => {
    hoverOffsetRef.current.tx = 0;
    hoverOffsetRef.current.ty = 0;
    e.currentTarget.style.removeProperty("--portrait-rx");
    e.currentTarget.style.removeProperty("--portrait-ry");
  };

  const strongStartWords = HERO_COPY.strongStart.split(" ");
  const mutedMiddleWords = HERO_COPY.mutedMiddle.split(" ");
  const strongEndWords = HERO_COPY.strongEnd.split(" ");

  let delayIdx = 0;

  return (
    <section aria-label="Hero introduction" className="hero-track" id="hero" ref={trackRef}>
      <div className="hero-stage" ref={stageRef}>
        <div aria-hidden="true" className="hero-dark-backdrop" />

        <div className="hero-copy">
          <div aria-hidden="true" className="hero-copy-rule" />
          <p className="hero-copy-text">
            {strongStartWords.map((word, idx) => (
              <span
                className="hero-word hero-word--strong"
                key={`ss-${idx}`}
                style={{ animationDelay: `${0.52 + delayIdx++ * 0.04}s` }}
              >
                {word}
              </span>
            ))}
            {mutedMiddleWords.map((word, idx) => (
              <span
                className="hero-word hero-word--weak"
                key={`mm-${idx}`}
                style={{ animationDelay: `${0.52 + delayIdx++ * 0.04}s` }}
              >
                {word}
              </span>
            ))}
            {strongEndWords.map((word, idx) => (
              <span
                className="hero-word hero-word--strong"
                key={`se-${idx}`}
                style={{ animationDelay: `${0.52 + delayIdx++ * 0.04}s` }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        <div aria-hidden="true" className="hero-aside">
          <span className="hero-aside-text">{HERO_COPY.asideLabel}</span>
          <span className="hero-aside-line" />
        </div>

        <div className="hero-portrait-layer">
          <div
            aria-label="Interactive portrait: click to trigger light ripple"
            className="hero-portrait-frame"
            onClick={handlePortraitClick}
            onMouseLeave={handlePointerLeave}
            onMouseMove={handlePointerMove}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                ripplesRef.current.push({ x: 512, y: 520, start: performance.now() });
              }
            }}
          >
            <div className="hero-portrait-reveal">
              <canvas className="hero-portrait-canvas" ref={canvasRef} />
            </div>
          </div>
        </div>

        <h1 className="hero-wordmark">
          <span className="hero-wordmark-inner">{SITE_CONFIG.firstName}</span>
        </h1>
      </div>
    </section>
  );
}
