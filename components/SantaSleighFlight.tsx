"use client";

import React, { useEffect, useRef } from "react";

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  isGold: boolean;
}

interface SantaSleighFlightProps {
  enabled: boolean;
  shouldReduceMotion: boolean;
  /** Incrementing this counter triggers an immediate manual fly-by */
  replaySignal: number;
  /** Optional callback to inform parent if a flight is currently crossing */
  onFlightStateChange?: (isFlying: boolean) => void;
}

const FLIGHT_DURATION_MS = 9200;
const PERIODIC_DELAY_MS = 21000; // Periodic fly-by loop inside 18-25s window
const INITIAL_DELAY_MS = 1400;
const RIG_WIDTH = 340;
const RIG_HEIGHT = 110;

/**
 * Animated Santa-in-sleigh + 3 galloping reindeer overlay.
 *
 * - GPU-accelerated: drives position/pitch directly via translate3d + rotate
 *   inside requestAnimationFrame with zero per-frame React re-renders.
 * - Includes trailing champagne-gold sparkles and soft snow puffs on a
 *   lightweight DPR-scaled canvas that shuts down when idle.
 * - pointer-events: none, z-[35] so clicks always pass through cleanly.
 */
export function SantaSleighFlight({
  enabled,
  shouldReduceMotion,
  replaySignal,
  onFlightStateChange,
}: SantaSleighFlightProps) {
  const rigRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onStateRef = useRef(onFlightStateChange);
  onStateRef.current = onFlightStateChange;

  useEffect(() => {
    if (!enabled || shouldReduceMotion) {
      if (rigRef.current) {
        rigRef.current.style.opacity = "0";
        rigRef.current.style.transform = `translate3d(${-RIG_WIDTH - 40}px, -200px, 0)`;
      }
      onStateRef.current?.(false);
      return;
    }

    const rig = rigRef.current;
    const canvas = canvasRef.current;
    if (!rig || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    updateSize();

    let isDark = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", updateSize, { passive: true });

    let animId = 0;
    let nextFlightTimer: number | null = null;
    let flightStart = 0;
    let isFlying = false;
    let lastEmit = 0;
    let particles: TrailParticle[] = [];

    const scaleForViewport = () => (width < 640 ? 0.5 : width < 1024 ? 0.82 : 1);

    const clearCanvas = () => {
      ctx.clearRect(0, 0, width, height);
    };

    const scheduleNextFlight = (delayMs: number) => {
      if (nextFlightTimer !== null) {
        window.clearTimeout(nextFlightTimer);
      }
      nextFlightTimer = window.setTimeout(() => {
        startFlight();
      }, delayMs);
    };

    const computePosition = (progress: number) => {
      const scale = scaleForViewport();
      const rigScaledW = RIG_WIDTH * scale;
      const startX = -rigScaledW - 36;
      const endX = width + 48;
      const x = startX + (endX - startX) * progress;

      // Graceful upper-sky arc + gentle sine bobbing (stays clear of nav & hero headline)
      const isMobile = width < 640;
      const baseTop = isMobile ? 64 : Math.max(96, height * 0.16);
      const arcDip = Math.sin(progress * Math.PI) * (isMobile ? -6 : -34);
      const wave = Math.sin(progress * Math.PI * 3.5) * (isMobile ? 4 : 14);
      const y = baseTop + arcDip + wave;

      // Pitch angle approximates slope of arc + wave for lifelike flight banking
      const dArc = Math.cos(progress * Math.PI) * Math.PI * -0.04;
      const dWave = Math.cos(progress * Math.PI * 3.5) * 0.045;
      const angleDeg = (dArc + dWave) * 58;

      return { x, y, angleDeg, scale };
    };

    const spawnTrail = (x: number, y: number, scale: number, now: number) => {
      if (now - lastEmit < 34) return;
      lastEmit = now;

      // Emit near rear of sleigh runners
      const emitX = x + 36 * scale;
      const emitY = y + 72 * scale;
      const count = width < 640 ? 2 : 3;

      for (let i = 0; i < count; i++) {
        const isGold = Math.random() < 0.58;
        particles.push({
          x: emitX + (Math.random() - 0.5) * 18 * scale,
          y: emitY + (Math.random() - 0.5) * 18 * scale,
          vx: -0.45 - Math.random() * 0.75,
          vy: (Math.random() - 0.3) * 0.65,
          r: isGold ? (1.1 + Math.random() * 1.9) * scale : (2.2 + Math.random() * 2.8) * scale,
          life: 0,
          maxLife: isGold ? 46 + Math.random() * 34 : 38 + Math.random() * 28,
          isGold,
        });
      }
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (isFlying) {
        const elapsed = now - flightStart;
        const progress = Math.min(1, elapsed / FLIGHT_DURATION_MS);
        const { x, y, angleDeg, scale } = computePosition(progress);

        rig.style.opacity =
          progress < 0.04
            ? String(progress / 0.04)
            : progress > 0.94
            ? String((1 - progress) / 0.06)
            : "1";
        rig.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale}) rotate(${angleDeg.toFixed(2)}deg)`;

        if (progress > 0.02 && progress < 0.96) {
          spawnTrail(x, y, scale, now);
        }

        if (progress >= 1) {
          isFlying = false;
          rig.style.opacity = "0";
          onStateRef.current?.(false);
          scheduleNextFlight(PERIODIC_DELAY_MS);
        }
      }

      // Update & draw sparkle/snow-puff trail
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const ratio = 1 - p.life / p.maxLife;
        const alpha = ratio * (p.isGold ? 0.85 : 0.45);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.45 + 0.55 * ratio), 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = p.isGold
            ? `rgba(226, 177, 101, ${alpha})`
            : `rgba(241, 245, 249, ${alpha * 0.7})`;
        } else {
          ctx.fillStyle = p.isGold
            ? `rgba(185, 130, 63, ${alpha * 0.75})`
            : `rgba(148, 163, 184, ${alpha * 0.55})`;
        }
        ctx.fill();
      }

      if (isFlying || particles.length > 0) {
        animId = window.requestAnimationFrame(tick);
      } else {
        animId = 0;
        clearCanvas();
      }
    };

    const startFlight = () => {
      if (nextFlightTimer !== null) {
        window.clearTimeout(nextFlightTimer);
        nextFlightTimer = null;
      }
      isFlying = true;
      flightStart = performance.now();
      onStateRef.current?.(true);

      if (!animId) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    // Launch immediately when user explicitly hits Replay or freshly enables,
    // otherwise wait a brief moment on mount for smooth visual entrance
    if (replaySignal > 0) {
      startFlight();
    } else {
      scheduleNextFlight(INITIAL_DELAY_MS);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      if (nextFlightTimer !== null) window.clearTimeout(nextFlightTimer);
      window.removeEventListener("resize", updateSize);
      themeObserver.disconnect();
      particles = [];
      clearCanvas();
      rig.style.opacity = "0";
    };
  }, [enabled, shouldReduceMotion, replaySignal]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <div
      className="fixed inset-0 z-[35] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Inline keyframes for lightweight galloping reindeer & fluttering scarf */}
      <style>{`
        @keyframes sleigh-leg-front {
          0%, 100% { transform: rotate(-28deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes sleigh-leg-back {
          0%, 100% { transform: rotate(24deg); }
          50% { transform: rotate(-26deg); }
        }
        @keyframes sleigh-deer-bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4.5px); }
        }
        @keyframes sleigh-scarf {
          0%, 100% { transform: rotate(-4deg) scaleX(1); }
          50% { transform: rotate(6deg) scaleX(0.92); }
        }
        @keyframes rudolph-nose-glow {
          0%, 100% { opacity: 0.78; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.25); }
        }
      `}</style>

      {/* Trail particle canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {/* GPU-driven Santa + Sleigh + 3 Reindeer rig */}
      <div
        ref={rigRef}
        className="fixed top-0 left-0 will-change-transform opacity-0 origin-left"
        style={{
          width: `${RIG_WIDTH}px`,
          height: `${RIG_HEIGHT}px`,
          transform: `translate3d(${-RIG_WIDTH - 40}px, -200px, 0)`,
        }}
      >
        <svg
          width={RIG_WIDTH}
          height={RIG_HEIGHT}
          viewBox="0 0 340 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
        >
          {/* Reins connecting sleigh to all 3 reindeer */}
          <path
            d="M116 56 Q142 64 166 54 Q196 58 228 50 Q262 56 292 48"
            className="stroke-[#B9823F] dark:stroke-[#E2B165]"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M118 62 Q150 70 176 61 Q208 66 238 56 Q270 61 298 53"
            className="stroke-[#B9823F]/70 dark:stroke-[#E2B165]/65"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* ── Gift Sack & Packages ── */}
          <path
            d="M36 52 C28 36 44 26 56 36 C64 42 62 58 54 62 L38 62 Z"
            className="fill-[#7A5338] dark:fill-[#8C6244]"
          />
          <rect x="48" y="42" width="12" height="12" rx="2" className="fill-[#2E9E68]" />
          <path d="M54 42 V54 M48 48 H60" stroke="#E2B165" strokeWidth="1.5" />
          <rect x="60" y="46" width="10" height="10" rx="1.5" className="fill-[#E2B165]" />
          <path d="M65 46 V56 M60 51 H70" stroke="#B63030" strokeWidth="1.2" />

          {/* ── Santa Claus ── */}
          <g>
            {/* Fluttering scarf tail */}
            <path
              d="M78 44 Q64 42 54 49 Q62 51 74 47 Z"
              className="fill-[#D94B4B]"
              style={{
                transformBox: "fill-box",
                transformOrigin: "right center",
                animation: "sleigh-scarf 0.75s ease-in-out infinite",
              }}
            />
            {/* Coat torso */}
            <path
              d="M72 44 C72 39 88 39 92 48 L96 63 H70 Z"
              className="fill-[#C53030] dark:fill-[#D94B4B]"
            />
            {/* White coat trim */}
            <rect x="70" y="59" width="26" height="3.5" rx="1.75" fill="#F8F6F2" />
            {/* Arms holding reins */}
            <path
              d="M89 47 L112 55"
              className="stroke-[#C53030] dark:stroke-[#D94B4B]"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="113" cy="55" r="2.8" fill="#1F242B" />
            {/* Head */}
            <circle cx="84" cy="35" r="6.8" fill="#F3C9A5" />
            {/* Rosy cheek */}
            <circle cx="87.5" cy="35.8" r="1.4" fill="#E07A7A" opacity="0.55" />
            {/* Classic white beard */}
            <path
              d="M80 37 C82 46 92 46 92 38 C90 36 86 35.5 80 37 Z"
              fill="#FBF9F6"
            />
            {/* Hat */}
            <path
              d="M77 32 C76 22 88 18 93 26 C89 27 86 30 89 32 Z"
              className="fill-[#C53030] dark:fill-[#D94B4B]"
            />
            {/* Hat band */}
            <rect x="76.5" y="30" width="14.5" height="3.4" rx="1.7" fill="#FBF9F6" />
            {/* Hat pom-pom */}
            <circle cx="71" cy="28" r="2.6" fill="#FBF9F6" />
            <path
              d="M78 26 Q73 25 71 28"
              className="stroke-[#C53030] dark:stroke-[#D94B4B]"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>

          {/* ── Sculpted Sleigh Body ── */}
          {/* Main runner rail & curled scroll */}
          <path
            d="M22 82 H106 C118 82 124 76 123 68 C122 63 116 63 116 68"
            className="stroke-[#B9823F] dark:stroke-[#E2B165]"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Runner struts */}
          <path
            d="M44 74 V82 M84 74 V82"
            className="stroke-[#B9823F] dark:stroke-[#E2B165]"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Crimson body shell */}
          <path
            d="M26 54 C24 68 32 76 52 76 H96 C108 76 116 68 118 54 C112 52 104 54 98 60 H68 C54 60 44 50 26 54 Z"
            className="fill-[#9E2626] dark:fill-[#BE3131]"
          />
          {/* Burnished gold rim trim */}
          <path
            d="M26 54 C44 50 54 60 68 60 H98 C104 54 112 52 118 54"
            className="stroke-[#D6A15C] dark:stroke-[#F0C87E]"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Decorative side curl */}
          <path
            d="M46 68 C54 71 64 71 74 68"
            className="stroke-[#E2B165]/75"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* ── 3 Galloping Reindeer Team ── */}
          {[
            { x: 146, y: 40, delay: "0s", isLead: false },
            { x: 208, y: 36, delay: "0.18s", isLead: false },
            { x: 270, y: 32, delay: "0.34s", isLead: true },
          ].map((deer, idx) => (
            <g
              key={idx}
              transform={`translate(${deer.x}, ${deer.y})`}
            >
              <g
                style={{
                  animation: `sleigh-deer-bob 0.68s ease-in-out infinite`,
                  animationDelay: deer.delay,
                }}
              >
                {/* Back legs */}
                <g
                  style={{
                    transformOrigin: "10px 26px",
                    animation: `sleigh-leg-back 0.68s ease-in-out infinite`,
                    animationDelay: deer.delay,
                  }}
                >
                  <path
                    d="M10 26 L4 38 L0 41"
                    className="stroke-[#5B402D] dark:stroke-[#B58963]"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <g
                  style={{
                    transformOrigin: "14px 26px",
                    animation: `sleigh-leg-front 0.68s ease-in-out infinite`,
                    animationDelay: deer.delay,
                  }}
                >
                  <path
                    d="M14 26 L10 38 L7 42"
                    className="stroke-[#4A3222] dark:stroke-[#9A714E]"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Front legs */}
                <g
                  style={{
                    transformOrigin: "30px 24px",
                    animation: `sleigh-leg-front 0.68s ease-in-out infinite`,
                    animationDelay: deer.delay,
                  }}
                >
                  <path
                    d="M30 24 L37 35 L42 36"
                    className="stroke-[#5B402D] dark:stroke-[#B58963]"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <g
                  style={{
                    transformOrigin: "26px 24px",
                    animation: `sleigh-leg-back 0.68s ease-in-out infinite`,
                    animationDelay: deer.delay,
                  }}
                >
                  <path
                    d="M26 24 L32 36 L36 39"
                    className="stroke-[#4A3222] dark:stroke-[#9A714E]"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Tail */}
                <path
                  d="M4 22 L0 19"
                  className="stroke-[#F5EFE6]"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Torso */}
                <ellipse
                  cx="20"
                  cy="22"
                  rx="15"
                  ry="6.5"
                  className="fill-[#6E4D36] dark:fill-[#C2956C]"
                />
                {/* Cream chest highlight */}
                <path
                  d="M27 17 C33 18 35 23 30 26"
                  fill="none"
                  className="stroke-[#E9D7C0]/60 dark:stroke-[#F7EFE3]/45"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Neck & Head */}
                <path
                  d="M28 19 L36 8 L45 10 C47 11 46 14 43 14 L38 14 L33 23 Z"
                  className="fill-[#6E4D36] dark:fill-[#C2956C]"
                />
                {/* Ear */}
                <path
                  d="M35 8 L32 4 L36 7"
                  className="fill-[#5B402D] dark:fill-[#A97F58]"
                />
                {/* Antlers */}
                <path
                  d="M37 8 L34 1 M35.5 4.5 L39 2 M38 8 L41 2"
                  className="stroke-[#4A3222] dark:stroke-[#E8D5BC]"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Harness collar + tiny brass bell */}
                <path
                  d="M26 16 L32 23"
                  className="stroke-[#C53030] dark:stroke-[#D94B4B]"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="31.5" cy="24" r="1.8" className="fill-[#E2B165]" />

                {/* Eye */}
                <circle cx="40.5" cy="10.2" r="0.9" fill="#18181B" />

                {/* Rudolph's glowing red nose vs classic dark nose */}
                {deer.isLead ? (
                  <g
                    style={{
                      transformOrigin: "45.5px 11.8px",
                      animation: "rudolph-nose-glow 1.2s ease-in-out infinite",
                    }}
                  >
                    <circle cx="45.5" cy="11.8" r="5" fill="#EF4444" opacity="0.28" />
                    <circle cx="45.5" cy="11.8" r="2.2" fill="#EF4444" />
                    <circle cx="45" cy="11.2" r="0.7" fill="#FEE2E2" />
                  </g>
                ) : (
                  <circle cx="45.5" cy="11.8" r="1.4" fill="#1F242B" />
                )}
              </g>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
