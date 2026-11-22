"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitBranch,
  Server,
  Zap,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function WhyWorkWithMe() {
  const [modelMode, setModelMode] = useState<"direct" | "agency">("direct");
  const shouldReduceMotion = useReducedMotion();

  // Staggered entrance variants for all 4 cards (80-120ms stagger delay, 500-650ms duration)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: EASE_PREMIUM,
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  // Inherited child variants
  const childItemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: EASE_PREMIUM },
    },
  };

  const metricItemVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.35, ease: EASE_PREMIUM },
    },
  };

  const stackItems = [
    { label: "Frontend Architecture", value: "Next.js 14 App Router" },
    { label: "Database & Auth", value: "PostgreSQL / Supabase" },
    { label: "Payment Gateways", value: "Stripe & Razorpay API" },
    { label: "Search Optimization", value: "Hotel Schema JSON-LD" },
  ];

  const domainMetrics = [
    { label: "OTA Loss", value: "0%", accent: "text-emerald-600 dark:text-emerald-400", sub: "Zero cut" },
    { label: "Direct Leads", value: "+38%", accent: "text-accent", sub: "WhatsApp sync" },
    { label: "Lighthouse", value: "98+", accent: "text-emerald-600 dark:text-emerald-400", sub: "Sub-second" },
  ];

  return (
    <section
      id="why-me"
      className="section-padding border-t border-border dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_PREMIUM }}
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

        {/* Asymmetrical 4-Card Grid with Sequential Viewport Entrance */}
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
            variants={cardVariants}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    y: -4,
                    transition: { duration: 0.22, ease: EASE_PREMIUM },
                  }
            }
            className="lg:col-span-7 rounded-2xl bg-card dark:bg-[#121318] border border-border/80 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-accent/40 dark:hover:border-white/20 hover:shadow-lg dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-[border-color,background-color,box-shadow] duration-250 relative group overflow-hidden"
          >
            {/* Top Border Hairline Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/30 dark:via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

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

              {/* Interactive Pipeline Toggle with Smooth Sliding Indicator */}
              <div className="mt-6 p-4 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-text-muted">
                    COMMUNICATION TOPOLOGY
                  </span>

                  {/* Toggle Controls with Spring Pill */}
                  <div className="flex items-center gap-1 p-0.5 rounded-lg bg-surface dark:bg-white/[0.04] border border-border/80 dark:border-white/[0.06] relative">
                    <button
                      type="button"
                      onClick={() => setModelMode("direct")}
                      className={`relative px-2.5 py-1 rounded text-xs font-mono transition-colors duration-200 cursor-pointer z-10 ${
                        modelMode === "direct"
                          ? "text-text-primary font-semibold"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {modelMode === "direct" && (
                        <motion.div
                          layoutId="topologyTogglePill"
                          className="absolute inset-0 rounded bg-card dark:bg-[#1A1C24] border border-border dark:border-white/10 shadow-2xs -z-10"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      Solo Engineer
                    </button>
                    <button
                      type="button"
                      onClick={() => setModelMode("agency")}
                      className={`relative px-2.5 py-1 rounded text-xs font-mono transition-colors duration-200 cursor-pointer z-10 ${
                        modelMode === "agency"
                          ? "text-text-primary font-semibold"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {modelMode === "agency" && (
                        <motion.div
                          layoutId="topologyTogglePill"
                          className="absolute inset-0 rounded bg-card dark:bg-[#1A1C24] border border-border dark:border-white/10 shadow-2xs -z-10"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      Traditional Agency
                    </button>
                  </div>
                </div>

                {/* Animated Pipeline Diagram with Sequential Flow Stagger and Stable Height */}
                <div className="min-h-[88px] sm:min-h-[80px]">
                  <AnimatePresence mode="wait">
                    {modelMode === "direct" ? (
                      <motion.div
                        key="direct"
                        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                        transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                        className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 font-mono font-medium text-emerald-700 dark:text-emerald-300">
                            <span>You (Client)</span>
                            <motion.span
                              initial={{ scaleX: 0.5, opacity: 0 }}
                              animate={{ scaleX: 1, opacity: 1 }}
                              transition={{ duration: 0.25, delay: 0.06 }}
                              className="text-emerald-500 origin-center font-bold"
                            >
                              &larr;&rarr;
                            </motion.span>
                            <span>Vineet (Lead Engineer)</span>
                          </div>
                          <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.25, delay: 0.1 }}
                            className="text-[10.5px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30"
                          >
                            0 Middlemen
                          </motion.span>
                        </div>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.08 }}
                          className="text-[11px] text-text-secondary leading-relaxed"
                        >
                          Direct WhatsApp voice notes, rapid 24h pull requests, and immediate production fixes without waiting for agency sprint meetings.
                        </motion.p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="agency"
                        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                        transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                        className="p-3 rounded-lg bg-red-500/10 border border-red-500/25 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1.5 font-mono text-red-700 dark:text-red-300">
                            <motion.span
                              initial={{ opacity: 0, x: -3 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: 0.04 }}
                            >
                              You
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.15, delay: 0.08 }}
                              className="text-red-400"
                            >
                              &rarr;
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0, x: -3 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: 0.12 }}
                              className="line-through opacity-70"
                            >
                              Account Rep
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.15, delay: 0.16 }}
                              className="text-red-400"
                            >
                              &rarr;
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0, x: -3 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: 0.2 }}
                              className="line-through opacity-70"
                            >
                              PM
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.15, delay: 0.24 }}
                              className="text-red-400"
                            >
                              &rarr;
                            </motion.span>
                            <motion.span
                              initial={{ opacity: 0, x: -3 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.18, delay: 0.28 }}
                            >
                              Junior Dev
                            </motion.span>
                          </div>
                          <motion.span
                            initial={{ opacity: 0, scale: 0.9, y: 2 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: 0.24 }}
                            className="text-[10.5px] font-mono text-red-600 dark:text-red-400 font-semibold px-1.5 py-0.5 rounded bg-red-500/15 border border-red-500/30"
                          >
                            3 Layers of Delay
                          </motion.span>
                        </div>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                          className="text-[11px] text-text-secondary leading-relaxed"
                        >
                          Information gets diluted across management layers, hourly billing overhead increases, and actual software work is delayed.
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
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
            variants={cardVariants}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    y: -4,
                    transition: { duration: 0.22, ease: EASE_PREMIUM },
                  }
            }
            className="lg:col-span-5 rounded-2xl bg-card dark:bg-[#121318] border border-border/80 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-accent/40 dark:hover:border-white/20 hover:shadow-lg dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-[border-color,background-color,box-shadow] duration-250 relative group overflow-hidden"
          >
            {/* Top Border Hairline Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/30 dark:via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">02</span>
                  <span className="text-xs font-mono text-text-muted">DELIVERY PIPELINE</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:border-accent/40">
                  <GitBranch size={14} className="transition-colors duration-200" />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Live staging links from week one
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Never wait weeks for a slide deck. Every feature is deployed to a live staging URL so you can test guest flows on your phone as they are coded.
              </p>

              {/* Terminal Staging Telemetry Box */}
              <motion.div
                variants={childItemVariants}
                className="mt-6 p-3.5 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] font-mono text-xs space-y-2 relative"
              >
                <div className="flex items-center justify-between text-[11px] text-text-muted pb-1.5 border-b border-border/60 dark:border-white/[0.06]">
                  <span className="flex items-center gap-1.5 text-emerald-500 font-medium">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    LIVE STAGING DEPLOYMENT
                  </span>
                  <span className="text-text-muted">main @ 42403c0</span>
                </div>

                <div className="text-[11.5px] text-text-primary break-all flex items-center gap-1.5">
                  <span className="text-emerald-500 text-xs select-none">›</span>
                  <span className="group-hover:text-accent transition-colors">https://staging.grovepms.me</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10.5px] text-text-secondary pt-1 border-t border-border/40 dark:border-white/[0.04]">
                  <div>
                    <span className="text-text-muted block text-[10px]">Cache State</span>
                    <span className="text-emerald-500 font-semibold">Edge HIT · 38ms</span>
                  </div>
                  <div>
                    <span className="text-text-muted block text-[10px]">Mobile Testing</span>
                    <span className="text-text-primary font-semibold">iOS &amp; Android verified</span>
                  </div>
                </div>
              </motion.div>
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
            variants={cardVariants}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    y: -4,
                    transition: { duration: 0.22, ease: EASE_PREMIUM },
                  }
            }
            className="lg:col-span-6 rounded-2xl bg-card dark:bg-[#121318] border border-border/80 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-accent/40 dark:hover:border-white/20 hover:shadow-lg dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-[border-color,background-color,box-shadow] duration-250 relative group overflow-hidden"
          >
            {/* Top Border Hairline Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/30 dark:via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">03</span>
                  <span className="text-xs font-mono text-text-muted">TECHNICAL OWNERSHIP</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:border-accent/40">
                  <Server size={14} className="transition-colors duration-200" />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Full-stack ownership from schema to edge
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Single-point accountability across your entire tech stack: responsive Next.js frontend, relational PostgreSQL modeling, Stripe &amp; Razorpay payment webhooks, and production DNS.
              </p>

              {/* Stack Architecture Matrix with Gentle Sequential Reveal */}
              <div className="mt-6 grid grid-cols-2 gap-2 text-xs font-mono">
                {stackItems.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={childItemVariants}
                    className="p-2.5 rounded-lg bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] hover:border-accent/30 transition-colors duration-200"
                  >
                    <span className="text-[10px] text-text-muted block">{item.label}</span>
                    <span className="text-text-primary font-medium">{item.value}</span>
                  </motion.div>
                ))}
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
            variants={cardVariants}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    y: -4,
                    transition: { duration: 0.22, ease: EASE_PREMIUM },
                  }
            }
            className="lg:col-span-6 rounded-2xl bg-card dark:bg-[#121318] border border-border/80 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:border-accent/40 dark:hover:border-white/20 hover:shadow-lg dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-[border-color,background-color,box-shadow] duration-250 relative group overflow-hidden"
          >
            {/* Top Border Hairline Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/30 dark:via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/80 dark:border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">04</span>
                  <span className="text-xs font-mono text-text-muted">DOMAIN EXPERTISE</span>
                </div>
                <div className="w-7 h-7 rounded-md bg-surface dark:bg-white/[0.04] border border-border dark:border-white/[0.06] text-accent flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:border-accent/40">
                  <Zap size={14} className="transition-colors duration-200 group-hover:text-accent" />
                </div>
              </div>

              <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary dark:text-[#F4F4F6] tracking-[-0.03em] leading-snug">
                Engineered for hotel operational realities
              </h3>

              <p className="mt-2.5 text-sm sm:text-[14.5px] text-text-secondary dark:text-[#A0A3AC] leading-[1.62] font-normal">
                Unlike generalist agencies that treat hotels like generic e-commerce stores, every workflow is engineered around room rates, inventory holds, guest communication, and direct revenue capture.
              </p>

              {/* Verified Value Metrics Grid with Coordinated Entrance */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 text-center font-mono">
                {domainMetrics.map((m) => (
                  <motion.div
                    key={m.label}
                    variants={metricItemVariants}
                    className="p-3 rounded-xl bg-surface/50 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] hover:border-accent/30 transition-colors duration-200"
                  >
                    <span className="text-xs text-text-muted block">{m.label}</span>
                    <span className={`text-sm font-bold ${m.accent}`}>{m.value}</span>
                    <span className="text-[10px] text-text-muted block mt-0.5">{m.sub}</span>
                  </motion.div>
                ))}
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
