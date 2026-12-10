"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useSpring,
  useMotionValueEvent,
  useInView,
} from "framer-motion";
import {
  ArrowRight,
  Lock,
  Unlock,
  RotateCw,
  Check,
  MessageSquare,
  Utensils,
  Receipt,
  BedDouble,
  Search,
  Star,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

/* ═════════════════════════════════════════════════════
   APPLE-GRADE MOTION CONSTANTS
   ═════════════════════════════════════════════════════ */
const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.75,
};

/* ═════════════════════════════════════════════════════
   SHARED HELPER: Smooth Spring Odometer Number
   ═════════════════════════════════════════════════════ */
function RollingFigure({
  value,
  prefix = "",
  suffix = "",
  shouldReduceMotion,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  shouldReduceMotion: boolean;
}) {
  const spring = useSpring(value, {
    stiffness: 300,
    damping: 32,
    mass: 0.65,
    restDelta: 0.5,
  });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    spring.set(value);
    const settle = window.setTimeout(() => setDisplay(value), 420);
    return () => window.clearTimeout(settle);
  }, [value, spring, shouldReduceMotion]);

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplay(Math.abs(latest - value) < 1 ? value : Math.round(latest));
  });

  return (
    <span className="tabular-nums whitespace-nowrap">
      {prefix}
      {(shouldReduceMotion ? value : display).toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ═════════════════════════════════════════════════════
   MODULE 01: Direct Booking Revenue Router (Panorama)
   Visually explains OTA 22% commission loss vs 0% Direct
   ═════════════════════════════════════════════════════ */
function DirectBookingModule({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [routeMode, setRouteMode] = useState<"direct" | "ota">("direct");
  const [userInteracted, setUserInteracted] = useState(false);

  // Calm autonomous cycle to visually demonstrate both routes if user hasn't clicked yet
  useEffect(() => {
    if (!isInView || shouldReduceMotion || userInteracted) return;
    const timer = window.setInterval(() => {
      setRouteMode((prev) => (prev === "direct" ? "ota" : "direct"));
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isInView, shouldReduceMotion, userInteracted]);

  const handleSelectRoute = (mode: "direct" | "ota") => {
    setUserInteracted(true);
    setRouteMode(mode);
  };

  const isDirect = routeMode === "direct";
  const hotelNet = isDirect ? 10000 : 7800;
  const otaCut = isDirect ? 0 : 2200;

  return (
    <div className="lg:col-span-12 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Copy + Tactile Route Valve Switch */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-mono text-xs font-medium text-accent tabular-nums">
                01
              </span>
              <span className="text-xs font-mono text-text-muted">
                Hospitality &amp; direct booking systems
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-md text-accent bg-[#B9823F]/10 dark:bg-[#C99552]/15">
                Core focus
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
              Eliminate 22% OTA commission cuts on every stay
            </h3>

            <p className="mt-2.5 text-sm text-text-secondary leading-relaxed">
              Toggle the booking channel to watch how third-party aggregators siphon margin away from your property versus keeping 100% via direct website &amp; WhatsApp bookings.
            </p>
          </div>

          {/* Interactive Channel Switcher */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: isDirect ? "0%" : "100%" }}
                transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/2)] rounded-lg bg-white dark:bg-[#1C1C20] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              />
              <button
                type="button"
                onClick={() => handleSelectRoute("direct")}
                className={`relative py-2 px-3 rounded-lg text-xs font-medium cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                  isDirect
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Your direct site
              </button>
              <button
                type="button"
                onClick={() => handleSelectRoute("ota")}
                className={`relative py-2 px-3 rounded-lg text-xs font-medium cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                  !isDirect
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                OTA middleman
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="text-xs font-mono text-text-muted">
                Direct capture lift:{" "}
                <span className="text-text-primary font-medium whitespace-nowrap">
                  +₹2,200 / stay
                </span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-sm whitespace-nowrap"
              >
                <span>Quote booking engine</span>
                <ArrowRight size={13} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Moving Canvas: Revenue Flow Diagram */}
        <div className="lg:col-span-7 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] p-4 sm:p-6 space-y-5 overflow-hidden">
          {/* Flow Diagram Header */}
          <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="text-text-secondary flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isDirect ? "bg-emerald-500" : "bg-red-500"
                }`}
              />
              {isDirect
                ? "Direct booking route · Zero commission leak"
                : "OTA aggregator route · 22% fee siphoned"}
            </span>
            <span className="text-text-muted hidden sm:inline">Live flow simulation</span>
          </div>

          {/* 3-Node Horizontal Conveyor + Split Valve */}
          <div className="relative py-2">
            <div className="grid grid-cols-12 items-center gap-2">
              {/* Node 1: Guest Payment Source */}
              <div className="col-span-4 sm:col-span-3 p-3 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.09] text-center relative z-10">
                <div className="text-[11px] sm:text-xs font-mono text-text-muted">
                  Guest pays
                </div>
                <div className="text-sm sm:text-base font-mono font-medium text-text-primary mt-0.5 tabular-nums">
                  ₹10,000
                </div>
              </div>

              {/* Conduit 1 -> Splitter Valve -> Conduit 2 */}
              <div className="col-span-4 sm:col-span-6 relative h-16 flex items-center justify-center">
                {/* Main Horizontal Rail */}
                <div className="w-full h-[2px] bg-black/[0.08] dark:bg-white/[0.1] relative overflow-hidden rounded-full">
                  {isInView && !shouldReduceMotion && (
                    <motion.div
                      key={`packet-main-${routeMode}`}
                      initial={{ x: "-20%" }}
                      animate={{ x: "120%" }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className={`absolute top-1/2 -translate-y-1/2 w-10 h-1 rounded-full ${
                        isDirect ? "bg-emerald-500" : "bg-accent"
                      }`}
                    />
                  )}
                </div>

                {/* Mechanical Gate Valve at Center */}
                <motion.div
                  animate={{
                    borderColor: isDirect
                      ? "rgba(16, 185, 129, 0.45)"
                      : "rgba(239, 68, 68, 0.45)",
                  }}
                  transition={{ duration: 0.25 }}
                  className="absolute px-2.5 py-1 rounded-lg bg-white dark:bg-[#161619] border text-center shadow-2xs z-10"
                >
                  <div className="text-[11px] font-mono font-medium text-text-primary whitespace-nowrap">
                    {isDirect ? "0% Toll" : "22% Split"}
                  </div>
                </motion.div>

                {/* Downward Siphon Branch Indicator when OTA Mode Active */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isDirect ? 0.12 : 1,
                    scaleY: isDirect ? 0.45 : 1,
                  }}
                  transition={APPLE_SPRING}
                  style={{ transformOrigin: "top" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[2px] h-8 bg-red-500/60"
                >
                  {!isDirect && isInView && !shouldReduceMotion && (
                    <motion.div
                      animate={{ y: [0, 26], opacity: [1, 0] }}
                      transition={{
                        duration: 1.05,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-1.5 h-1.5 rounded-full bg-red-500 -ml-[2px]"
                    />
                  )}
                </motion.div>
              </div>

              {/* Node 3: Hotel Property Bank Account */}
              <motion.div
                animate={{
                  borderColor: isDirect
                    ? "rgba(16, 185, 129, 0.35)"
                    : "rgba(120, 120, 130, 0.25)",
                }}
                transition={{ duration: 0.3 }}
                className="col-span-4 sm:col-span-3 p-3 rounded-xl bg-white dark:bg-[#121215] border text-center relative z-10"
              >
                <div className="text-[11px] sm:text-xs font-mono text-text-muted">
                  Hotel keeps
                </div>
                <div
                  className={`text-sm sm:text-base font-mono font-medium mt-0.5 transition-colors duration-200 ${
                    isDirect
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-text-primary"
                  }`}
                >
                  <RollingFigure
                    value={hotelNet}
                    prefix="₹"
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>
              </motion.div>
            </div>

            {/* Bottom Branch Row: Either OTA Drain Box OR Direct WhatsApp Lead Card */}
            <div className="mt-4 pt-3 flex items-center justify-between gap-3 rounded-xl px-4 py-3 bg-white dark:bg-[#121215] border border-black/[0.07] dark:border-white/[0.08]">
              {isDirect ? (
                <>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <MessageSquare size={14} strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-text-primary truncate">
                        Instant WhatsApp reservation synced
                      </div>
                      <div className="text-xs text-text-muted truncate">
                        Direct Razorpay confirmation · Guest phone captured
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 shrink-0 tabular-nums">
                    +₹2,200 saved
                  </span>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                      <span className="font-mono text-xs font-medium">%</span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-text-primary truncate">
                        Lost to OTA marketplace fees
                      </div>
                      <div className="text-xs text-text-muted truncate">
                        Guest owns OTA account instead of your hotel CRM
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-medium text-red-500 dark:text-red-400 shrink-0 tabular-nums">
                    -<RollingFigure value={otaCut} prefix="₹" shouldReduceMotion={shouldReduceMotion} /> lost
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MODULE 02: Custom PMS Synchronized Domino Cascade
   Shows 1 action rippling through Rooms -> Kitchen POS -> GST
   ═════════════════════════════════════════════════════ */
function PMSDominoModule({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  // Step 0: Resting, Step 1: Room 102 Check-in, Step 2: Kitchen POS added, Step 3: Auto GST Invoice finalized
  const [step, setStep] = useState<number>(3);
  const [cycleKey, setCycleKey] = useState<number>(0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setStep(3);
      return;
    }

    // Run clean 3-stage domino sequence every 6 seconds
    let t1: number, t2: number, t3: number;
    const runSequence = () => {
      setStep(0);
      t1 = window.setTimeout(() => setStep(1), 500);
      t2 = window.setTimeout(() => setStep(2), 1600);
      t3 = window.setTimeout(() => setStep(3), 2700);
    };

    runSequence();
    const loop = window.setInterval(runSequence, 6200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearInterval(loop);
    };
  }, [isInView, shouldReduceMotion, cycleKey]);

  const billedAmount = step === 0 ? 0 : step === 1 ? 4800 : step === 2 ? 6250 : 7000;

  return (
    <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between space-y-6">
      {/* Header + Interactive Trigger */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-lg">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="font-mono text-xs font-medium text-accent tabular-nums">
              02
            </span>
            <span className="text-xs font-mono text-text-muted">
              Custom PMS &amp; hotel operations
            </span>
          </div>
          <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
            Check-in, dining POS, and GST billing move together
          </h3>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed">
            When a guest checks into Room 102, your room grid, restaurant orders, and tax invoices sync automatically without spreadsheet reconciliations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCycleKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2F2EF] dark:bg-white/[0.05] hover:bg-[#E7E7E2] dark:hover:bg-white/[0.09] border border-black/[0.07] dark:border-white/[0.08] text-xs font-mono text-text-primary cursor-pointer transition-colors duration-150 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <RotateCw size={12} strokeWidth={1.75} className="text-accent" />
          <span>Simulate check-in</span>
        </button>
      </div>

      {/* Synchronized 3-Stage Domino Visual */}
      <div className="rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] p-4 sm:p-5 space-y-4">
        {/* Top Choreography Step Indicator Rail */}
        <div className="grid grid-cols-3 sm:flex items-center justify-between gap-2 text-[11px] sm:text-xs font-mono">
          {[
            { num: 1, label: "1. Rm 102 Check-in", short: "1. Check-in" },
            { num: 2, label: "2. Kitchen POS Sync", short: "2. POS Sync" },
            { num: 3, label: "3. Auto GST Ready", short: "3. GST Bill" },
          ].map((item, idx) => {
            const active = step >= item.num;
            return (
              <React.Fragment key={item.num}>
                <div
                  className={`flex items-center gap-1.5 min-w-0 transition-colors duration-200 ${
                    active ? "text-text-primary font-medium" : "text-text-muted"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-200 ${
                      active ? "bg-emerald-500" : "bg-black/15 dark:bg-white/15"
                    }`}
                  />
                  <span className="hidden sm:inline truncate">{item.label}</span>
                  <span className="sm:hidden truncate">{item.short}</span>
                </div>
                {idx < 2 && (
                  <div className="hidden sm:block flex-1 h-[1px] bg-black/[0.08] dark:bg-white/[0.08] relative overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: step > item.num ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: APPLE_EASE }}
                      style={{ transformOrigin: "left" }}
                      className="absolute inset-0 bg-emerald-500"
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 3 Interlocking Sub-Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Sub-Panel A: Visual Room Matrix */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.07] dark:border-white/[0.08] space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1.5">
                <BedDouble size={13} strokeWidth={1.6} />
                Room grid
              </span>
              <span>Live</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: "101", occupied: true },
                { id: "102", occupied: step >= 1, highlight: true },
                { id: "103", occupied: false },
                { id: "104", occupied: true },
              ].map((r) => (
                <motion.div
                  key={r.id}
                  animate={
                    r.highlight
                      ? {
                          borderColor:
                            step >= 1
                              ? "rgba(16, 185, 129, 0.5)"
                              : "rgba(185, 130, 63, 0.35)",
                        }
                      : undefined
                  }
                  className={`px-2 py-1.5 rounded-lg border text-xs font-mono flex items-center justify-between ${
                    r.highlight && step >= 1
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : r.occupied
                      ? "bg-[#F7F7F5] dark:bg-white/[0.03] border-black/[0.06] dark:border-white/[0.07] text-text-secondary"
                      : "bg-[#F7F7F5] dark:bg-white/[0.02] border-black/[0.05] dark:border-white/[0.05] text-text-muted"
                  }`}
                >
                  <span className="tabular-nums">{r.id}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      r.occupied ? "bg-emerald-500" : "bg-accent"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sub-Panel B: Kitchen & Room Service POS */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.07] dark:border-white/[0.08] flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1.5 min-w-0 truncate">
                <Utensils size={13} strokeWidth={1.6} className="shrink-0" />
                <span className="truncate">Kitchen POS</span>
              </span>
              <span className="shrink-0 tabular-nums">102</span>
            </div>

            <div className="space-y-1.5 text-xs">
              <motion.div
                animate={{ opacity: step >= 1 ? 1 : 0.35, y: step >= 1 ? 0 : 4 }}
                transition={{ duration: 0.25, ease: APPLE_EASE }}
                className="flex items-center justify-between font-mono text-text-secondary"
              >
                <span>Suite night</span>
                <span className="tabular-nums">₹4,800</span>
              </motion.div>
              <motion.div
                animate={{
                  opacity: step >= 2 ? 1 : 0.2,
                  x: step >= 2 ? 0 : -6,
                }}
                transition={{ duration: 0.3, ease: APPLE_EASE }}
                className="flex items-center justify-between font-mono text-emerald-600 dark:text-emerald-400"
              >
                <span>+ Dining tray</span>
                <span className="tabular-nums">₹1,450</span>
              </motion.div>
            </div>
          </div>

          {/* Sub-Panel C: Automated GST Folio */}
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.07] dark:border-white/[0.08] flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1.5">
                <Receipt size={13} strokeWidth={1.6} />
                Tax invoice
              </span>
              <motion.span
                animate={{ opacity: step >= 3 ? 1 : 0.3 }}
                className="text-accent"
              >
                12% GST
              </motion.span>
            </div>

            <div>
              <div className="text-xs text-text-muted font-mono">Folio total</div>
              <div className="text-base font-mono font-medium text-text-primary mt-0.5">
                <RollingFigure
                  value={billedAmount}
                  prefix="₹"
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MODULE 03: Sub-Second Speed & Search Elevation
   Live speed benchmark + Google Rich Result lift
   ═════════════════════════════════════════════════════ */
function SpeedSeoModule({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [raceRun, setRaceRun] = useState(1);
  const [winnerSettled, setWinnerSettled] = useState(true);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setWinnerSettled(true);
      return;
    }

    setWinnerSettled(false);
    const t = window.setTimeout(() => setWinnerSettled(true), 780);
    return () => window.clearTimeout(t);
  }, [isInView, shouldReduceMotion, raceRun]);

  return (
    <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="font-mono text-xs font-medium text-accent tabular-nums">
              03
            </span>
            <span className="text-xs font-mono text-text-muted">
              Speed &amp; Google SEO
            </span>
          </div>
          <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
            Sub-second speed lifts your Google rank
          </h3>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed">
            Server-rendered Next.js pages load before bloated builders finish downloading, pairing Core Web Vitals speed with rich Hotel JSON-LD markup.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRaceRun((r) => r + 1)}
          aria-label="Replay speed test"
          className="p-2 rounded-lg bg-[#F2F2EF] dark:bg-white/[0.05] hover:bg-[#E7E7E2] dark:hover:bg-white/[0.09] border border-black/[0.07] dark:border-white/[0.08] text-text-secondary hover:text-text-primary cursor-pointer transition-colors duration-150 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <RotateCw size={14} strokeWidth={1.6} />
        </button>
      </div>

      {/* Live Dual Benchmark Tracks */}
      <div className="rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] p-4 space-y-4">
        <div className="space-y-3">
          {/* Next.js Site Track */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-text-primary font-medium">Next.js Direct Build</span>
              <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                0.68s · 99 score
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
              <motion.div
                key={`fast-${raceRun}`}
                initial={{ width: shouldReduceMotion ? "100%" : "0%" }}
                animate={isInView ? { width: "100%" } : undefined}
                transition={{ duration: shouldReduceMotion ? 0 : 0.68, ease: APPLE_EASE }}
                className="h-full rounded-full bg-emerald-500"
              />
            </div>
          </div>

          {/* Heavy Template Track */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-text-muted">Generic bloated site</span>
              <span className="text-text-muted tabular-nums">3.80s load</span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
              <motion.div
                key={`slow-${raceRun}`}
                initial={{ width: shouldReduceMotion ? "42%" : "0%" }}
                animate={isInView ? { width: "42%" } : undefined}
                transition={{ duration: shouldReduceMotion ? 0 : 2.8, ease: "linear" }}
                className="h-full rounded-full bg-black/25 dark:bg-white/25"
              />
            </div>
          </div>
        </div>

        {/* Google Schema Result Card Rising into #1 Slot */}
        <motion.div
          animate={{
            y: winnerSettled ? 0 : 6,
            borderColor: winnerSettled
              ? "rgba(16, 185, 129, 0.35)"
              : "rgba(0, 0, 0, 0.08)",
          }}
          transition={APPLE_SPRING}
          className="p-3 rounded-xl bg-white dark:bg-[#121215] border space-y-1.5"
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-text-muted flex items-center gap-1.5">
              <Search size={12} strokeWidth={1.6} />
              Google Hotel Schema
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
              Rank #1 Direct
            </span>
          </div>
          <div className="text-xs font-medium text-text-primary truncate">
            Hotel Greenery View · Official Booking Site
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
            <span className="flex items-center gap-1 text-accent">
              <Star size={11} className="fill-accent" />
              4.9
            </span>
            <span>·</span>
            <span>Rooms from ₹4,800</span>
            <span>·</span>
            <span className="text-emerald-600 dark:text-emerald-400">Free perks</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MODULE 04: Web Apps & Interactive RBAC Signal Hub
   Animated Keycard Token unlocking Postgres RLS nodes
   ═════════════════════════════════════════════════════ */
function RBACHubModule({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [role, setRole] = useState<"owner" | "staff" | "guest">("owner");
  const [userClicked, setUserClicked] = useState(false);

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userClicked) return;
    const sequence: Array<"owner" | "staff" | "guest"> = ["owner", "staff", "guest"];
    const interval = window.setInterval(() => {
      setRole((prev) => sequence[(sequence.indexOf(prev) + 1) % sequence.length]);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isInView, shouldReduceMotion, userClicked]);

  const roleMeta = {
    owner: {
      summary: "Owners view live revenue, staff activity, payouts, and guest bookings in real time.",
      nodes: [
        { name: "RevPAR & Bank Payouts", tech: "Stripe / Razorpay", allowed: true },
        { name: "Room Matrix & Check-ins", tech: "PostgreSQL RLS", allowed: true },
        { name: "Staff & Audit Permissions", tech: "Role Policies", allowed: true },
        { name: "Guest WhatsApp Webhook", tech: "Cloud API", allowed: true },
      ],
    },
    staff: {
      summary: "Front-desk staff manage room inventory and guest folios while owner financials stay isolated.",
      nodes: [
        { name: "RevPAR & Bank Payouts", tech: "RLS Restricted", allowed: false },
        { name: "Room Matrix & Check-ins", tech: "PostgreSQL RLS", allowed: true },
        { name: "POS & Desk Invoicing", tech: "Role Policies", allowed: true },
        { name: "Guest WhatsApp Webhook", tech: "Cloud API", allowed: true },
      ],
    },
    guest: {
      summary: "Guests access itineraries, room photos, and digital receipts without touching internal operations.",
      nodes: [
        { name: "RevPAR & Bank Payouts", tech: "RLS Restricted", allowed: false },
        { name: "Room Matrix & Check-ins", tech: "RLS Restricted", allowed: false },
        { name: "Digital Itinerary & Bill", tech: "Scoped Token", allowed: true },
        { name: "Guest WhatsApp Concierge", tech: "Cloud API", allowed: true },
      ],
    },
  };

  const current = roleMeta[role];
  const roleList = ["owner", "staff", "guest"] as const;

  return (
    <div className="lg:col-span-12 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Role Keycard Switcher */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="font-mono text-xs font-medium text-accent tabular-nums">
                04
              </span>
              <span className="text-xs font-mono text-text-muted">
                Interactive web apps &amp; SaaS
              </span>
            </div>
            <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
              Switch access tokens to see row-level data isolation
            </h3>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed min-h-[44px]">
              {current.summary}
            </p>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-3 p-1 rounded-xl bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: `${roleList.indexOf(role) * 100}%` }}
                transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-white dark:bg-[#1C1C20] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              />
              {roleList.map((r) => {
                const active = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setUserClicked(true);
                      setRole(r);
                    }}
                    className={`relative py-2 px-2 rounded-lg text-xs font-mono capitalize cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                      active
                        ? "text-text-primary font-medium"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-mono text-text-muted">
                Type-safe Next.js · PostgreSQL
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-sm"
              >
                <span>Plan web application</span>
                <ArrowRight size={13} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Animated Permission Node Grid */}
        <div className="lg:col-span-7 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pb-2.5 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="text-text-secondary capitalize">
              Active token: <span className="text-accent font-medium">{role}</span>
            </span>
            <span className="text-text-muted tabular-nums">
              {current.nodes.filter((n) => n.allowed).length} / 4 tables granted
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.nodes.map((node) => (
              <motion.div
                key={node.name}
                animate={{
                  opacity: node.allowed ? 1 : 0.48,
                  scale: node.allowed ? 1 : 0.985,
                  borderColor: node.allowed
                    ? "rgba(16, 185, 129, 0.35)"
                    : "rgba(120, 120, 130, 0.2)",
                }}
                transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                className="p-3.5 rounded-xl bg-white dark:bg-[#121215] border flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-text-primary truncate">
                    {node.name}
                  </div>
                  <div className="text-xs font-mono text-text-muted mt-0.5 truncate">
                    {node.tech}
                  </div>
                </div>

                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    node.allowed
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-black/[0.05] dark:bg-white/[0.06] text-text-muted"
                  }`}
                >
                  {node.allowed ? (
                    <Unlock size={13} strokeWidth={1.7} />
                  ) : (
                    <Lock size={13} strokeWidth={1.7} />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MAIN SERVICES COMPONENT
   ═════════════════════════════════════════════════════ */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-padding bg-[#F3F3F0]/40 dark:bg-[#080808]/40 border-t border-black/[0.06] dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: APPLE_EASE }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-accent mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>02 · Services &amp; expertise</span>
          </div>
          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[44px] font-semibold text-text-primary tracking-[-0.03em] leading-[1.08]">
            Specialized engineering for ambitious businesses
          </h2>
          <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl font-normal">
            See every system in motion: how direct booking routes revenue, how a custom PMS syncs operations, and why sub-second code outranks generic builders.
          </p>
        </motion.div>

        {/* 12-Column Asymmetric Kinetic Apple Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          <DirectBookingModule
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <PMSDominoModule
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <SpeedSeoModule
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <RBACHubModule
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
