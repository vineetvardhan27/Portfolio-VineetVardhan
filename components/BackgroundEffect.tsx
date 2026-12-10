"use client";

import React from "react";

/**
 * BackgroundEffect
 *
 * Apple Architectural Studio Backdrop:
 * - Warm alabaster paper (#F7F6F2) in light mode and pitch obsidian (#000000) in dark mode.
 * - Overhead gallery key light + whisper-quiet copper ambient horizon reflections.
 * - Ultra-fine static matte texture to eliminate gradient banding on OLED/P3 displays.
 * - Zero grid lines, zero dots, zero heavy blurred blobs, fixed -z-10 pointer-events-none.
 */
export function BackgroundEffect() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Primary Canvas Base */}
      <div className="absolute inset-0 bg-bg transition-colors duration-300" />

      {/* 2. Overhead Key Light Dome (Light Mode) */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 90% 52% at 50% -10%, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.35) 48%, transparent 76%)",
            "radial-gradient(ellipse 56% 42% at 84% 10%, rgba(185, 130, 63, 0.055) 0%, transparent 68%)",
            "radial-gradient(ellipse 64% 48% at 14% 82%, rgba(185, 130, 63, 0.038) 0%, transparent 72%)",
          ].join(", "),
        }}
      />

      {/* 3. Studio Titanium Overhead Sheen & Warm Horizon (Dark Mode) */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 88% 48% at 50% -14%, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.025) 42%, transparent 72%)",
            "radial-gradient(ellipse 52% 40% at 78% 12%, rgba(201, 149, 82, 0.068) 0%, transparent 68%)",
            "radial-gradient(ellipse 58% 45% at 18% 84%, rgba(201, 149, 82, 0.038) 0%, transparent 72%)",
            "radial-gradient(ellipse 92% 88% at 50% 45%, transparent 56%, rgba(0, 0, 0, 0.55) 100%)",
          ].join(", "),
        }}
      />

      {/* 4. Whisper-Quiet Anodized Matte Grain (eliminates 8-bit OLED banding) */}
      <div
        className="absolute inset-0 opacity-[0.022] dark:opacity-[0.032] mix-blend-multiply dark:mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />
    </div>
  );
}
