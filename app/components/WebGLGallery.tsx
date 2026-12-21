"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { GALLERY_FRAMES } from "../data/portfolio";

const VERT_SRC = `
  attribute vec2 a_pos;
  attribute vec2 a_uv;
  uniform float u_offsetX;
  uniform float u_cardW;
  uniform float u_cardH;
  uniform float u_aspect;
  uniform float u_bend;
  varying vec2 v_uv;
  varying float v_edgeFactor;

  void main() {
    float localX = a_pos.x * u_cardW * 0.5;
    float worldX = u_offsetX + localX;
    float dist = worldX;
    float wave = sign(dist) * pow(abs(dist), 1.58) * u_bend;
    float tilt = worldX * 0.06;

    float y = a_pos.y * u_cardH * 0.5 + wave + a_pos.x * tilt * 0.14;
    float x = worldX / u_aspect;

    v_uv = a_uv;
    v_edgeFactor = clamp(abs(dist) * 0.65, 0.0, 1.0);
    gl_Position = vec4(x, y, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  uniform sampler2D u_tex;
  uniform float u_chroma;
  uniform float u_texAspect;
  uniform float u_cardAspect;
  varying vec2 v_uv;
  varying float v_edgeFactor;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  vec2 coverUv(vec2 uv) {
    float r = u_cardAspect / max(u_texAspect, 0.01);
    vec2 s = r > 1.0 ? vec2(1.0, 1.0 / r) : vec2(r, 1.0);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 p = v_uv - 0.5;
    float d = sdRoundBox(p, vec2(0.5, 0.5), 0.048);
    float alpha = 1.0 - smoothstep(-0.004, 0.004, d);
    if (alpha < 0.01) discard;

    vec2 uv = coverUv(v_uv);
    float shift = u_chroma * v_edgeFactor;

    float r = texture2D(u_tex, clamp(uv + vec2(shift, 0.0), 0.002, 0.998)).r;
    float g = texture2D(u_tex, clamp(uv, 0.002, 0.998)).g;
    float b = texture2D(u_tex, clamp(uv - vec2(shift, 0.0), 0.002, 0.998)).b;

    vec3 col = vec3(r, g, b);
    col = mix(col, vec3(1.0), v_edgeFactor * 0.06);
    gl_FragColor = vec4(col, alpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildGridGeometry(cols: number, rows: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rows; r += 1) {
    const v = r / rows;
    const py = 1 - v * 2;
    for (let c = 0; c <= cols; c += 1) {
      const u = c / cols;
      const px = u * 2 - 1;
      positions.push(px, py);
      uvs.push(u, v);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const a = r * stride + c;
      const b = a + 1;
      const d = a + stride;
      const e = d + 1;
      indices.push(a, b, d, b, e, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

export default function WebGLGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [webglReady, setWebglReady] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const scrollCenterRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startTarget: 0,
    moved: false,
  });

  const total = GALLERY_FRAMES.length;

  const goTo = useCallback(
    (idx: number) => {
      const clamped = ((idx % total) + total) % total;
      targetPosRef.current = clamped;
      setActiveIndex(clamped);
    },
    [total],
  );

  const step = useCallback(
    (delta: number) => {
      const next = (Math.round(targetPosRef.current) + delta + total) % total;
      targetPosRef.current = next;
      setActiveIndex(next);
    },
    [total],
  );

  useEffect(() => {
    setWebglReady(false);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: true,
      alpha: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      console.error("WebGL gallery shaders failed to compile.");
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("WebGL gallery program failed to link.");
      return;
    }

    gl.useProgram(program);
    setWebglReady(true);

    const mesh = buildGridGeometry(28, 16);
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.uvs, gl.STATIC_DRAW);
    const aUv = gl.getAttribLocation(program, "a_uv");
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

    const uOffsetX = gl.getUniformLocation(program, "u_offsetX");
    const uCardW = gl.getUniformLocation(program, "u_cardW");
    const uCardH = gl.getUniformLocation(program, "u_cardH");
    const uAspect = gl.getUniformLocation(program, "u_aspect");
    const uBend = gl.getUniformLocation(program, "u_bend");
    const uChroma = gl.getUniformLocation(program, "u_chroma");
    const uTexAspect = gl.getUniformLocation(program, "u_texAspect");
    const uCardAspect = gl.getUniformLocation(program, "u_cardAspect");

    const textures: Array<{ tex: WebGLTexture; aspect: number }> = GALLERY_FRAMES.map(
      () => {
        const tex = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          1,
          1,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          new Uint8Array([24, 24, 28, 255]),
        );
        return { tex, aspect: 16 / 10 };
      },
    );

    let disposed = false;
    GALLERY_FRAMES.forEach((frame, i) => {
      const img = new Image();
      img.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, textures[i].tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        textures[i].aspect = (img.naturalWidth || 1280) / (img.naturalHeight || 720);
      };
      img.src = frame.image;
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);
    const handleContextLost = () => setWebglReady(false);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    let rafId = 0;

    const render = () => {
      const cur = currentPosRef.current;
      const tgt = targetPosRef.current;
      const next = cur + (tgt - cur) * 0.11;
      currentPosRef.current = next;
      const velocity = Math.abs(tgt - next);

      let targetSc = 0;
      const secEl = sectionRef.current;
      if (secEl) {
        const rect = secEl.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const sp = Math.min(Math.max((vh - rect.top) / (rect.height + vh), 0), 1);
        targetSc = sp * 2 - 1;
      }
      const prevSc = scrollCenterRef.current;
      const sc = prevSc + (targetSc - prevSc) * 0.12;
      scrollCenterRef.current = sc;
      const scrollVelocity = Math.abs(targetSc - sc);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const viewAspect = canvas.width / Math.max(canvas.height, 1);
      const isMobile = viewAspect < 1.05;
      const cardW = isMobile ? viewAspect * 1.48 : 1.56;
      const cardH = isMobile ? 1.15 : 1.42;
      const spacing = isMobile ? cardW + 0.16 : cardW + 0.18;
      const cardAspect = cardW / cardH;

      gl.uniform1f(uCardW, cardW);
      gl.uniform1f(uCardH, cardH);
      gl.uniform1f(uAspect, viewAspect);
      gl.uniform1f(uCardAspect, cardAspect);
      gl.uniform1f(uBend, (isMobile ? 0.14 : 0.24) + Math.abs(sc) * 0.12);
      gl.uniform1f(
        uChroma,
        Math.min(0.026, 0.008 + velocity * 0.014 + scrollVelocity * 0.025),
      );

      for (let i = 0; i < total; i += 1) {
        let rel = i - next;
        if (rel > total / 2) rel -= total;
        if (rel < -total / 2) rel += total;
        const driftedRel = rel + sc * 0.24;
        if (Math.abs(driftedRel) > 2.6) continue;

        gl.uniform1f(uOffsetX, driftedRel * spacing);
        gl.uniform1f(uTexAspect, textures[i].aspect);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[i].tex);
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
    };
  }, [total]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startTarget: targetPosRef.current,
      moved: false,
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 6) state.moved = true;
    const width = e.currentTarget.clientWidth || 800;
    const delta = -(dx / (width * 0.34));
    targetPosRef.current = state.startTarget + delta;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    state.active = false;
    setDragging(false);

    if (!state.moved) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.28) step(-1);
      else if (relX > 0.72) step(1);
      return;
    }

    const snapped = ((Math.round(targetPosRef.current) % total) + total) % total;
    targetPosRef.current = snapped;
    setActiveIndex(snapped);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  const currentFrame = GALLERY_FRAMES[activeIndex];
  const digitTwo = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      aria-labelledby="gallery-heading"
      className="gallery-section"
      data-scroll-section=""
      id="gallery"
      ref={sectionRef}
    >
      <div className="container-6xl">
        <header className="sec-header">
          <h2
            className="sec-title"
            data-scroll-item="headline"
            id="gallery-heading"
          >
            Work in <span className="accent-italic">Frames</span>
          </h2>
          <p
            className="sec-sub"
            data-scroll-item="rise"
            data-scroll-stagger="1"
          >
            A tour of the Laravel/PHP systems, full-stack workflows, and tools
            behind my projects.
          </p>
        </header>
      </div>

      <div
        aria-label="Interactive gallery carousel — drag, click edges, or use arrow keys"
        className="flex-carousel"
        data-scroll-item="scale"
        onKeyDown={handleKeyDown}
        role="region"
        tabIndex={0}
      >
        <div
          className={`flex-carousel__canvas-wrap${dragging ? " is-dragging" : ""}`}
          onPointerCancel={handlePointerUp}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          {!webglReady && (
            <img
              alt=""
              className="flex-carousel__fallback"
              src={currentFrame.image}
            />
          )}
          <canvas className="flex-carousel__canvas" ref={canvasRef} />

          <button
            aria-label="Previous frame"
            className="flex-carousel__nav-btn flex-carousel__nav-btn--prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            type="button"
          >
            ←
          </button>
          <button
            aria-label="Next frame"
            className="flex-carousel__nav-btn flex-carousel__nav-btn--next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            type="button"
          >
            →
          </button>
        </div>

        <div aria-live="polite" className="flex-carousel__caption">
          <h3 className="flex-carousel__title">{currentFrame.title}</h3>
          <p className="flex-carousel__sub">{currentFrame.subtitle}</p>
          <div className="flex-carousel__counter">
            <span>0</span>
            <span className="odometer-slot">
              <span
                className="odometer-reel"
                style={{
                  transform: `translateY(-${activeIndex * (100 / total)}%)`,
                }}
              >
                {GALLERY_FRAMES.map((_, idx) => (
                  <span key={idx}>{idx + 1}</span>
                ))}
              </span>
            </span>
            <span aria-hidden="true">/</span>
            <span>{String(total).padStart(2, "0")}</span>
            <span className="sr-only">
              Frame {digitTwo} of {String(total).padStart(2, "0")}
            </span>
          </div>
          <div
            aria-label="Select gallery frame"
            style={{ display: "flex", gap: "0.4rem", marginTop: "0.45rem" }}
          >
            {GALLERY_FRAMES.map((frame, idx) => (
              <button
                aria-label={`Show ${frame.title}`}
                aria-pressed={idx === activeIndex}
                key={frame.id}
                onClick={() => goTo(idx)}
                style={{
                  width: idx === activeIndex ? "18px" : "6px",
                  height: "6px",
                  borderRadius: "9999px",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background:
                    idx === activeIndex
                      ? "var(--accent-purple)"
                      : "rgba(0,0,0,0.16)",
                  transition: "width 0.25s ease, background 0.25s ease",
                }}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
