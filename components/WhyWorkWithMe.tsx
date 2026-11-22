"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserCheck,
  GitBranch,
  Terminal,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ShieldAlert,
  Server,
  Zap,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function WhyWorkWithMe() {
  const [modelMode, setModelMode] = useState<"direct" | "agency">("direct");
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <section
      id="why-me"
      className="section-padding border-t border-border dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[12px] font-sans font-medium text-accent dark:text-[#E5A93C] mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-[#E5A93C]" />
            <span>05 · Why work with me</span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[46px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.04em] leading-[1.08] sm:leading-[1.05]">
            Senior engineering with direct accountability.
          </h2>

          <p className="mt-4 text-[16px] sm:text-[17.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.6] max-w-2xl font-normal">
            You partner directly with the engineer designing and coding your software. No account managers, no junior subcontractors, and zero agency bureaucracy.
          </p>
        </motion.div>

        {/* Asymmetrical Architectural Principles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch"
        >
          {/* ═══════════════════════════════════════════════
              CARD 1: Direct Principal Access vs Agency Model (Col-Span 7)
              ═══════════════════════════════════════════════ */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 rounded-2xl bg-card dark:bg-[#121318] border border-border dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-black/20 dark:hover:border-white/15 transition-colors duration-200"
          >
            <div>
              {/* Header: Numeral & Category */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">01</span>
                  <span className="text-xs font-mono text-text-muted">OPERATING ARCHITECTURE</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Direct Partner</span>
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Direct principal access without telephone games
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Every technical decision, design iteration, and architectural tradeoff is discussed directly with the engineer coding your application.
              </p>

              {/* Interactive Pipeline Toggle */}
              <div className="mt-6 p-4 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-text-muted">
                    COMMUNICATION TOPOLOGY
                  </span>

                  {/* Toggle Controls */}
                  <div className="flex items-center gap-1 p-0.5 rounded-lg bg-surface dark:bg-white/[0.04] border border-border/80 dark:border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setModelMode("direct")}
                      className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                        modelMode === "direct"
                          ? "bg-card dark:bg-[#1A1C24] text-text-primary shadow-2xs border border-border dark:border-white/10 font-semibold"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      Solo Engineer
                    </button>
                    <button
                      type="button"
                      onClick={() => setModelMode("agency")}
                      className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                        modelMode === "agency"
                          ? "bg-card dark:bg-[#1A1C24] text-text-primary shadow-2xs border border-border dark:border-white/10 font-semibold"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      Traditional Agency
                    </button>
                  </div>
                </div>

                {/* Animated Pipeline Diagram */}
                <AnimatePresence mode="wait">
                  {modelMode === "direct" ? (
                    <motion.div
                      key="direct"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                      transition={{ duration: 0.2 }}
                      className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 font-mono font-medium text-emerald-700 dark:text-emerald-300">
                          <span>You (Client)</span>
                          <span className="text-emerald-500">&larr;&rarr;</span>
                          <span>Vineet (Lead Engineer)</span>
                        </div>
                        <span className="text-[10.5px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          0 Middlemen
                        </span>
                      </div>
                      <p className="text-[11px] text-text-secondary leading-relaxed">
                        Direct WhatsApp voice notes, rapid 24h pull requests, and immediate production fixes without waiting for agency sprint meetings.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="agency"
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                      transition={{ duration: 0.2 }}
                      className="p-3 rounded-lg bg-red-500/10 border border-red-500/25 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 font-mono text-red-700 dark:text-red-300">
                          <span>You</span>
                          <span className="text-red-400">&rarr;</span>
                          <span className="line-through opacity-70">Account Rep</span>
                          <span className="text-red-400">&rarr;</span>
                          <span className="line-through opacity-70">PM</span>
                          <span className="text-red-400">&rarr;</span>
                          <span>Junior Dev</span>
                        </div>
                        <span className="text-[10.5px] font-mono text-red-600 dark:text-red-400 font-semibold">
                          3 Layers of Delay
                        </span>
                      </div>
                      <p className="text-[11px] text-text-secondary leading-relaxed">
                        Information gets diluted across management layers, hourly billing overhead increases, and actual software work is delayed.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Specs */}
            <div className="pt-4 mt-6 border-t border-border/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-mono text-text-muted">
              <span>RESPONSE SLA: &lt; 24 HOURS</span>
              <span className="text-text-primary font-medium">DIRECT WHATSAPP &amp; GITHUB</span>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════
              CARD 2: Continuous Live Staging Previews (Col-Span 5)
              ═══════════════════════════════════════════════ */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 rounded-2xl bg-card dark:bg-[#121318] border border-border dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-black/20 dark:hover:border-white/15 transition-colors duration-200"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">02</span>
                  <span className="text-xs font-mono text-text-muted">DELIVERY PIPELINE</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center">
                  <GitBranch size={14} />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Live staging links from week one
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Never wait weeks for a slide deck. Every feature is deployed to a live staging URL so you can test guest flows on your phone as they are coded.
              </p>

              {/* Terminal Staging Telemetry Box */}
              <div className="mt-6 p-3.5 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] font-mono text-xs space-y-2">
                <div className="flex items-center justify-between text-[11px] text-text-muted pb-1.5 border-b border-border/60 dark:border-white/[0.06]">
                  <span className="flex items-center gap-1.5 text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE STAGING DEPLOYMENT
                  </span>
                  <span>main @ 42403c0</span>
                </div>

                <div className="text-[11.5px] text-text-primary break-all">
                  https://staging.grovepms.me
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10.5px] text-text-secondary pt-1">
                  <div>
                    <span className="text-text-muted block">Cache State</span>
                    <span className="text-emerald-500 font-semibold">Edge HIT · 38ms</span>
                  </div>
                  <div>
                    <span className="text-text-muted block">Mobile Testing</span>
                    <span className="text-text-primary font-semibold">iOS &amp; Android verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Specs */}
            <div className="pt-4 mt-6 border-t border-border/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-mono text-text-muted">
              <span>CADENCE: DAILY DEPLOYS</span>
              <span className="text-accent font-medium">ZERO BLACKOUTS</span>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════
              CARD 3: Full-Stack Ownership: Schema to Deploy (Col-Span 6)
              ═══════════════════════════════════════════════ */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-6 rounded-2xl bg-card dark:bg-[#121318] border border-border dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-black/20 dark:hover:border-white/15 transition-colors duration-200"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">03</span>
                  <span className="text-xs font-mono text-text-muted">TECHNICAL OWNERSHIP</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center">
                  <Server size={14} />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Full-stack ownership from schema to edge
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Single-point accountability across your entire tech stack: responsive Next.js frontend, relational PostgreSQL modeling, Stripe &amp; Razorpay payment webhooks, and production DNS.
              </p>

              {/* Stack Architecture Matrix */}
              <div className="mt-6 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-[10px] text-text-muted block">Frontend Architecture</span>
                  <span className="text-text-primary font-medium">Next.js 14 App Router</span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-[10px] text-text-muted block">Database &amp; Auth</span>
                  <span className="text-text-primary font-medium">PostgreSQL / Supabase</span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-[10px] text-text-muted block">Payment Gateways</span>
                  <span className="text-text-primary font-medium">Stripe &amp; Razorpay API</span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-[10px] text-text-muted block">Search Optimization</span>
                  <span className="text-text-primary font-medium">Hotel Schema JSON-LD</span>
                </div>
              </div>
            </div>

            {/* Bottom Specs */}
            <div className="pt-4 mt-6 border-t border-border/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-mono text-text-muted">
              <span>COVERAGE: 100% IN-HOUSE</span>
              <span className="text-text-primary font-medium">ZERO SUBCONTRACTING</span>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════
              CARD 4: Hospitality & Business Domain Depth (Col-Span 6)
              ═══════════════════════════════════════════════ */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-6 rounded-2xl bg-card dark:bg-[#121318] border border-border dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-black/20 dark:hover:border-white/15 transition-colors duration-200"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">04</span>
                  <span className="text-xs font-mono text-text-muted">DOMAIN EXPERTISE</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center">
                  <Zap size={14} />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Engineered for hotel operational realities
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Unlike generalist agencies that treat hotels like generic e-commerce stores, every workflow is engineered around room rates, inventory holds, guest communication, and direct revenue capture.
              </p>

              {/* Verified Value Metrics Grid */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 text-center font-mono">
                <div className="p-3 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-xs text-text-muted block">OTA Loss</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">0%</span>
                  <span className="text-[10px] text-text-muted block mt-0.5">Zero cut</span>
                </div>
                <div className="p-3 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-xs text-text-muted block">Direct Leads</span>
                  <span className="text-sm font-bold text-accent">+38%</span>
                  <span className="text-[10px] text-text-muted block mt-0.5">WhatsApp sync</span>
                </div>
                <div className="p-3 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06]">
                  <span className="text-xs text-text-muted block">Lighthouse</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">98+</span>
                  <span className="text-[10px] text-text-muted block mt-0.5">Sub-second</span>
                </div>
              </div>
            </div>

            {/* Bottom Specs */}
            <div className="pt-4 mt-6 border-t border-border/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-mono text-text-muted">
              <span>SPECIALTY: HOSPITALITY TECH</span>
              <span className="text-accent font-medium">HOTEL &amp; PMS PROVEN</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
