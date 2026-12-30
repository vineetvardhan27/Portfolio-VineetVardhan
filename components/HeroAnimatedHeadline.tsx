"use client";

import React from "react";

interface HeroAnimatedHeadlineProps {
  line1: string;
  accentWord: string;
  line2AfterAccent: string;
}

export function HeroAnimatedHeadline({
  line1,
  accentWord,
  line2AfterAccent,
  line2BeforeAccent,
}: HeroAnimatedHeadlineProps & { line2BeforeAccent?: string }) {
  return (
    <h1 className="text-[clamp(2.125rem,3.65vw,3.25rem)] font-semibold text-text-primary tracking-[-0.03em] leading-[1.06] max-w-[19ch]">
      <span
        className="block animate-hero-enter"
        style={{ "--hero-delay": "40ms" } as React.CSSProperties}
      >
        {line1}{" "}
      </span>
      <span
        className="block mt-1 animate-hero-enter"
        style={{ "--hero-delay": "95ms" } as React.CSSProperties}
      >
        {line2BeforeAccent ? `${line2BeforeAccent} ` : null}
        <span className="text-accent">{accentWord}</span> {line2AfterAccent}
      </span>
    </h1>
  );
}
