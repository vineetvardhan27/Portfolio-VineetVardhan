"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, ArrowRight } from "lucide-react";
import { pricingTiers } from "@/content/pricing";
import { useReducedMotion } from "@/lib/reduced-motion";
import { Button } from "./ui/Button";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 36,
  mass: 0.75,
};

export function Pricing() {
  const [region, setRegion] = useState<"IN" | "INTL">("IN");
  const shouldReduceMotion = useReducedMotion();

  const renderPrice = (priceStr: string, originalStr: string) => {
    const currency = priceStr.startsWith("₹")
      ? "₹"
      : priceStr.startsWith("$")
      ? "$"
      : "";
    const cleanNumbers = priceStr
      .replaceAll("₹", "")
      .replaceAll("$", "")
      .trim();

    return (
      <div className="space-y-1">
        <div className="flex items-baseline tracking-tight flex-wrap">
          <span className="text-lg sm:text-xl font-medium text-text-muted mr-1 select-none font-sans">
            {currency}
          </span>
          <span className="text-2xl sm:text-[28px] xl:text-[32px] font-semibold font-sans tracking-tight text-text-primary tabular-nums whitespace-nowrap">
            {cleanNumbers}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-sans">
          <span className="text-text-muted line-through tabular-nums">
            {originalStr}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            Save 15%
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="pricing"
      className="section-padding border-t border-black/[0.06] dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header & Currency Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: APPLE_EASE }}
            className="max-w-xl"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-medium text-accent">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>03 · Transparent pricing</span>
              </div>
              <span className="text-xs font-sans font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                Holiday offer · 15% off
              </span>
            </div>

            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[46px] font-semibold text-text-primary tracking-[-0.04em] leading-[1.08] sm:leading-[1.05]">
              Clear investment expectations. No hidden fees.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
              Fixed-scope project pricing with direct communication, clear milestones, and complete codebase handover.
            </p>
          </motion.div>

          {/* Apple Segmented Currency Switcher */}
          <div className="self-start md:self-auto grid grid-cols-2 p-1 bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] rounded-xl relative shadow-2xs">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: region === "IN" ? "0%" : "100%" }}
              transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/2)] rounded-lg bg-white dark:bg-[#1C1C20] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
            />
            <button
              type="button"
              onClick={() => setRegion("IN")}
              className={`relative px-4 py-2 min-h-[38px] text-xs font-sans rounded-lg transition-colors select-none cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/40 ${
                region === "IN"
                  ? "text-text-primary font-semibold"
                  : "text-text-muted hover:text-text-secondary font-medium"
              }`}
            >
              India (INR)
            </button>

            <button
              type="button"
              onClick={() => setRegion("INTL")}
              className={`relative px-4 py-2 min-h-[38px] text-xs font-sans rounded-lg transition-colors select-none cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-[#B9823F]/40 ${
                region === "INTL"
                  ? "text-text-primary font-semibold"
                  : "text-text-muted hover:text-text-secondary font-medium"
              }`}
            >
              International (USD)
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {pricingTiers.map((tier, idx) => {
            const isFeatured = tier.id === "webapp";
            const priceDisplay =
              region === "IN" ? tier.price.IN : tier.price.INTL;
            const originalDisplay =
              region === "IN"
                ? tier.originalPrice.IN
                : tier.originalPrice.INTL;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: APPLE_EASE,
                }}
                className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0E0E10] border transition-[border-color,box-shadow] duration-250 ${
                  isFeatured
                    ? "border-[#B9823F]/70 dark:border-[#C99552]/60 shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "border-black/[0.08] dark:border-white/[0.09] shadow-[0_8px_24px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-black/[0.16] dark:hover:border-white/[0.16]"
                }`}
              >
                <div>
                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between gap-2 min-h-[26px] mb-3">
                    {isFeatured ? (
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-sans font-medium bg-[#B9823F]/10 dark:bg-[#C99552]/15 text-accent">
                        <span>Most Popular</span>
                      </div>
                    ) : (
                      <span />
                    )}
                    {tier.discountBadge && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-sans font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {tier.discountBadge}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="min-h-[28px]">
                    <h3 className="text-xl sm:text-[22px] font-semibold text-text-primary tracking-[-0.03em] leading-snug">
                      {tier.name}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed min-h-[42px] font-normal">
                    {tier.description}
                  </p>

                  {/* Price Display with Original Strikethrough & 15% Savings */}
                  <div className="mt-6 pt-6 border-t border-black/[0.07] dark:border-white/[0.07]">
                    <div className="text-xs font-sans font-medium text-text-muted mb-1.5">
                      Estimated investment
                    </div>
                    {renderPrice(priceDisplay, originalDisplay)}

                    {/* Timeline */}
                    <div className="mt-3.5 flex items-center gap-1.5 text-xs font-sans text-text-muted font-normal">
                      <Clock size={12} className="shrink-0 text-text-muted" />
                      <span>Timeline: {tier.timeline}</span>
                    </div>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="mt-7">
                    <div className="text-xs font-sans font-medium text-text-muted mb-3.5">
                      What&apos;s included
                    </div>

                    <div className="space-y-2.5">
                      {tier.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-text-secondary leading-relaxed font-normal"
                        >
                          <Check size={13} className="shrink-0 mt-0.5 text-accent" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA & Best For */}
                <div className="mt-8 pt-6 border-t border-black/[0.07] dark:border-white/[0.07]">
                  <Button
                    href="#contact"
                    variant={isFeatured ? "primary" : "secondary"}
                    size="md"
                    className="w-full justify-center"
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight size={13} />
                  </Button>
                  <p className="text-xs font-sans text-text-muted text-center mt-3 leading-normal font-normal">
                    Best for: {tier.bestFor}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
