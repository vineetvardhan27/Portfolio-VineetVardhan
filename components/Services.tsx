"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hotel,
  Database,
  Zap,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useReducedMotion } from "@/lib/reduced-motion";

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
    tagline: "Eliminate expensive OTA commissions and keep 100% of room revenue.",
    description:
      "Bespoke hotel and resort booking websites engineered to convert casual visitors into confirmed direct guests. Features live room visualizers, instant WhatsApp inquiry flows, and direct payment processing.",
    badge: "Core specialization",
    metrics: [
      { label: "OTA commission saved", value: "Up to 25%" },
      { label: "Guest booking latency", value: "< 2 mins" },
      { label: "Direct inquiry lift", value: "+38%" },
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
    tagline: "Replace chaotic spreadsheets with a unified cloud operations platform.",
    description:
      "Engineered specifically for front-desk teams, reservation managers, and hotel owners. Features a visual room matrix, real-time check-in/out calendar, POS restaurant billing, and automated GST compliance.",
    badge: "Operations core",
    metrics: [
      { label: "Front-desk check-in", value: "3x faster" },
      { label: "Data architecture", value: "ACID multi-tenant" },
      { label: "Tax compliance", value: "Automated GST" },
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
    tagline: "Rank on Google search and convert visitors with sub-second page loads.",
    description:
      "Modern Next.js 14 websites with server-side rendering, semantic schema markup (Hotel, LodgingBusiness, LocalBusiness), and optimized asset pipelines that score 95+ across all Google Core Web Vitals.",
    metrics: [
      { label: "Lighthouse audit", value: "98-100" },
      { label: "Time to first byte", value: "< 45ms" },
      { label: "Schema markup", value: "Rich snippets" },
    ],
    deliverables: [
      "Full Core Web Vitals optimization",
      "Structured JSON-LD schema for Google rich results",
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
    tagline: "Scalable cloud applications with role-based access and relational data.",
    description:
      "Full-stack web software, internal administrative tools, client portals, and interactive business calculators. Built with type-safe TypeScript, relational PostgreSQL databases, and role-based access control.",
    metrics: [
      { label: "Architecture", value: "Type-safe Next.js" },
      { label: "Auth security", value: "Role-based RBAC" },
      { label: "Database layer", value: "PostgreSQL / Supabase" },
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
   ARTIFACT 1: Direct Booking Engine Simulator
   ═════════════════════════════════════════════════════ */
function DirectBookingArtifact({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const [roomType, setRoomType] = useState<"deluxe" | "villa">("deluxe");
  const [nights, setNights] = useState<number>(2);

  const roomConfig = {
    deluxe: { name: "Deluxe Mountain Suite", rate: 4800, guests: "2 Guests" },
    villa: { name: "Valley View Villa", rate: 7500, guests: "4 Guests" },
  };

  const currentRoom = roomConfig[roomType];
  const stayTotal = currentRoom.rate * nights;
  const otaLoss = Math.round(stayTotal * 0.18);
  const directPocket = otaLoss;

  return (
    <div className="space-y-4">
      {/* Simulator Terminal Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-[11px] font-mono tracking-tight text-text-secondary">
            SIMULATOR: DIRECT BOOKING SAVINGS CALCULATOR
          </span>
        </div>
        <span className="text-[11px] font-mono text-accent">0% OTA Commission</span>
      </div>

      {/* Room and Nights Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono text-text-muted">Select Room Type</label>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-surface/60 dark:bg-white/[0.03] border border-border/80 dark:border-white/[0.06]">
            <button
              type="button"
              onClick={() => setRoomType("deluxe")}
              className={`py-1.5 px-2 rounded text-xs font-medium transition-all duration-200 cursor-pointer ${
                roomType === "deluxe"
                  ? "bg-card dark:bg-[#1E2028] text-text-primary shadow-2xs border border-border dark:border-white/10"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Deluxe Suite
            </button>
            <button
              type="button"
              onClick={() => setRoomType("villa")}
              className={`py-1.5 px-2 rounded text-xs font-medium transition-all duration-200 cursor-pointer ${
                roomType === "villa"
                  ? "bg-card dark:bg-[#1E2028] text-text-primary shadow-2xs border border-border dark:border-white/10"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Valley Villa
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] font-mono text-text-muted">Stay Duration</label>
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-surface/60 dark:bg-white/[0.03] border border-border/80 dark:border-white/[0.06]">
            {[1, 2, 3, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNights(n)}
                className={`flex-1 py-1.5 rounded text-xs font-mono transition-all duration-200 cursor-pointer ${
                  nights === n
                    ? "bg-card dark:bg-[#1E2028] text-text-primary shadow-2xs border border-border dark:border-white/10 font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {n}N
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Financial Comparison Matrix */}
      <div className="rounded-lg p-3.5 bg-surface/40 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">{currentRoom.name} ({nights} nights)</span>
          <motion.span
            key={`${roomType}-${nights}-total`}
            initial={{ opacity: shouldReduceMotion ? 1 : 0.4, y: shouldReduceMotion ? 0 : 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-text-primary font-medium tabular-nums"
          >
            ₹{stayTotal.toLocaleString("en-IN")}
          </motion.span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-red-500/90 dark:text-red-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Typical OTA cut (18% commission)
          </span>
          <motion.span
            key={`${roomType}-${nights}-ota`}
            initial={{ opacity: shouldReduceMotion ? 1 : 0.4, y: shouldReduceMotion ? 0 : 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-red-500/90 dark:text-red-400 tabular-nums"
          >
            -₹{otaLoss.toLocaleString("en-IN")}
          </motion.span>
        </div>

        <div className="pt-2 border-t border-border/60 dark:border-white/[0.06] flex items-center justify-between">
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 size={13} />
            Direct guest retention
          </span>
          <motion.span
            key={`${roomType}-${nights}-pocket`}
            initial={{ opacity: shouldReduceMotion ? 1 : 0.4, y: shouldReduceMotion ? 0 : 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums"
          >
            +₹{directPocket.toLocaleString("en-IN")} saved
          </motion.span>
        </div>
      </div>

      {/* WhatsApp Inquiry Live Simulation */}
      <div className="p-3 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-between gap-3 text-xs">
        <div className="min-w-0">
          <div className="font-medium text-emerald-700 dark:text-emerald-300 truncate">
            WhatsApp Direct Inquiry Engine
          </div>
          <p className="text-[11px] text-text-secondary truncate mt-0.5">
            &quot;Hi Hotel Greenery View, booking {currentRoom.name} for {nights}N...&quot;
          </p>
        </div>
        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0 font-medium">
          Instant lead
        </span>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 2: Custom PMS Live Matrix Grid
   ═════════════════════════════════════════════════════ */
function PMSMatrixArtifact({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const [selectedRoom, setSelectedRoom] = useState<string>("101");

  const rooms = [
    {
      id: "101",
      name: "Room 101",
      type: "Deluxe Mountain",
      guest: "Vikram Sharma",
      status: "Occupied",
      statusColor: "bg-emerald-500",
      statusText: "text-emerald-600 dark:text-emerald-400",
      timing: "Check-out 11:00 AM",
      bill: "₹9,600",
    },
    {
      id: "102",
      name: "Room 102",
      type: "Alpine Suite",
      guest: "Ananya Roy",
      status: "Reserved",
      statusColor: "bg-amber-500",
      statusText: "text-amber-600 dark:text-amber-400",
      timing: "Check-in 2:00 PM",
      bill: "₹14,200",
    },
    {
      id: "103",
      name: "Room 103",
      type: "Valley Villa",
      guest: "Available",
      status: "Available",
      statusColor: "bg-sky-500",
      statusText: "text-sky-600 dark:text-sky-400",
      timing: "Housekeeping verified",
      bill: "₹0",
    },
    {
      id: "201",
      name: "Room 201",
      type: "Standard Queen",
      guest: "Arjun Verma",
      status: "Occupied",
      statusColor: "bg-emerald-500",
      statusText: "text-emerald-600 dark:text-emerald-400",
      timing: "Stayover · Day 2 of 3",
      bill: "₹7,200",
    },
  ];

  const active = rooms.find((r) => r.id === selectedRoom) || rooms[0];

  const roomGridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const roomCardVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="space-y-4">
      {/* Front-Desk Matrix Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-[11px] font-mono tracking-tight text-text-secondary">
            GROVE PMS: FRONT-DESK ROOM MATRIX
          </span>
        </div>
        <span className="text-[11px] font-mono text-text-muted">Live Folio Sync</span>
      </div>

      {/* Interactive Room Grid with Staggered Entrance */}
      <motion.div
        variants={shouldReduceMotion ? undefined : roomGridVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        {rooms.map((r) => {
          const isSelected = r.id === selectedRoom;
          return (
            <motion.button
              key={r.id}
              type="button"
              variants={shouldReduceMotion ? undefined : roomCardVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { y: -2, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              onClick={() => setSelectedRoom(r.id)}
              className={`p-2.5 rounded-lg border text-left cursor-pointer relative transition-[background-color,border-color,box-shadow] duration-250 ${
                isSelected
                  ? "bg-card dark:bg-[#1A1C24] border-accent shadow-2xs ring-1 ring-accent/35"
                  : "bg-surface/50 dark:bg-white/[0.03] border-border/70 dark:border-white/[0.06] hover:border-accent/30 hover:bg-surface/80 dark:hover:bg-white/[0.05]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-xs font-semibold text-text-primary">
                  {r.id}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full transition-opacity duration-200 ${r.statusColor}`} />
              </div>
              <div className="text-[11px] text-text-secondary truncate font-medium">
                {r.guest}
              </div>
              <div className={`text-[10px] font-mono mt-0.5 transition-colors duration-200 ${r.statusText}`}>
                {r.status}
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Selected Room Folio Inspector with Smooth Coordinated Transitions */}
      <div className="rounded-lg p-3.5 bg-surface/40 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] overflow-hidden min-h-[110px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between text-xs pb-2 border-b border-border/60 dark:border-white/[0.06]">
              <span className="font-semibold text-text-primary">
                {active.name} · {active.type}
              </span>
              <span className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-surface/80 dark:bg-white/[0.04] border border-border/50 dark:border-white/[0.08] ${active.statusText}`}>
                {active.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-0.5">
              <div>
                <span className="text-[10px] font-mono text-text-muted block">Guest Folio</span>
                <span className="text-text-primary font-medium">{active.guest}</span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-text-muted block">Operational State</span>
                <span className="text-text-secondary">{active.timing}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-border/40 dark:border-white/[0.04]">
              <span className="text-text-muted font-mono text-[11px]">Billed Revenue (with GST)</span>
              <motion.span
                key={active.bill}
                initial={{ opacity: shouldReduceMotion ? 1 : 0.4, y: shouldReduceMotion ? 0 : 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs font-semibold text-text-primary"
              >
                {active.bill}
              </motion.span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 3: Lighthouse Speed & SEO Audit Ring
   ═════════════════════════════════════════════════════ */
function PerformanceArtifact({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const scores = [
    { label: "Performance", score: 99 },
    { label: "Accessibility", score: 100 },
    { label: "Best practices", score: 100 },
    { label: "SEO audit", score: 100 },
  ];

  return (
    <div className="space-y-4">
      {/* Lighthouse Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="text-[11px] font-mono tracking-tight text-text-secondary">
            GOOGLE LIGHTHOUSE AUDIT: VINEETVARDHAN.DEV
          </span>
        </div>
        <span className="text-[11px] font-mono text-emerald-500 font-semibold">100% Passed</span>
      </div>

      {/* 4 Circular Gauges with Smooth Stroke Dashoffset Reveal */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {scores.map((s, idx) => (
          <div
            key={s.label}
            className="p-3 rounded-lg bg-surface/50 dark:bg-white/[0.03] border border-border/70 dark:border-white/[0.06] flex flex-col items-center justify-center text-center"
          >
            {/* Circular Gauge Ring */}
            <div className="relative w-12 h-12 flex items-center justify-center mb-1.5">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  className="stroke-surface dark:stroke-white/[0.08]"
                  strokeWidth="3"
                  fill="none"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  className="stroke-emerald-500"
                  strokeWidth="3"
                  strokeDasharray={94}
                  initial={{ strokeDashoffset: shouldReduceMotion ? 94 - (94 * s.score) / 100 : 94 }}
                  animate={{ strokeDashoffset: 94 - (94 * s.score) / 100 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.65,
                    delay: shouldReduceMotion ? 0 : 0.05 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <motion.span
                initial={{ opacity: shouldReduceMotion ? 1 : 0, scale: shouldReduceMotion ? 1 : 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.3,
                  delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute font-mono text-xs font-bold text-text-primary"
              >
                {s.score}
              </motion.span>
            </div>
            <span className="text-[11px] text-text-secondary font-medium">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Core Web Vitals Metrics */}
      <div className="rounded-lg p-3 bg-surface/40 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
        <div className="p-1.5">
          <span className="text-[10px] text-text-muted block">First Paint</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">0.4s</span>
        </div>
        <div className="p-1.5">
          <span className="text-[10px] text-text-muted block">Largest Paint</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">0.68s</span>
        </div>
        <div className="p-1.5">
          <span className="text-[10px] text-text-muted block">Layout Shift</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">0.00</span>
        </div>
        <div className="p-1.5">
          <span className="text-[10px] text-text-muted block">Edge TTFB</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">38ms</span>
        </div>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   ARTIFACT 4: Custom SaaS Architecture Matrix
   ═════════════════════════════════════════════════════ */
function SaaSArchitectureArtifact({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const [activeRole, setActiveRole] = useState<"owner" | "staff" | "guest">("owner");

  const roles = {
    owner: {
      title: "Property Owner & GM",
      permissions: [
        "Full RevPAR & occupancy analytics",
        "Staff management & permission audit",
        "Automated GST tax report generation",
        "Direct bank payout gateway configuration",
      ],
      badge: "Full administrative access",
    },
    staff: {
      title: "Front-Desk & Reservations",
      permissions: [
        "Instant check-in / check-out processing",
        "Room status matrix inspection",
        "POS billing for dining & laundry",
        "Guest folio payment collection",
      ],
      badge: "Operational desk access",
    },
    guest: {
      title: "Guest Portal Experience",
      permissions: [
        "Direct reservation confirmation",
        "Instant WhatsApp concierge link",
        "Digital room itinerary & invoice receipt",
        "Zero OTA account registration required",
      ],
      badge: "End-user portal access",
    },
  };

  const current = roles[activeRole];

  return (
    <div className="space-y-4">
      {/* Architecture Terminal Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
          <span className="text-[11px] font-mono tracking-tight text-text-secondary">
            ARCHITECTURE: ROLE-BASED ACCESS CONTROL (RBAC)
          </span>
        </div>
        <span className="text-[11px] font-mono text-text-muted">PostgreSQL RLS</span>
      </div>

      {/* Role Switcher Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-surface/60 dark:bg-white/[0.03] border border-border/80 dark:border-white/[0.06]">
        {(["owner", "staff", "guest"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setActiveRole(r)}
            className={`py-1.5 px-2 rounded text-xs font-mono capitalize cursor-pointer transition-all duration-200 ${
              activeRole === r
                ? "bg-card dark:bg-[#1E2028] text-text-primary shadow-2xs border border-border dark:border-white/10 font-semibold"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Permissions & Security Topology with Smooth Crossfade */}
      <div className="rounded-lg p-3.5 bg-surface/40 dark:bg-[#0D0E12] border border-border/80 dark:border-white/[0.06] overflow-hidden min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between text-xs pb-2 border-b border-border/60 dark:border-white/[0.06]">
              <span className="font-semibold text-text-primary">{current.title}</span>
              <span className="text-[10px] font-mono text-accent">{current.badge}</span>
            </div>

            <div className="space-y-1.5 pt-0.5">
              {current.permissions.map((perm) => (
                <div key={perm} className="flex items-center gap-2 text-xs text-text-secondary">
                  <CheckCircle2 size={12} className="text-accent shrink-0" />
                  <span>{perm}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════
   MAIN SERVICES COMPONENT
   ═════════════════════════════════════════════════════ */
export function Services() {
  const [activeId, setActiveId] = useState<string>("hospitality");
  const shouldReduceMotion = useReducedMotion();

  const activeService = useMemo(
    () => SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0],
    [activeId]
  );

  // Staggered entrance variants for left-side cards
  const cardContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.1,
      },
    },
  };

  const cardItemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Coordinated right panel variants with blur-to-sharp reveal
  const rightPanelContainerVariants = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
      filter: shouldReduceMotion ? "none" : "blur(4px)",
    },
    animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.06,
        delayChildren: 0.04,
      },
    },
    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -10,
      filter: shouldReduceMotion ? "none" : "blur(4px)",
      transition: {
        duration: 0.22,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const rightPanelItemVariants = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 8,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="services"
      className="section-padding bg-bg-subtle/50 border-t border-border/80 dark:border-white/[0.06] relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 text-[12px] font-sans font-medium text-accent mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>02 · Services &amp; expertise</span>
          </div>
          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[46px] font-semibold text-text-primary tracking-[-0.04em] leading-[1.08] sm:leading-[1.05]">
            Specialized engineering for ambitious businesses.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17.5px] text-text-secondary leading-[1.6] max-w-xl font-normal">
            From direct booking systems to custom business platforms, every deliverable is engineered with precision architecture and zero template bloat.
          </p>
        </motion.div>

        {/* 12-Column Architectural System Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column (5 Cols): 4 Interactive Discipline Modules */}
          <motion.div
            variants={shouldReduceMotion ? undefined : cardContainerVariants}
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
                  variants={shouldReduceMotion ? undefined : cardItemVariants}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -3,
                          transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                  whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border relative group cursor-pointer transition-[border-color,background-color,box-shadow] duration-250 ${
                    isActive
                      ? "bg-card dark:bg-[#121318] border-accent/70 shadow-md dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-accent/25"
                      : "bg-card/70 dark:bg-white/[0.02] border-border/80 dark:border-white/[0.06] hover:border-accent/40 hover:bg-card/90 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Subtle hover accent indicator line on card left edge */}
                  <div
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-r transition-opacity duration-200 ${
                      isActive ? "opacity-0" : "opacity-0 group-hover:opacity-60 bg-accent/40"
                    }`}
                  />

                  {/* Active indicator bar with spring physics */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceIndicator"
                      className="absolute left-0 top-3 bottom-3 w-1 bg-accent rounded-r shadow-[0_0_10px_rgba(185,130,63,0.35)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {service.number}
                      </span>
                      <h3 className="text-[16.5px] sm:text-[18px] font-semibold text-text-primary tracking-[-0.02em] leading-snug">
                        {service.shortTitle}
                      </h3>
                    </div>

                    {service.badge && (
                      <span className="text-[10px] font-sans font-medium px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20 shrink-0">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs sm:text-[13px] text-text-secondary leading-relaxed line-clamp-2">
                    {service.tagline}
                  </p>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right Column (7 Cols): Active System Inspector Console */}
          <div className="lg:col-span-7 min-h-[580px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                variants={rightPanelContainerVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="rounded-2xl bg-card dark:bg-[#121318] border border-border/80 dark:border-white/[0.08] p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden"
              >
                {/* Subtle depth gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/[0.03] to-transparent dark:from-accent/[0.05] dark:to-transparent"
                />

                <div className="relative z-10">
                  {/* Top Bar: Service Title + Icon with staggered reveal */}
                  <motion.div
                    variants={rightPanelItemVariants}
                    className="flex items-start justify-between gap-4 pb-5 border-b border-border/80 dark:border-white/[0.07]"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs font-bold text-accent">
                          MODULE {activeService.number}
                        </span>
                        {activeService.badge && (
                          <span className="text-[10.5px] font-mono px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                            {activeService.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-text-primary tracking-[-0.03em] leading-snug">
                        {activeService.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-secondary leading-[1.6]">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="w-11 h-11 rounded-lg bg-surface/80 dark:bg-white/[0.04] border border-border/80 dark:border-white/[0.08] text-accent flex items-center justify-center shrink-0 shadow-2xs">
                      <activeService.icon size={22} />
                    </div>
                  </motion.div>

                  {/* Dedicated Interactive Artifact with staggered reveal */}
                  <motion.div variants={rightPanelItemVariants} className="mt-6 pt-1">
                    {activeService.id === "hospitality" && (
                      <DirectBookingArtifact shouldReduceMotion={shouldReduceMotion} />
                    )}
                    {activeService.id === "pms" && (
                      <PMSMatrixArtifact shouldReduceMotion={shouldReduceMotion} />
                    )}
                    {activeService.id === "performance" && (
                      <PerformanceArtifact shouldReduceMotion={shouldReduceMotion} />
                    )}
                    {activeService.id === "saas" && (
                      <SaaSArchitectureArtifact shouldReduceMotion={shouldReduceMotion} />
                    )}
                  </motion.div>

                  {/* Technical Deliverables Checklist with staggered reveal */}
                  <motion.div
                    variants={rightPanelItemVariants}
                    className="mt-6 pt-5 border-t border-border/60 dark:border-white/[0.06]"
                  >
                    <div className="text-[11px] font-mono text-text-muted mb-2.5 uppercase tracking-wider">
                      Technical Deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-secondary">
                      {activeService.deliverables.map((del) => (
                        <div key={del} className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-accent shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Bottom Action Footer with staggered reveal */}
                <motion.div
                  variants={rightPanelItemVariants}
                  className="mt-8 pt-5 border-t border-border/80 dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10"
                >
                  <div className="flex items-center gap-4 text-xs font-mono text-text-muted">
                    {activeService.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="text-text-muted block text-[10px]">{m.label}</span>
                        <span className="text-text-primary font-semibold">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg font-medium text-xs transition-colors shrink-0"
                  >
                    <span>{activeService.ctaText}</span>
                    <ArrowRight size={13} />
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
