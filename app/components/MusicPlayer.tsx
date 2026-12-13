"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../data/portfolio";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(25);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);

  const effectiveGain = muted ? 0 : (volume / 100) * 0.16;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume / 100;
    }
    if (gainRef.current && ctxRef.current) {
      gainRef.current.gain.setTargetAtTime(
        effectiveGain,
        ctxRef.current.currentTime,
        0.08,
      );
    }
  }, [volume, muted, effectiveGain]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      audioRef.current?.pause();
      if (ctxRef.current && ctxRef.current.state !== "closed") {
        void ctxRef.current.close();
      }
    };
  }, []);

  const startSynthPad = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    if (!gainRef.current) {
      const master = ctx.createGain();
      master.gain.value = effectiveGain;
      master.connect(ctx.destination);
      gainRef.current = master;
    }

    const chords = [
      [220, 261.63, 329.63, 392],
      [174.61, 220, 261.63, 349.23],
      [196, 246.94, 293.66, 392],
      [164.81, 196, 246.94, 329.63],
    ];
    let step = 0;

    const playChord = () => {
      const master = gainRef.current;
      if (!master || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const notes = chords[step % chords.length];
      step += 1;

      notes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(780, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.22, now + 0.8);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);

        osc.connect(filter);
        filter.connect(env);
        env.connect(master);

        osc.start(now);
        osc.stop(now + 3.7);
      });
    };

    playChord();
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(playChord, 3400);
  };

  const stopSynthPad = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === "running") {
      void ctxRef.current.suspend();
    }
  };

  const togglePlay = () => {
    if (playing) {
      audioRef.current?.pause();
      stopSynthPad();
      setPlaying(false);
      return;
    }

    if (SITE_CONFIG.musicSrc) {
      if (!audioRef.current) {
        const audio = new Audio(SITE_CONFIG.musicSrc);
        audio.loop = true;
        audio.volume = muted ? 0 : volume / 100;
        audioRef.current = audio;
      }
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch((error: unknown) => {
          console.error("Unable to play the configured music file.", error);
          setPlaying(false);
        });
    } else {
      startSynthPad();
      setPlaying(true);
    }
  };

  const displayPct = muted ? 0 : volume;
  const sliderBg = `linear-gradient(90deg, var(--accent-orange) 0%, var(--accent-purple) ${displayPct}%, rgba(255,255,255,0.2) ${displayPct}%)`;

  return (
    <aside aria-label="Ambient audio player" className="bm">
      <button
        aria-label={playing ? "Pause ambient music" : "Play ambient music"}
        className={`bm-play${playing ? " is-playing" : ""}`}
        onClick={togglePlay}
        type="button"
      >
        {playing ? (
          <>
            <span aria-hidden="true" className="bm-eq">
              <span />
              <span />
              <span />
              <span />
            </span>
            <svg
              aria-hidden="true"
              className="bm-pause-icon"
              fill="currentColor"
              height="12"
              viewBox="0 0 16 16"
              width="12"
            >
              <rect height="11" rx="1" width="3.5" x="3.2" y="2.5" />
              <rect height="11" rx="1" width="3.5" x="9.3" y="2.5" />
            </svg>
          </>
        ) : (
          <svg
            aria-hidden="true"
            fill="currentColor"
            height="12"
            viewBox="0 0 16 16"
            width="12"
          >
            <path d="M4.5 2.8a.6.6 0 0 1 .9-.52l8.1 5.2a.6.6 0 0 1 0 1.04l-8.1 5.2a.6.6 0 0 1-.9-.52V2.8Z" />
          </svg>
        )}
      </button>

      <span aria-hidden="true" className="bm-divider" />

      <button
        aria-label={muted ? "Unmute audio" : "Mute audio"}
        className="bm-mute"
        onClick={() => setMuted((m) => !m)}
        type="button"
      >
        {muted || volume === 0 ? (
          <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="14">
            <path d="M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6M16 9l6 6" />
          </svg>
        ) : (
          <svg fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="14">
            <path d="M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7" />
          </svg>
        )}
      </button>

      <input
        aria-label="Volume"
        className="bm-slider"
        max={100}
        min={0}
        onChange={(e) => {
          const val = Number(e.target.value);
          setVolume(val);
          if (val > 0 && muted) setMuted(false);
        }}
        style={{ background: sliderBg }}
        type="range"
        value={displayPct}
      />

      <span className="bm-pct">{displayPct}%</span>
    </aside>
  );
}
