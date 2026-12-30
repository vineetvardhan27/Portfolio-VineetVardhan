import React from "react";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { HeroAnimatedHeadline } from "./HeroAnimatedHeadline";
import { HeroCarousel } from "./HeroCarousel";

export const COPY_VARIANTS = {
  A: {
    eyebrow: "Hospitality & direct booking systems",
    h1: {
      line1: "Hotel websites that",
      line2BeforeAccent: "take",
      accent: "direct",
      line2AfterAccent: "bookings",
    },
    sub: "I build websites and booking systems for hotels, resorts and travel businesses in India so guests book directly on your site, not through an OTA that keeps up to 25% of every stay.",
  },
  B: {
    eyebrow: "Direct channel engineering",
    h1: {
      line1: "Your own site should be",
      line2BeforeAccent: "your",
      accent: "best",
      line2AfterAccent: "channel",
    },
    sub: "I design and build hotel websites, booking flows and property management software. One engineer, from first call to launch.",
  },
  C: {
    eyebrow: "Independent hospitality software",
    h1: {
      line1: "Fewer OTA commissions,",
      line2BeforeAccent: "",
      accent: "more",
      line2AfterAccent: "direct guests",
    },
    sub: "Hotel websites with room pages, WhatsApp enquiries and a CMS your staff can actually update.",
  },
} as const;

type VariantKey = keyof typeof COPY_VARIANTS;
const ACTIVE_VARIANT: VariantKey = "A";

const WHATSAPP_URL =
  "https://wa.me/919798504212?text=Hi%20Vineet%2C%20please%20audit%20my%20hotel%20website%3A%20%5BURL%5D";

const LIVE_DEPLOYMENTS = [
  { name: "Hotel Greenery View", href: "https://hotelgreeneryview.com" },
  { name: "Anugra Travels", href: "https://anugratravels.com" },
  { name: "Grove PMS", href: "https://grovepms.me" },
] as const;

export function Hero() {
  const copy = COPY_VARIANTS[ACTIVE_VARIANT];

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 text-text-primary transition-colors duration-200 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Deliberate editorial reading flow */}
          <div className="lg:col-span-6 flex flex-col items-start w-full">
            {/* 1. Quiet Context Anchor */}
            <div
              className="inline-flex items-center gap-2 text-[13px] font-medium text-text-secondary mb-4 animate-hero-enter"
              style={{ "--hero-delay": "0ms" } as React.CSSProperties}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span>{copy.eyebrow}</span>
            </div>

            {/* 2. Balanced Two-Line Display Headline */}
            <HeroAnimatedHeadline
              line1={copy.h1.line1}
              line2BeforeAccent={copy.h1.line2BeforeAccent}
              accentWord={copy.h1.accent}
              line2AfterAccent={copy.h1.line2AfterAccent}
            />

            {/* 3. Concise Value Narrative */}
            <p
              className="mt-4 text-[16px] sm:text-[17.5px] text-text-secondary max-w-[46ch] leading-[1.6] font-normal animate-hero-enter"
              style={{ "--hero-delay": "145ms" } as React.CSSProperties}
            >
              {copy.sub}
            </p>

            {/* 4. Sculpted Dual Action Row + Calm Reassurance */}
            <div
              className="mt-7 w-full sm:w-auto animate-hero-enter"
              style={{ "--hero-delay": "205ms" } as React.CSSProperties}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-accent hover:bg-accent-hover text-[#0B0C0E] font-medium text-[14.5px] sm:text-[15px] tracking-normal border border-black/10 dark:border-white/10 shadow-[0_2px_10px_rgba(185,130,63,0.22),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_4px_14px_rgba(185,130,63,0.3),inset_0_1px_0_rgba(255,255,255,0.32)] transition-[background-color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span>Get a free website audit</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  />
                </a>

                <a
                  href="#work"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-white/85 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] text-text-primary font-medium text-[14.5px] sm:text-[15px] tracking-normal border border-black/[0.09] dark:border-white/[0.11] hover:border-[#B9823F]/50 dark:hover:border-[#C99552]/40 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span>See live hotel sites</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-text-muted group-hover:text-text-primary transition-[color,transform] duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </a>
              </div>

              {/* Reassurance Metadata */}
              <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-text-muted">
                <Clock
                  size={14}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-text-muted shrink-0"
                />
                <span>Reply within 24 hours · 15-min call, no commitment</span>
              </p>
            </div>

            {/* 5. Live Deployments Ledger */}
            <div
              className="w-full mt-8 pt-6 border-t border-black/[0.07] dark:border-white/[0.08] animate-hero-enter"
              style={{ "--hero-delay": "275ms" } as React.CSSProperties}
            >
              <p className="text-[12px] font-medium text-text-muted mb-3">
                Live in production
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {LIVE_DEPLOYMENTS.map((site) => (
                  <a
                    key={site.name}
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-white/[0.03] hover:bg-white dark:hover:bg-white/[0.07] border border-black/[0.07] dark:border-white/[0.08] hover:border-[#B9823F]/45 dark:hover:border-[#C99552]/40 transition-[background-color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-medium text-text-primary">
                      {site.name}
                    </span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="text-text-muted group-hover:text-accent transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Project Coverflow Showcase */}
          <div
            className="lg:col-span-6 w-full flex items-center justify-center animate-hero-enter"
            style={{ "--hero-delay": "130ms" } as React.CSSProperties}
          >
            <HeroCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
