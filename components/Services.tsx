"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import {
  Hotel,
  Database,
  Zap,
  Layers,
  ArrowRight,
  Check,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

/* ═════════════════════════════════════════════════════
   APPLE-GRADE MOTION CONSTANTS
   Critically damped springs + Apple quintic ease-out
   ═════════════════════════════════════════════════════ */
const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const APPLE_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 38,
  mass: 0.75,
};

interface ServiceMetric {
  label: string;
  value: string;
}

interface ServiceData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  badge?: string;
  metrics: ServiceMetric[];
  deliverables: string[];
  ctaText: string;
  icon: React.ElementType;
}

const SERVICES_DATA: ServiceData[] = [
  {
    id: "hospitality",
    number: "01",
    shortTitle: "Booking engines",
    title: "Hospitality & direct booking systems",
    tagline: "Eliminate OTA commissions and keep 100% of room revenue",
    description:
      "Bespoke hotel and resort booking websites engineered to convert casual visitors into confirmed direct guests. Features live room availability, instant WhatsApp inquiry flows, and direct payment processing.",
    badge: "Core specialization",
    metrics: [
      { label: "Commission saved", value: "Up to 25%" },
      { label: "Booking flow", value: "< 2 mins" },
      { label: "Direct lift", value: "+38%" },
    ],
    deliverables: [
      "Zero-commission direct booking engine",
      "Instant WhatsApp inquiry pipeline",
      "Room & suite visual showcases",
      "Stripe & Razorpay payment integration",
    ],
    ctaText: "Get a booking site quote",
    icon: Hotel,
  },
  {
    id: "pms",
    number: "02",
    shortTitle: "Custom PMS",
    title: "Property management systems (PMS)",
    tagline: "Replace spreadsheets with a unified cloud operations platform",
    description:
      "Engineered specifically for front-desk teams, reservation managers, and hotel owners. Features a visual room matrix, real-time check-in/out calendar, POS restaurant billing, and automated GST compliance.",
    badge: "Operations core",
    metrics: [
      { label: "Check-in speed", value: "3x faster" },
      { label: "Architecture", value: "ACID multi-tenant" },
      { label: "Tax billing", value: "Automated GST" },
    ],
    deliverables: [
      "Visual room matrix & reservation grid",
      "Automated POS billing & tax invoicing",
      "Housekeeping & maintenance tracking",
      "Exportable financial revenue analytics",
    ],
    ctaText: "Discuss a PMS build",
    icon: Database,
  },
  {
    id: "performance",
    number: "03",
    shortTitle: "Speed & SEO",
    title: "High-performance websites",
    tagline: "Rank on Google search and convert visitors with sub-second loads",
    description:
      "Modern Next.js 14 websites with server-side rendering, semantic schema markup (Hotel, LodgingBusiness, LocalBusiness), and optimized asset pipelines scoring 95+ across Core Web Vitals.",
    metrics: [
      { label: "Lighthouse score", value: "98-100" },
      { label: "Edge TTFB", value: "< 45ms" },
      { label: "Schema markup", value: "Rich snippets" },
    ],
    deliverables: [
      "Full Core Web Vitals optimization",
      "Structured JSON-LD schema for Google results",
      "Custom responsive design (zero templates)",
      "Editorial CMS integration for staff updates",
    ],
    ctaText: "Plan your website project",
    icon: Zap,
  },
  {
    id: "saas",
    number: "04",
    shortTitle: "Web applications",
    title: "Interactive web applications & SaaS",
    tagline: "Scalable cloud applications with role-based access and relational data",
    description:
      "Full-stack web software, internal administrative tools, client portals, and interactive business calculators. Built with type-safe TypeScript, relational PostgreSQL databases, and role-based access control.",
    metrics: [
      { label: "Stack", value: "Type-safe Next.js" },
      { label: "Security", value: "Role-based RBAC" },
      { label: "Database", value: "PostgreSQL RLS" },
    ],
    deliverables: [
      "Role-based authentication & permissions",
      "Relational database modeling & migrations",
      "Third-party REST & webhook integrations",
      "Interactive data dashboards & analytics",
    ],
    ctaText: "Explore web app architecture",
    icon: Layers,
  },
];

/* ═════════════════════════════════════════════════════
   HELPER: Apple-Style Spring Odometer Number Counter
   Snaps cleanly to exact target value without lingering
   ═════════════════════════════════════════════════════ */
function AppleRollingNumber({
  value,
  prefix = "",
  suffix = "",
  locale = "en-IN",
  shouldReduceMotion,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  shouldReduceMotion: boolean;
}) {
  const spring = useSpring(value, {
    stiffness: 320,
    damping: 34,
    mass: 0.6,
    restDelta: 0.5,
    restSpeed: 2,
  });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }
    spring.set(value);
    const snapTimer = window.setTimeout(() => setDisplayValue(value), 420);
    return () => window.clearTimeout(snapTimer);
  }, [value, spring, shouldReduceMotion]);

  useMotionValueEvent(spring, "change", (latest) => {
    if (Math.abs(latest - value) < 1) {
      setDisplayValue(value);
    } else {
      setDisplayValue(Math.round(latest));
    }
  });

  return (
    <span className="tabular-nums whitespace-nowrap">
      {prefix}
      {(shouldReduceMotion ? value : displayValue).toLocaleString(locale)}
      {suffix}
    </span>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 1: Direct Booking Engine Calculator
   ═════════════════════════════════════════════════════ */
function DirectBookingArtifact({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const [roomType, setRoomType] = useState<"deluxe" | "villa">("deluxe");
  const [nights, setNights] = useState<number>(2);

  const roomConfig = {
    deluxe: { name: "Deluxe Mountain Suite", short: "Deluxe Suite", rate: 4800 },
    villa: { name: "Valley View Villa", short: "Valley Villa", rate: 7500 },
  };

  const currentRoom = roomConfig[roomType];
  const stayTotal = currentRoom.rate * nights;
  const otaLoss = Math.round(stayTotal * 0.18);
  const netOtaPayout = stayTotal - otaLoss;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-xs font-mono text-text-secondary">
            Direct booking savings calculator
          </span>
        </div>
        <span className="text-xs font-mono text-accent font-medium tabular-nums">
          0% OTA cut
        </span>
      </div>

      {/* Apple Segmented Pill Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <span className="text-xs font-mono text-text-muted block">
            Room category
          </span>
          <div className="grid grid-cols-2 p-1 rounded-lg bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: roomType === "deluxe" ? "0%" : "100%" }}
              transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/2)] rounded-md bg-white dark:bg-[#1E1E22] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
            />
            {(["deluxe", "villa"] as const).map((type) => {
              const active = roomType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setRoomType(type)}
                  className={`relative py-1.5 px-2 rounded-md text-xs font-medium cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                    active
                      ? "text-text-primary"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {roomConfig[type].short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-mono text-text-muted block">
            Stay duration
          </span>
          <div className="grid grid-cols-4 p-1 rounded-lg bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: `${[1, 2, 3, 5].indexOf(nights) * 100}%` }}
              transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/4)] rounded-md bg-white dark:bg-[#1E1E22] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
            />
            {[1, 2, 3, 5].map((n) => {
              const active = nights === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNights(n)}
                  className={`relative py-1.5 rounded-md text-xs font-mono cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
                    active
                      ? "text-text-primary font-medium"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {n}N
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ledger & Revenue Split Visualizer */}
      <div className="rounded-xl p-4 bg-[#F7F7F5] dark:bg-[#0A0A0B] border border-black/[0.07] dark:border-white/[0.08] space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">
            {currentRoom.name} · {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <span className="font-mono text-text-primary font-medium">
            <AppleRollingNumber
              value={stayTotal}
              prefix="₹"
              shouldReduceMotion={shouldReduceMotion}
            />
          </span>
        </div>

        {/* Visual Split Bar: 82% Base Payout vs 18% OTA Cut Saved */}
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden flex gap-0.5 p-[1px]">
            <div className="h-full w-[82%] rounded-l-full bg-[#1C1D21] dark:bg-[#D4D4D8]" />
            <motion.div
              key={`${roomType}-${nights}-bar`}
              initial={shouldReduceMotion ? false : { scaleX: 0.7 }}
              animate={{ scaleX: 1 }}
              transition={APPLE_SPRING}
              style={{ transformOrigin: "left" }}
              className="h-full w-[18%] rounded-r-full bg-emerald-500"
            />
          </div>
          <div className="flex items-center justify-between text-xs font-mono text-text-muted">
            <span>
              Base payout:{" "}
              <AppleRollingNumber
                value={netOtaPayout}
                prefix="₹"
                shouldReduceMotion={shouldReduceMotion}
              />
            </span>
            <span className="text-red-500 dark:text-red-400">
              OTA cut avoided:{" "}
              <AppleRollingNumber
                value={otaLoss}
                prefix="-₹"
                shouldReduceMotion={shouldReduceMotion}
              />
            </span>
          </div>
        </div>

        <div className="pt-2.5 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between">
          <span className="text-xs font-medium text-text-primary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Direct retention kept
          </span>
          <span className="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <AppleRollingNumber
              value={otaLoss}
              prefix="+₹"
              suffix=" saved"
              shouldReduceMotion={shouldReduceMotion}
            />
          </span>
        </div>
      </div>

      {/* Quiet WhatsApp Dispatch Preview */}
      <div className="p-3.5 rounded-xl bg-[#F7F7F5] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.08] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <MessageSquare size={16} strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-text-primary truncate">
              WhatsApp direct inquiry
            </div>
            <motion.p
              key={`${roomType}-${nights}`}
              initial={{ opacity: shouldReduceMotion ? 1 : 0.3, y: shouldReduceMotion ? 0 : 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="text-xs text-text-secondary truncate mt-0.5"
            >
              &quot;Booking {currentRoom.name} for {nights}N direct&quot;
            </motion.p>
          </div>
        </div>
        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 shrink-0 font-medium">
          Instant lead
        </span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 2: Custom PMS Live Matrix Grid
   ═════════════════════════════════════════════════════ */
function PMSMatrixArtifact({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const [selectedRoom, setSelectedRoom] = useState<string>("101");

  const rooms = [
    {
      id: "101",
      name: "Room 101",
      type: "Deluxe Mountain",
      guest: "Vikram Sharma",
      status: "Occupied",
      dotColor: "bg-emerald-500",
      statusText: "text-emerald-600 dark:text-emerald-400",
      timing: "Check-out 11:00 AM",
      bill: 9600,
    },
    {
      id: "102",
      name: "Room 102",
      type: "Alpine Suite",
      guest: "Ananya Roy",
      status: "Reserved",
      dotColor: "bg-amber-500",
      statusText: "text-accent",
      timing: "Check-in 2:00 PM",
      bill: 14200,
    },
    {
      id: "103",
      name: "Room 103",
      type: "Valley Villa",
      guest: "Vacant clean",
      status: "Available",
      dotColor: "bg-sky-500",
      statusText: "text-sky-600 dark:text-sky-400",
      timing: "Housekeeping verified",
      bill: 0,
    },
    {
      id: "201",
      name: "Room 201",
      type: "Standard Queen",
      guest: "Arjun Verma",
      status: "Occupied",
      dotColor: "bg-emerald-500",
      statusText: "text-emerald-600 dark:text-emerald-400",
      timing: "Stayover · Day 2 of 3",
      bill: 7200,
    },
  ];

  const active = rooms.find((r) => r.id === selectedRoom) || rooms[0];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-xs font-mono text-text-secondary">
            Grove PMS · Front-desk room matrix
          </span>
        </div>
        <span className="text-xs font-mono text-text-muted">Live folio sync</span>
      </div>

      {/* Interactive Room Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {rooms.map((r) => {
          const isSelected = r.id === selectedRoom;
          return (
            <motion.button
              key={r.id}
              type="button"
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              onClick={() => setSelectedRoom(r.id)}
              className={`p-3 rounded-xl text-left cursor-pointer relative outline-none focus-visible:ring-2 focus-visible:ring-accent/40 border transition-[background-color,border-color,box-shadow] duration-200 ${
                isSelected
                  ? "bg-white dark:bg-[#18191D] border-accent shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                  : "bg-[#F7F7F5] dark:bg-white/[0.025] border-black/[0.07] dark:border-white/[0.07] hover:bg-[#F1F1EE] dark:hover:bg-white/[0.05]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-xs font-medium text-text-primary tabular-nums">
                  {r.id}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full ${r.dotColor}`} />
              </div>
              <div className="text-xs text-text-secondary truncate font-medium">
                {r.guest}
              </div>
              <div className={`text-xs font-mono mt-0.5 ${r.statusText}`}>
                {r.status}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Room Folio Inspector */}
      <div className="rounded-xl p-4 bg-[#F7F7F5] dark:bg-[#0A0A0B] border border-black/[0.07] dark:border-white/[0.08] overflow-hidden min-h-[124px]">
        <motion.div
          key={active.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: APPLE_EASE }}
          className="space-y-2.5"
        >
          <div className="flex items-center justify-between text-xs pb-2 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="font-medium text-text-primary">
              {active.name} · {active.type}
            </span>
            <span className={`text-xs font-mono font-medium ${active.statusText}`}>
              {active.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-xs font-mono text-text-muted block">
                Guest folio
              </span>
              <span className="text-text-primary font-medium">{active.guest}</span>
            </div>
            <div>
              <span className="text-xs font-mono text-text-muted block">
                Operational state
              </span>
              <span className="text-text-secondary">{active.timing}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs border-t border-black/[0.06] dark:border-white/[0.05]">
            <span className="text-text-muted font-mono">
              Billed revenue (incl. GST)
            </span>
            <span className="font-mono text-sm font-medium text-text-primary">
              <AppleRollingNumber
                value={active.bill}
                prefix="₹"
                shouldReduceMotion={shouldReduceMotion}
              />
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 3: Lighthouse Speed & SEO Telemetry
   ═════════════════════════════════════════════════════ */
function PerformanceArtifact({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const scores = [
    { label: "Performance", score: 99 },
    { label: "Accessibility", score: 100 },
    { label: "Best practices", score: 100 },
    { label: "SEO audit", score: 100 },
  ];

  const vitals = [
    { label: "Edge TTFB", value: "38ms", pct: "28%" },
    { label: "First paint", value: "0.40s", pct: "54%" },
    { label: "Largest paint", value: "0.68s", pct: "78%" },
    { label: "Layout shift", value: "0.00", pct: "100%" },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-xs font-mono text-text-secondary">
            Google Lighthouse audit · vineetvardhan.dev
          </span>
        </div>
        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">
          All checks passed
        </span>
      </div>

      {/* 4 Circular Gauges with Animated Count-up & Radial Sweep */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {scores.map((s, idx) => (
          <div
            key={s.label}
            className="p-3 rounded-xl bg-[#F7F7F5] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] flex flex-col items-center justify-center text-center"
          >
            <div className="relative w-12 h-12 flex items-center justify-center mb-1.5">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  className="stroke-black/[0.08] dark:stroke-white/[0.08]"
                  strokeWidth="2.5"
                  fill="none"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  className="stroke-emerald-500"
                  strokeWidth="2.5"
                  strokeDasharray={94.25}
                  initial={{
                    strokeDashoffset: shouldReduceMotion
                      ? 94.25 - (94.25 * s.score) / 100
                      : 94.25,
                  }}
                  animate={{
                    strokeDashoffset: 94.25 - (94.25 * s.score) / 100,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.65,
                    delay: shouldReduceMotion ? 0 : 0.05 + idx * 0.05,
                    ease: APPLE_EASE,
                  }}
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <span className="absolute font-mono text-xs font-medium text-text-primary tabular-nums">
                {s.score}
              </span>
            </div>
            <span className="text-xs text-text-secondary font-medium">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Request Waterfall & Core Web Vitals */}
      <div className="rounded-xl p-4 bg-[#F7F7F5] dark:bg-[#0A0A0B] border border-black/[0.07] dark:border-white/[0.08] space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono text-text-muted">
          <span>Edge render waterfall</span>
          <span className="text-emerald-600 dark:text-emerald-400">Sub-second LCP</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {vitals.map((v, idx) => (
            <div key={v.label} className="space-y-1.5">
              <div className="text-xs font-mono text-text-muted">
                {v.label}
              </div>
              <div className="h-1.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
                <motion.div
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.05,
                    ease: APPLE_EASE,
                  }}
                  style={{ width: v.pct, transformOrigin: "left" }}
                  className="h-full rounded-full bg-emerald-500"
                />
              </div>
              <div className="text-xs font-mono font-medium text-text-primary tabular-nums">
                {v.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 4: Custom SaaS Architecture Matrix
   ═════════════════════════════════════════════════════ */
function SaaSArchitectureArtifact({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const [activeRole, setActiveRole] = useState<"owner" | "staff" | "guest">(
    "owner"
  );

  const roles = {
    owner: {
      title: "Property owner & GM",
      permissions: [
        "Full RevPAR & occupancy analytics",
        "Staff management & permission audit",
        "Automated GST tax report generation",
        "Direct bank payout gateway configuration",
      ],
      badge: "Full admin policy",
    },
    staff: {
      title: "Front-desk & reservations",
      permissions: [
        "Instant check-in / check-out processing",
        "Room status matrix inspection",
        "POS billing for dining & laundry",
        "Guest folio payment collection",
      ],
      badge: "Desk scope policy",
    },
    guest: {
      title: "Guest portal experience",
      permissions: [
        "Direct reservation confirmation",
        "Instant WhatsApp concierge link",
        "Digital room itinerary & invoice receipt",
        "Zero OTA account registration required",
      ],
      badge: "Public session token",
    },
  };

  const current = roles[activeRole];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-xs font-mono text-text-secondary">
            Role-based access control (RBAC)
          </span>
        </div>
        <span className="text-xs font-mono text-text-muted">PostgreSQL RLS</span>
      </div>

      {/* Apple Segmented Role Switcher */}
      <div className="grid grid-cols-3 p-1 rounded-lg bg-[#F2F2EF] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] relative">
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: `${(["owner", "staff", "guest"] as const).indexOf(activeRole) * 100}%` }}
          transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-md bg-white dark:bg-[#1E1E22] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
        />
        {(["owner", "staff", "guest"] as const).map((r) => {
          const active = activeRole === r;
          return (
            <button
              key={r}
              type="button"
              onClick={() => setActiveRole(r)}
              className={`relative py-1.5 px-2 rounded-md text-xs font-mono capitalize cursor-pointer z-10 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150 ${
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

      {/* Policy Enforcement List */}
      <div className="rounded-xl p-4 bg-[#F7F7F5] dark:bg-[#0A0A0B] border border-black/[0.07] dark:border-white/[0.08] overflow-hidden min-h-[144px]">
        <motion.div
          key={activeRole}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: APPLE_EASE }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between text-xs pb-2 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="font-medium text-text-primary">{current.title}</span>
            <span className="text-xs font-mono text-accent flex items-center gap-1.5">
              <ShieldCheck size={14} strokeWidth={1.5} />
              {current.badge}
            </span>
          </div>

          <div className="space-y-2">
            {current.permissions.map((perm, idx) => (
              <motion.div
                key={perm}
                initial={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  x: shouldReduceMotion ? 0 : -4,
                }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.18,
                  delay: shouldReduceMotion ? 0 : idx * 0.035,
                  ease: APPLE_EASE,
                }}
                className="flex items-center gap-2.5 text-xs text-text-secondary"
              >
                <Check size={14} strokeWidth={1.75} className="text-accent shrink-0" />
                <span>{perm}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MAIN SERVICES COMPONENT
   ═════════════════════════════════════════════════════ */
export function Services() {
  const [activeId, setActiveId] = useState<string>("hospitality");
  const prevIndexRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const activeIndex = useMemo(
    () => Math.max(0, SERVICES_DATA.findIndex((s) => s.id === activeId)),
    [activeId]
  );

  const direction = activeIndex >= prevIndexRef.current ? 1 : -1;

  const handleSelectService = (id: string) => {
    prevIndexRef.current = activeIndex;
    setActiveId(id);
  };

  const activeService = SERVICES_DATA[activeIndex] || SERVICES_DATA[0];

  const railContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const railItemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: APPLE_EASE },
    },
  };

  return (
    <section
      id="services"
      className="section-padding bg-[#F3F3F0]/45 dark:bg-[#080808]/45 border-t border-black/[0.06] dark:border-white/[0.06] relative"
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
            From direct booking systems to custom business platforms, every deliverable is built with clean architecture and zero template bloat.
          </p>
        </motion.div>

        {/* 12-Column Architectural System Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (5 Cols): Tactile Apple Segmented Rail */}
          <LayoutGroup id="services-discipline-rail">
            <motion.div
              variants={railContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-5 space-y-2.5"
            >
              {SERVICES_DATA.map((service) => {
                const isActive = service.id === activeId;

                return (
                  <motion.button
                    key={service.id}
                    type="button"
                    variants={railItemVariants}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
                    onClick={() => handleSelectService(service.id)}
                    className="w-full text-left p-4 sm:p-5 rounded-xl relative group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent/40 transition-colors duration-150"
                  >
                    {/* Inactive subtle resting frame */}
                    <div
                      className={`absolute inset-0 rounded-xl border transition-colors duration-150 pointer-events-none ${
                        isActive
                          ? "border-transparent"
                          : "bg-white/60 dark:bg-white/[0.02] border-black/[0.07] dark:border-white/[0.07] group-hover:bg-white dark:group-hover:bg-white/[0.04] group-hover:border-black/[0.14] dark:group-hover:border-white/[0.14]"
                      }`}
                    />

                    {/* Active Apple Fluid Shared Surface */}
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceCardSurface"
                        transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                        className="absolute inset-0 rounded-xl bg-white dark:bg-[#121215] border border-black/[0.12] dark:border-white/[0.15] shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] pointer-events-none"
                      />
                    )}

                    {/* Active Quiet Hairline Rail Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceIndicator"
                        transition={shouldReduceMotion ? { duration: 0 } : APPLE_SPRING}
                        className="absolute left-0 top-3.5 bottom-3.5 w-[3px] bg-accent rounded-r pointer-events-none"
                      />
                    )}

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-xs font-medium tabular-nums transition-colors duration-150 ${
                              isActive
                                ? "text-accent"
                                : "text-text-muted group-hover:text-accent"
                            }`}
                          >
                            {service.number}
                          </span>
                          <h3 className="text-base sm:text-[17px] font-medium text-text-primary tracking-[-0.015em] leading-snug">
                            {service.shortTitle}
                          </h3>
                        </div>

                        {service.badge && (
                          <span
                            className={`text-xs font-mono px-2 py-0.5 rounded-md transition-colors duration-150 shrink-0 ${
                              isActive
                                ? "text-accent bg-[#B9823F]/10 dark:bg-[#C99552]/15"
                                : "text-text-muted bg-black/[0.04] dark:bg-white/[0.05]"
                            }`}
                          >
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2">
                        {service.tagline}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </LayoutGroup>

          {/* Right Column (7 Cols): Direction-Aware Spatial Inspector Console */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={activeService.id}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: direction * 14,
                        scale: 0.99,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.34,
                    ease: APPLE_EASE,
                  },
                }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: direction * -10,
                        scale: 0.995,
                        transition: {
                          duration: 0.18,
                          ease: APPLE_EASE,
                        },
                      }
                }
                className="rounded-2xl bg-white dark:bg-[#111113] border border-black/[0.08] dark:border-white/[0.09] p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between min-h-[572px]"
              >
                <div>
                  {/* Top Bar: Service Title + Icon */}
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.07] dark:border-white/[0.07]">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="font-mono text-xs font-medium text-accent tabular-nums">
                          Module {activeService.number}
                        </span>
                        {activeService.badge && (
                          <span className="text-xs font-mono text-text-muted">
                            · {activeService.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-medium text-text-primary tracking-[-0.025em] leading-snug">
                        {activeService.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.08] text-text-secondary flex items-center justify-center shrink-0">
                      <activeService.icon size={18} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Dedicated Interactive Product Console */}
                  <div className="mt-6">
                    {activeService.id === "hospitality" && (
                      <DirectBookingArtifact
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                    {activeService.id === "pms" && (
                      <PMSMatrixArtifact
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                    {activeService.id === "performance" && (
                      <PerformanceArtifact
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                    {activeService.id === "saas" && (
                      <SaaSArchitectureArtifact
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    )}
                  </div>

                  {/* Deliverables */}
                  <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <div className="text-xs font-mono text-text-muted mb-3">
                      Key deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-text-secondary">
                      {activeService.deliverables.map((del) => (
                        <div key={del} className="flex items-center gap-2">
                          <Check
                            size={14}
                            strokeWidth={1.75}
                            className="text-accent shrink-0"
                          />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-8 pt-5 border-t border-black/[0.07] dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono">
                    {activeService.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="text-text-muted block text-xs whitespace-nowrap">
                          {m.label}
                        </span>
                        <span className="text-text-primary font-medium tabular-nums whitespace-nowrap">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg font-medium text-xs transition-colors duration-150 shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    <span>{activeService.ctaText}</span>
                    <ArrowRight size={14} strokeWidth={1.75} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
