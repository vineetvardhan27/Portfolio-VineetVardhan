"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  GitCommitHorizontal,
  Smartphone,
  Check,
  Database,
  CreditCard,
  Globe,
  Layout,
  RotateCw,
  ArrowRight,
  BedDouble,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.75,
};

/* ═════════════════════════════════════════════════════
   CARD 01: Direct Partner vs Agency Telephone Game
   Animated hop-latency flow proving why direct access wins
   ═════════════════════════════════════════════════════ */
function PrincipalAccessCard({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [mode, setMode] = useState<"direct" | "agency">("direct");
  const [userClicked, setUserClicked] = useState(false);

  // Calmly cycle between modes while in view until user takes manual control
  useEffect(() => {
    if (!isInView || shouldReduceMotion || userClicked) return;
    const timer = window.setInterval(() => {
      setMode((prev) => (prev === "direct" ? "agency" : "direct"));
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isInView, shouldReduceMotion, userClicked]);

  const isDirect = mode === "direct";

  return (
    <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-black/[0.07] dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-accent tabular-nums">01</span>
            <span className="text-xs text-text-muted">Operating architecture</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Direct partner</span>
          </div>
        </div>

        <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
          Direct engineer access without telephone games
        </h3>

        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          Every feature request, architecture tradeoff, and production fix moves straight between you and the person writing the code.
        </p>

        {/* Interactive Signal Comparison Box */}
        <div className="mt-6 p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] space-y-4">
          {/* Header + Apple Segmented Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-text-muted">
              Communication path
            </span>

            <div className="grid grid-cols-2 p-1 rounded-lg bg-[#EAEAE6] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: isDirect ? "0%" : "100%" }}
                transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/2)] rounded-md bg-white dark:bg-[#1C1C20] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              />
              <button
                type="button"
                onClick={() => {
                  setUserClicked(true);
                  setMode("direct");
                }}
                className={`relative px-3 py-1 rounded-md text-xs cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                  isDirect
                    ? "text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Solo engineer
              </button>
              <button
                type="button"
                onClick={() => {
                  setUserClicked(true);
                  setMode("agency");
                }}
                className={`relative px-3 py-1 rounded-md text-xs cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                  !isDirect
                    ? "text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Agency chain
              </button>
            </div>
          </div>

          {/* Moving Hop Visualization */}
          <div className="rounded-xl p-3.5 bg-white dark:bg-[#121215] border border-black/[0.07] dark:border-white/[0.08] space-y-3 min-h-[108px]">
            {isDirect ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#F7F7F5] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-xs font-medium text-text-primary shrink-0">
                    You
                  </div>

                  {/* Direct Traveling Signal Pulse */}
                  <div className="flex-1 h-[2px] bg-emerald-500/20 relative overflow-hidden rounded-full">
                    {isInView && !shouldReduceMotion && (
                      <motion.div
                        animate={{ x: ["-20%", "120%"] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute inset-y-0 w-10 bg-emerald-500 rounded-full"
                      />
                    )}
                  </div>

                  <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                    Vineet (Lead Dev)
                  </div>

                  <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-md text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 tabular-nums shrink-0">
                    1 hop · &lt; 24h
                  </span>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  Direct WhatsApp voice notes, rapid pull requests, and fixes shipped the same day without sprint gatekeepers.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-1.5">
                  {[
                    { label: "You", delay: false },
                    { label: "Rep", delay: true },
                    { label: "PM", delay: true },
                    { label: "Junior", delay: false },
                  ].map((hop, idx) => (
                    <React.Fragment key={hop.label}>
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.06, ease: APPLE_EASE }}
                        className={`px-2 py-1.5 rounded-lg border text-xs shrink-0 ${
                          hop.delay
                            ? "bg-red-500/10 border-red-500/25 text-red-600 dark:text-red-400 line-through"
                            : "bg-[#F7F7F5] dark:bg-white/[0.04] border-black/[0.06] dark:border-white/[0.08] text-text-primary font-medium"
                        }`}
                      >
                        {hop.label}
                      </motion.div>
                      {idx < 3 && (
                        <div className="flex-1 h-[2px] bg-red-500/20 relative overflow-hidden rounded-full">
                          {isInView && !shouldReduceMotion && (
                            <motion.div
                              animate={{ x: ["-40%", "140%"] }}
                              transition={{
                                duration: 2.6,
                                delay: idx * 0.45,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              className="absolute inset-y-0 w-4 bg-red-500/70 rounded-full"
                            />
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  ))}

                  <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-md text-xs font-medium text-red-600 dark:text-red-400 bg-red-500/10 tabular-nums shrink-0">
                    3 relays · Days lost
                  </span>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  Requirements get diluted across account managers, extra billing layers, and weekly ticket queues.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
        <span>Response SLA: Under 24 hours</span>
        <span className="text-text-primary font-medium">Direct WhatsApp &amp; GitHub</span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   CARD 02: Continuous Week-One Staging Pipeline
   Animated commit -> edge deploy -> mobile verify cascade
   ═════════════════════════════════════════════════════ */
function StagingPipelineCard({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [stage, setStage] = useState<number>(3);
  const [manualTrigger, setManualTrigger] = useState<number>(0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setStage(3);
      return;
    }

    let t1: number, t2: number, t3: number;
    const play = () => {
      setStage(0);
      t1 = window.setTimeout(() => setStage(1), 450);
      t2 = window.setTimeout(() => setStage(2), 1400);
      t3 = window.setTimeout(() => setStage(3), 2350);
    };
    play();
    const interval = window.setInterval(play, 6000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearInterval(interval);
    };
  }, [isInView, shouldReduceMotion, manualTrigger]);

  const builds = ["hero-booking", "room-matrix", "pos-receipt"];
  const activeCommit = builds[manualTrigger % builds.length];

  return (
    <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-black/[0.07] dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-accent tabular-nums">02</span>
            <span className="text-xs text-text-muted">Delivery pipeline</span>
          </div>
          <button
            type="button"
            onClick={() => setManualTrigger((c) => c + 1)}
            className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-md px-2 py-1 bg-[#F7F7F5] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08]"
          >
            <RotateCw size={12} strokeWidth={1.6} className="text-accent" />
            <span>Push preview</span>
          </button>
        </div>

        <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
          Live staging previews from week one
        </h3>

        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          Every feature ships directly to a real preview link so you test booking flows on your phone as they are coded.
        </p>

        {/* Push -> Build -> Live Phone Verify Pipeline */}
        <div className="mt-6 p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] space-y-3">
          {/* Top Commit Row */}
          <div className="flex items-center justify-between text-xs pb-2 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="flex items-center gap-1.5 text-text-primary font-medium truncate">
              <GitCommitHorizontal size={14} strokeWidth={1.7} className="text-accent shrink-0" />
              <span className="truncate">feat/{activeCommit}</span>
            </span>
            <span className="text-text-muted tabular-nums shrink-0">38ms edge</span>
          </div>

          {/* 3-Step Horizontal Animated Pipeline */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { stepNum: 1, title: "Push", sub: "Git main" },
              { stepNum: 2, title: "Build", sub: "38ms edge" },
              { stepNum: 3, title: "Ready", sub: "Live URL" },
            ].map((node) => {
              const reached = stage >= node.stepNum;
              return (
                <motion.div
                  key={node.title}
                  animate={{
                    borderColor: reached
                      ? "rgba(16, 185, 129, 0.35)"
                      : "rgba(120, 120, 130, 0.2)",
                    opacity: reached ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.25, ease: APPLE_EASE }}
                  className="p-2.5 rounded-lg bg-white dark:bg-[#121215] border space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-text-primary truncate">
                      {node.title}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        reached ? "bg-emerald-500" : "bg-black/20 dark:bg-white/20"
                      }`}
                    />
                  </div>
                  <div className="text-xs text-text-muted truncate">{node.sub}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Live URL Result Bar */}
          <motion.div
            animate={{ opacity: stage >= 3 ? 1 : 0.6 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white dark:bg-[#121215] border border-black/[0.06] dark:border-white/[0.08] text-xs"
          >
            <span className="flex items-center gap-2 text-text-primary truncate">
              <Smartphone size={13} strokeWidth={1.6} className="text-emerald-500 shrink-0" />
              <span className="truncate">staging.grovepms.me</span>
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium shrink-0">
              iOS verified
            </span>
          </motion.div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
        <span>Cadence: Daily deploys</span>
        <span className="text-accent font-medium">Zero development blackouts</span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   CARD 03: Full-Stack Ownership from Schema to Edge
   Interactive request trace flowing across all 4 layers
   ═════════════════════════════════════════════════════ */
function FullStackOwnershipCard({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [userSelected, setUserSelected] = useState(false);

  const layers = [
    {
      title: "Next.js 14 interface",
      detail: "App Router, fast SSR & responsive mobile views",
      icon: Layout,
    },
    {
      title: "Stripe & Razorpay webhooks",
      detail: "Verified signatures & idempotent deposit tracking",
      icon: CreditCard,
    },
    {
      title: "PostgreSQL RLS schema",
      detail: "Multi-tenant hotel isolation & automated backups",
      icon: Database,
    },
    {
      title: "Global edge & Schema SEO",
      detail: "SSL routing, CDN cache & Hotel JSON-LD markup",
      icon: Globe,
    },
  ];

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userSelected) return;
    const interval = window.setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % layers.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [isInView, shouldReduceMotion, userSelected, layers.length]);

  return (
    <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-black/[0.07] dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-accent tabular-nums">03</span>
            <span className="text-xs text-text-muted">Full-stack accountability</span>
          </div>
          <span className="text-xs text-text-muted">Single owner</span>
        </div>

        <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
          From database schema to edge delivery
        </h3>

        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          No blaming frontend contractors or separate backend agencies. One engineer designs and verifies the complete request path end-to-end.
        </p>

        {/* Interactive Tracing Stack Diagram */}
        <div className="mt-6 p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] space-y-2">
          {layers.map((layer, idx) => {
            const isSelected = activeLayer === idx;
            const Icon = layer.icon;
            return (
              <button
                key={layer.title}
                type="button"
                onClick={() => {
                  setUserSelected(true);
                  setActiveLayer(idx);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-[background-color,border-color] duration-200 ${
                  isSelected
                    ? "bg-white dark:bg-[#141418] border-[#B9823F]/60 dark:border-[#C99552]/55 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                    : "bg-white/60 dark:bg-[#121215]/60 border-black/[0.05] dark:border-white/[0.06] hover:bg-white dark:hover:bg-[#121215]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isSelected
                        ? "bg-[#B9823F]/15 dark:bg-[#C99552]/20 text-accent"
                        : "bg-black/[0.04] dark:bg-white/[0.05] text-text-muted"
                    }`}
                  >
                    <Icon size={14} strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-text-primary truncate">
                      {layer.title}
                    </div>
                    <div className="text-xs text-text-muted truncate">
                      {layer.detail}
                    </div>
                  </div>
                </div>

                <span
                  className={`text-xs font-medium shrink-0 transition-opacity duration-200 ${
                    isSelected ? "text-accent opacity-100" : "text-text-muted opacity-40"
                  }`}
                >
                  Owned
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
        <span>Coverage: 100% in-house</span>
        <span className="text-text-primary font-medium">Zero subcontracting</span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   CARD 04: Hospitality Domain Engineering
   Shows how hospitality workflows differ from generic templates
   ═════════════════════════════════════════════════════ */
function HospitalityDomainCard({
  isInView,
  shouldReduceMotion,
}: {
  isInView: boolean;
  shouldReduceMotion: boolean;
}) {
  const [focusWorkflow, setFocusWorkflow] = useState<"hotel" | "generic">("hotel");
  const [userPicked, setUserPicked] = useState(false);

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userPicked) return;
    const t = window.setInterval(() => {
      setFocusWorkflow((prev) => (prev === "hotel" ? "generic" : "hotel"));
    }, 5400);
    return () => window.clearInterval(t);
  }, [isInView, shouldReduceMotion, userPicked]);

  const isHotel = focusWorkflow === "hotel";

  const hotelSteps = [
    { icon: BedDouble, title: "Live room & night rates", state: "Synced inventory" },
    { icon: Clock, title: "Instant booking hold & WhatsApp alert", state: "< 2 mins flow" },
    { icon: ShieldCheck, title: "Automated 12% GST hotel folio", state: "0% OTA loss" },
  ];

  const genericSteps = [
    { icon: BedDouble, title: "Static contact form request", state: "Manual callbacks" },
    { icon: Clock, title: "Emails checked next morning", state: "Lost mobile guests" },
    { icon: ShieldCheck, title: "Manual Excel rate & GST entry", state: "18–25% OTA reliance" },
  ];

  const activeSteps = isHotel ? hotelSteps : genericSteps;

  return (
    <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#0E0E10] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-black/[0.07] dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium text-accent tabular-nums">04</span>
            <span className="text-xs text-text-muted">Hospitality focus</span>
          </div>
          <span className="text-xs text-accent font-medium">Hotel &amp; PMS proven</span>
        </div>

        <h3 className="text-xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
          Engineered specifically for hotel workflows
        </h3>

        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          Hotels are not generic e-commerce shops. Compare purpose-built booking systems against repurposed brochure sites.
        </p>

        {/* Interactive Workflow Comparison Box */}
        <div className="mt-6 p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#080809] border border-black/[0.07] dark:border-white/[0.08] space-y-3.5">
          {/* Toggle Switch */}
          <div className="grid grid-cols-2 p-1 rounded-lg bg-[#EAEAE6] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: isHotel ? "0%" : "100%" }}
              transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/2)] rounded-md bg-white dark:bg-[#1C1C20] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
            />
            <button
              type="button"
              onClick={() => {
                setUserPicked(true);
                setFocusWorkflow("hotel");
              }}
              className={`relative py-1 px-2 rounded-md text-xs cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                isHotel
                  ? "text-text-primary font-medium"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Hotel-native build
            </button>
            <button
              type="button"
              onClick={() => {
                setUserPicked(true);
                setFocusWorkflow("generic");
              }}
              className={`relative py-1 px-2 rounded-md text-xs cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                !isHotel
                  ? "text-text-primary font-medium"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Generic agency site
            </button>
          </div>

          {/* 3 Workflow Rows */}
          <div className="space-y-2">
            {activeSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={`${focusWorkflow}-${idx}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: shouldReduceMotion ? 0 : idx * 0.04,
                    ease: APPLE_EASE,
                  }}
                  className="p-3 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                        isHotel
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-black/[0.05] dark:bg-white/[0.06] text-text-muted"
                      }`}
                    >
                      <Icon size={13} strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-medium text-text-primary truncate">
                      {step.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-medium shrink-0 ${
                      isHotel
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-text-muted"
                    }`}
                  >
                    {step.state}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Specs */}
      <div className="pt-4 mt-6 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
        <span>Lighthouse 98+ · Sub-second load</span>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-sm"
        >
          <span>Discuss your build</span>
          <ArrowRight size={13} strokeWidth={1.75} />
        </a>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MAIN WHY WORK WITH ME SECTION
   ═════════════════════════════════════════════════════ */
export function WhyWorkWithMe() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="why-me"
      className="section-padding bg-black/[0.015] dark:bg-white/[0.012] border-t border-black/[0.06] dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: APPLE_EASE }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-medium text-accent mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>05 · Why work with me</span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[44px] font-semibold text-text-primary tracking-[-0.03em] leading-[1.08]">
            Senior engineering with direct accountability
          </h2>

          <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl font-normal">
            You partner directly with the engineer designing and shipping your software. No account managers, no junior subcontractors, and zero agency latency.
          </p>
        </motion.div>

        {/* Asymmetrical Kinetic Apple Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <PrincipalAccessCard
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <StagingPipelineCard
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <FullStackOwnershipCard
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
          <HospitalityDomainCard
            isInView={isInView}
            shouldReduceMotion={shouldReduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
