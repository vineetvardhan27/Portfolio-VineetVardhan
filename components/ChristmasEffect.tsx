"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake } from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Read saved preference cleanly on client mount
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("christmas-effect");
      if (saved === "off") {
        setEnabled(false);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const toggleChristmas = () => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("christmas-effect", next ? "on" : "off");
      } catch {
        // Ignore storage failures
      }
      return next;
    });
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
              className="fixed inset-x-0 top-0 h-64 -z-[5] opacity-100 dark:opacity-100"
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
                {/* Thin scalloped wire */}
                <path
                  d="M0,2 Q125,18 250,4 T500,4 T750,4 T1000,2"
                  fill="none"
                  className="stroke-black/15 dark:stroke-white/20"
                  strokeWidth="1"
                />
              </svg>

              {/* Individual Soft Twinkling Micro Bulbs */}
              <div className="absolute inset-x-0 top-0 h-8">
                {GARLAND_BULBS.map((bulb, i) => {
                  // Subtle vertical droop following wire curve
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

            {/* 3. Live Multi-Depth Snowfall Canvas (or gentle static frost when reduced-motion) */}
            {!shouldReduceMotion && (
              <canvas
                ref={canvasRef}
                className="fixed inset-0 z-30 pointer-events-none"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Apple Glass Corner Control Pill (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <motion.button
          type="button"
          onClick={toggleChristmas}
          whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
          aria-pressed={enabled}
          aria-label={enabled ? "Disable Christmas and snow effect" : "Enable Christmas and snow effect"}
          title={enabled ? "Turn off holiday snow" : "Turn on holiday snow"}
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
