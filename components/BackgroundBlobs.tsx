"use client";

import React from "react";

/**
 * Decorative elongated pill-shaped blobs matching the reference image.
 * Each blob is a rounded-full div in a lighter shade of the background,
 * scattered at various angles behind the hero content.
 */
export function BackgroundBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* ── Top-right area — two stacked elongated pills ────────── */}
      <div
        className="absolute h-[52px] w-[320px] rounded-full bg-[#D3DAE9]/55 dark:bg-slate-700/20"
        style={{ top: "8%", right: "-3%", transform: "rotate(-5deg)" }}
      />
      <div
        className="absolute h-[44px] w-[260px] rounded-full bg-[#D3DAE9]/40 dark:bg-slate-700/15"
        style={{ top: "14%", right: "5%", transform: "rotate(-3deg)" }}
      />

      {/* ── Mid-right pill ──────────────────────────────────────── */}
      <div
        className="absolute h-[48px] w-[200px] rounded-full bg-[#CDD5E6]/50 dark:bg-slate-700/15"
        style={{ top: "38%", right: "0%", transform: "rotate(4deg)" }}
      />

      {/* ── Top-left elongated pill ─────────────────────────────── */}
      <div
        className="absolute h-[46px] w-[280px] rounded-full bg-[#D3DAE9]/40 dark:bg-slate-700/15"
        style={{ top: "22%", left: "-4%", transform: "rotate(-2deg)" }}
      />

      {/* ── Centre-left small accent blob ───────────────────────── */}
      <div
        className="absolute h-[38px] w-[160px] rounded-full bg-[#D0D8EB]/45 dark:bg-slate-700/12"
        style={{ top: "52%", left: "2%", transform: "rotate(5deg)" }}
      />

      {/* ── Bottom-left large pill ──────────────────────────────── */}
      <div
        className="absolute h-[54px] w-[300px] rounded-full bg-[#D0D8EC]/40 dark:bg-slate-700/15"
        style={{ bottom: "18%", left: "-6%", transform: "rotate(3deg)" }}
      />

      {/* ── Bottom-right pill ───────────────────────────────────── */}
      <div
        className="absolute h-[48px] w-[260px] rounded-full bg-[#CDD5E6]/35 dark:bg-slate-700/12"
        style={{ bottom: "6%", right: "-2%", transform: "rotate(8deg)" }}
      />

      {/* ── Soft radial glow overlays ───────────────────────────── */}
      <div
        className="absolute h-[500px] w-[500px] rounded-full bg-[#DDE4F2]/30 blur-[80px] dark:bg-indigo-900/10"
        style={{ top: "10%", left: "5%" }}
      />
      <div
        className="absolute h-[400px] w-[400px] rounded-full bg-[#D8E0F0]/25 blur-[80px] dark:bg-indigo-900/8"
        style={{ bottom: "5%", right: "10%" }}
      />
    </div>
  );
}
