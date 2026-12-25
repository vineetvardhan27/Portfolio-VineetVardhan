"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake, Volume2, VolumeX, RotateCw, Music } from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";
import {
  ChristmasAudioEngine,
  HOLIDAY_TRACKS,
  type HolidayTrackId,
} from "@/lib/christmas-audio";
import { SantaSleighFlight } from "@/components/SantaSleighFlight";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const DEFAULT_AUDIO_VOLUME = 0.2;

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftPhase: number;
  driftFreq: number;
  driftAmp: number;
  alpha: number;
  isWarmAccent: boolean;
}

const GARLAND_BULBS = [
  { x: 4, color: "#D94B4B", delay: 0 },
  { x: 10.5, color: "#E2B165", delay: 0.9 },
  { x: 17, color: "#35B77A", delay: 1.7 },
  { x: 23.5, color: "#F2E9DC", delay: 0.4 },
  { x: 30, color: "#D94B4B", delay: 1.3 },
  { x: 36.5, color: "#E2B165", delay: 2.1 },
  { x: 43, color: "#35B77A", delay: 0.7 },
  { x: 50, color: "#E2B165", delay: 1.5 },
  { x: 57, color: "#D94B4B", delay: 0.2 },
  { x: 63.5, color: "#35B77A", delay: 1.9 },
  { x: 70, color: "#F2E9DC", delay: 1.1 },
  { x: 76.5, color: "#D94B4B", delay: 0.6 },
  { x: 83, color: "#E2B165", delay: 1.8 },
  { x: 89.5, color: "#35B77A", delay: 0.3 },
  { x: 96, color: "#D94B4B", delay: 1.4 },
];

export function ChristmasEffect() {
  const [enabled, setEnabled] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);
  const [replaySignal, setReplaySignal] = useState<number>(0);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [audioActive, setAudioActive] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(DEFAULT_AUDIO_VOLUME);
  const [trackId, setTrackId] = useState<HolidayTrackId>("winter-synth");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<ChristmasAudioEngine | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const currentTrackMeta =
    HOLIDAY_TRACKS.find((t) => t.id === trackId) || HOLIDAY_TRACKS[0];

  // Lazily instantiate audio controller once (creates AudioContext only on user gesture)
  const getAudioEngine = () => {
    if (!audioRef.current) {
      audioRef.current = new ChristmasAudioEngine();
    }
    return audioRef.current;
  };

  // Read saved preferences on client mount (never auto-start AudioContext on load!)
  useEffect(() => {
    setMounted(true);
    try {
      const savedMode = localStorage.getItem("christmas-effect");
      if (savedMode === "off") {
        setEnabled(false);
      }

      const savedMuted = localStorage.getItem("christmas-audio-muted");
      if (savedMuted === "1") {
        setMuted(true);
      }

      const savedVolume = localStorage.getItem("christmas-audio-volume");
      if (savedVolume !== null) {
        const parsed = parseFloat(savedVolume);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          setVolume(parsed);
        }
      }

      const savedTrack = localStorage.getItem("christmas-audio-track");
      if (savedTrack && HOLIDAY_TRACKS.some((t) => t.id === savedTrack)) {
        setTrackId(savedTrack as HolidayTrackId);
      }
    } catch {
      // Ignore storage failures
    }

    return () => {
      audioRef.current?.dispose();
      audioRef.current = null;
    };
  }, []);

  const toggleChristmas = () => {
    const next = !enabled;
    setEnabled(next);

    try {
      localStorage.setItem("christmas-effect", next ? "on" : "off");
    } catch {
      // Ignore storage failures
    }

    if (next) {
      // Immediately launch Santa & sleigh on activation
      setReplaySignal((prev) => prev + 1);

      // Start synthesized Christmas audio strictly inside user click gesture
      if (!muted && volume > 0) {
        const engine = getAudioEngine();
        engine.start(volume, trackId).then((started) => {
          setAudioActive(started);
        });
      }
    } else {
      // Fully stop, fade out, and close AudioContext when toggled off
      audioRef.current?.dispose();
      audioRef.current = null;
      setAudioActive(false);
      setIsFlying(false);
    }
  };

  const handleToggleAudio = () => {
    if (!enabled) return;

    if (audioActive && !muted) {
      setMuted(true);
      setAudioActive(false);
      audioRef.current?.stop();
      try {
        localStorage.setItem("christmas-audio-muted", "1");
      } catch {
        // Ignore storage failures
      }
      return;
    }

    const nextVolume = volume > 0 ? volume : DEFAULT_AUDIO_VOLUME;
    if (volume === 0) {
      setVolume(nextVolume);
      try {
        localStorage.setItem("christmas-audio-volume", String(nextVolume));
      } catch {
        // Ignore storage failures
      }
    }

    setMuted(false);
    try {
      localStorage.setItem("christmas-audio-muted", "0");
    } catch {
      // Ignore storage failures
    }

    const engine = getAudioEngine();
    engine.start(nextVolume, trackId).then((started) => {
      setAudioActive(started);
    });
  };

  const handleCycleTrack = () => {
    if (!enabled) return;
    const idx = HOLIDAY_TRACKS.findIndex((t) => t.id === trackId);
    const nextTrack = HOLIDAY_TRACKS[(idx + 1) % HOLIDAY_TRACKS.length];
    setTrackId(nextTrack.id);

    try {
      localStorage.setItem("christmas-audio-track", nextTrack.id);
    } catch {
      // Ignore storage failures
    }

    const nextVolume = volume > 0 ? volume : DEFAULT_AUDIO_VOLUME;
    if (volume === 0) {
      setVolume(nextVolume);
      try {
        localStorage.setItem("christmas-audio-volume", String(nextVolume));
      } catch {
        // Ignore storage failures
      }
    }
    setMuted(false);
    try {
      localStorage.setItem("christmas-audio-muted", "0");
    } catch {
      // Ignore storage failures
    }

    const engine = getAudioEngine();
    engine.setTrack(nextTrack.id, true, nextVolume).then((started) => {
      setAudioActive(started);
    });
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    setVolume(next);

    try {
      localStorage.setItem("christmas-audio-volume", String(next));
    } catch {
      // Ignore storage failures
    }

    if (audioRef.current && audioActive) {
      audioRef.current.setVolume(next);
    }
  };

  const handleReplaySleigh = () => {
    if (!enabled || shouldReduceMotion) return;
    setReplaySignal((prev) => prev + 1);
  };

  // Multi-depth 60/120fps Canvas Snowfall
  useEffect(() => {
    if (!enabled || !mounted || shouldReduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setupSize();

    // Scale density calmly by viewport size so mobile stays airy & ultra-fast
    const count = width < 640 ? 44 : width < 1024 ? 68 : 92;
    const flakes: Flake[] = Array.from({ length: count }, (_, idx) => {
      const depth = Math.random(); // 0 = far background, 1 = close foreground
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + depth * 2.5,
        speedY: 0.42 + depth * 1.15,
        driftPhase: Math.random() * Math.PI * 2,
        driftFreq: 0.008 + Math.random() * 0.012,
        driftAmp: 0.28 + depth * 0.52,
        alpha: 0.25 + depth * 0.55,
        isWarmAccent: idx % 14 === 0,
      };
    });

    let windTarget = 0;
    let windCurrent = 0;
    let isDark = document.documentElement.classList.contains("dark");

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onMouseMove = (e: MouseEvent) => {
      const normalized = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      windTarget = normalized * 0.45;
    };

    window.addEventListener("resize", setupSize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let frame = 0;
    const render = () => {
      frame += 1;
      windCurrent += (windTarget - windCurrent) * 0.03;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(frame * f.driftFreq + f.driftPhase) * f.driftAmp + windCurrent;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) {
          f.x = -8;
        } else if (f.x < -8) {
          f.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = f.isWarmAccent
            ? `rgba(226, 177, 101, ${f.alpha * 0.72})`
            : `rgba(248, 250, 252, ${f.alpha})`;
          ctx.fill();

          // Soft bright snow core on foreground flakes in dark mode
          if (f.r > 2.3) {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, f.alpha + 0.2)})`;
            ctx.fill();
          }
        } else {
          // Soft translucent ice-slate snow dots on warm light paper (no ring-hole artifacts)
          ctx.fillStyle = f.isWarmAccent
            ? `rgba(185, 130, 63, ${f.alpha * 0.42})`
            : `rgba(148, 163, 184, ${f.alpha * 0.55})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", setupSize);
      window.removeEventListener("mousemove", onMouseMove);
      themeObserver.disconnect();
    };
  }, [enabled, mounted, shouldReduceMotion]);

  if (!mounted) return null;

  const isAudioPlaying = audioActive && !muted && volume > 0;

  return (
    <>
      <AnimatePresence>
        {enabled && (
          <motion.div
            key="christmas-atmosphere"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: APPLE_EASE }}
            className="pointer-events-none select-none"
            aria-hidden="true"
          >
            {/* 1. Ambient Festive Top Horizon Warmth (Restrained Pine + Cranberry/Gold Tint) */}
            <div
              className="fixed inset-x-0 top-0 h-64 -z-[5]"
              style={{
                backgroundImage: [
                  "radial-gradient(ellipse 45% 80% at 15% 0%, rgba(46, 158, 104, 0.055), transparent 72%)",
                  "radial-gradient(ellipse 45% 80% at 85% 0%, rgba(217, 75, 75, 0.05), transparent 72%)",
                  "radial-gradient(ellipse 60% 65% at 50% -10%, rgba(214, 161, 92, 0.06), transparent 75%)",
                ].join(", "),
              }}
            />

            {/* 2. Ultra-Delicate Top Micro-Garland String Lights */}
            <div className="fixed top-0 left-0 right-0 h-8 z-40 overflow-hidden scale-y-50 sm:scale-y-100 origin-top">
              <svg
                className="w-full h-full"
                viewBox="0 0 1000 32"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,2 Q125,18 250,4 T500,4 T750,4 T1000,2"
                  fill="none"
                  className="stroke-black/15 dark:stroke-white/20"
                  strokeWidth="1"
                />
              </svg>

              <div className="absolute inset-x-0 top-0 h-8">
                {GARLAND_BULBS.map((bulb, i) => {
                  const curveY = 4 + Math.abs(Math.sin((bulb.x / 100) * Math.PI * 2)) * 8;
                  return (
                    <motion.span
                      key={bulb.x}
                      style={{
                        left: `${bulb.x}%`,
                        top: `${curveY}px`,
                        backgroundColor: bulb.color,
                        boxShadow: `0 0 8px 1px ${bulb.color}66`,
                      }}
                      animate={
                        shouldReduceMotion
                          ? { opacity: 0.85 }
                          : { opacity: [0.45, 0.95, 0.45] }
                      }
                      transition={{
                        duration: 3.2 + (i % 4) * 0.65,
                        delay: bulb.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -translate-x-1/2 w-1.5 h-2 rounded-full"
                    />
                  );
                })}
              </div>
            </div>

            {/* 3. Live Multi-Depth Snowfall Canvas */}
            {!shouldReduceMotion && (
              <canvas
                ref={canvasRef}
                className="fixed inset-0 z-30 pointer-events-none"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Santa-in-Sleigh + Reindeer Fly-By Overlay */}
      <SantaSleighFlight
        enabled={enabled}
        shouldReduceMotion={shouldReduceMotion}
        replaySignal={replaySignal}
        onFlightStateChange={setIsFlying}
      />

      {/* 5. Apple Glass Corner Holiday Controls (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
        {/* Companion Controls: Replay Sleigh + Audio Mute/Volume */}
        <AnimatePresence>
          {enabled && (
            <motion.div
              key="holiday-subcontrols"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }
              }
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 px-2.5 py-2 sm:py-1.5 rounded-2xl sm:rounded-full max-w-[calc(100vw-2rem)] border text-xs font-sans bg-white/90 dark:bg-[#141418]/90 border-black/[0.1] dark:border-white/[0.14] text-text-primary backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]"
            >
              {/* Row 1 (mobile) / Left group (desktop): Replay sleigh + Song switcher */}
              <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2">
                {/* Replay sleigh button OR static reduced-motion badge */}
                {shouldReduceMotion ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-1.5 py-0.5 text-[11px] font-medium text-text-secondary whitespace-nowrap"
                    title="Continuous motion disabled due to reduced-motion preference"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D94B4B]" />
                    <span>Festive static</span>
                  </span>
                ) : (
                  <motion.button
                    type="button"
                    onClick={handleReplaySleigh}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Replay Santa sleigh animation"
                    title={isFlying ? "Restart sleigh fly-by" : "Replay sleigh fly-by"}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11.5px] font-medium text-text-secondary hover:text-text-primary hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50 transition-colors whitespace-nowrap"
                  >
                    <RotateCw
                      size={12}
                      strokeWidth={1.75}
                      className={isFlying ? "text-accent" : "text-text-muted"}
                    />
                    <span>Replay sleigh</span>
                  </motion.button>
                )}

                <span className="w-px h-4 bg-black/[0.08] dark:bg-white/[0.12]" aria-hidden="true" />

                {/* Copyright-Free Song Switcher */}
                <motion.button
                  type="button"
                  onClick={handleCycleTrack}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
                  aria-label={`Switch holiday song (current: ${currentTrackMeta.label})`}
                  title={`${currentTrackMeta.label} — ${currentTrackMeta.description} (click for next)`}
                  className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11.5px] font-medium text-text-secondary hover:text-text-primary hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50 transition-colors whitespace-nowrap"
                >
                  <Music
                    size={12}
                    strokeWidth={1.75}
                    className={isAudioPlaying ? "text-accent" : "text-text-muted"}
                  />
                  <span>{currentTrackMeta.label}</span>
                </motion.button>
              </div>

              <span className="hidden sm:block w-px h-4 bg-black/[0.08] dark:bg-white/[0.12]" aria-hidden="true" />

              {/* Row 2 (mobile) / Right group (desktop): Mute Toggle + Soft Volume Slider */}
              <div className="flex items-center gap-2 pt-1.5 sm:pt-0 border-t border-black/[0.07] dark:border-white/[0.09] sm:border-t-0">
                <motion.button
                  type="button"
                  onClick={handleToggleAudio}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
                  aria-pressed={isAudioPlaying}
                  aria-label={
                    isAudioPlaying
                      ? "Mute Christmas music"
                      : "Unmute and play Christmas music"
                  }
                  title={
                    isAudioPlaying
                      ? `Mute ${currentTrackMeta.label}`
                      : `Play ${currentTrackMeta.label}`
                  }
                  className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50 transition-colors ${
                    isAudioPlaying
                      ? "bg-[#B9823F]/15 dark:bg-[#C99552]/20 text-accent"
                      : "text-text-muted hover:text-text-primary hover:bg-black/[0.05] dark:hover:bg-white/[0.08]"
                  }`}
                >
                  {isAudioPlaying ? (
                    <Volume2 size={13} strokeWidth={1.75} />
                  ) : (
                    <VolumeX size={13} strokeWidth={1.75} />
                  )}
                </motion.button>

                <div className="flex flex-1 sm:flex-initial items-center gap-1.5 pr-1">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={handleVolumeChange}
                    aria-label="Christmas music volume"
                    className="flex-1 sm:flex-initial sm:w-16 h-1 rounded-full appearance-none cursor-pointer bg-black/[0.12] dark:bg-white/[0.18] accent-[#B9823F] dark:accent-[#C99552] outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50"
                  />
                  <span className="text-[11px] font-medium text-text-muted tabular-nums w-7 text-right select-none shrink-0">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Holiday Mode Toggle Pill (preserved layout & accessibility) */}
        <motion.button
          type="button"
          onClick={toggleChristmas}
          whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
          aria-pressed={enabled}
          aria-label={
            enabled
              ? "Disable Christmas and snow effect"
              : "Enable Christmas and snow effect"
          }
          title={
            enabled
              ? "Turn off holiday snow, sleigh, and music"
              : "Turn on holiday snow, sleigh, and music"
          }
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border text-xs font-sans font-medium cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/50 backdrop-blur-xl transition-[background-color,border-color,color,box-shadow] duration-200 ${
            enabled
              ? "bg-white/90 dark:bg-[#141418]/90 border-black/[0.1] dark:border-white/[0.14] text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]"
              : "bg-white/75 dark:bg-[#101013]/75 border-black/[0.08] dark:border-white/[0.09] text-text-secondary hover:text-text-primary shadow-[0_4px_14px_rgba(0,0,0,0.05)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200 ${
              enabled
                ? "bg-[#B9823F]/15 dark:bg-[#C99552]/20 text-accent"
                : "bg-black/[0.05] dark:bg-white/[0.06] text-text-muted"
            }`}
          >
            <Snowflake size={13} strokeWidth={1.75} />
          </span>

          <span className="whitespace-nowrap">
            {enabled ? "Holiday mode" : "Holiday off"}
          </span>

          <span
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              enabled
                ? "bg-emerald-500"
                : "bg-black/20 dark:bg-white/20"
            }`}
          />
        </motion.button>
      </div>
    </>
  );
}
