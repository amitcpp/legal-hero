"use client";

import React from "react";
import { cn } from "@/lib/cn";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Colour presets for default pill variants                           */
/* ------------------------------------------------------------------ */
const toneStyles = {
  blue: "bg-[#4F5FE6] text-white",
  orange: "bg-[#E8873A] text-white",
  dark: "bg-[#232541] text-[#E8873A]",
} as const;

const iconToneStyles = {
  blue: "text-white",
  orange: "text-white",
  dark: "text-[#E8873A]",
} as const;

export type FloatingCardTone = keyof typeof toneStyles;

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */
interface FloatingCardBaseProps {
  rotation?: number;
  className?: string;
  animationDelay?: string;
}

interface DefaultVariantProps extends FloatingCardBaseProps {
  variant?: "default";
  tone: FloatingCardTone;
  icon: React.ReactNode;
  label: string;
}

interface PortalVariantProps extends FloatingCardBaseProps {
  variant: "portal";
  tone?: never;
  icon?: never;
  label?: never;
}

type FloatingCardProps = DefaultVariantProps | PortalVariantProps;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/*                                                                     */
/*  Structure: outer wrapper (absolute + rotation)                     */
/*             → inner card  (float animation + visuals)               */
/*                                                                     */
/*  This separation ensures the CSS float animation doesn't override   */
/*  the rotation transform.                                            */
/* ------------------------------------------------------------------ */
export function FloatingCard(props: FloatingCardProps) {
  const {
    rotation = 0,
    className,
    animationDelay = "0s",
    ...rest
  } = props;

  const isPortal = rest.variant === "portal";

  /* ── Portal card ──────────────────────────────────────────────── */
  if (isPortal) {
    return (
      <div
        className={cn("absolute", className)}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div
          className={cn(
            "flex items-center rounded-2xl shadow-xl select-none",
            "bg-[#D8D3E8]/60 backdrop-blur-md",
            "transition-transform duration-300 hover:scale-105",
            "animate-float",
          )}
          style={{
            animationDelay,
            width: "300px",
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3.5">
            {/* avatar */}
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#E8873A]">
              <Image
                src="/avatar.png"
                alt="John Doe"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>

            {/* vertical purple accent bar */}
            <div className="h-10 w-[3px] shrink-0 rounded-full bg-[#4F5FE6]" />

            {/* text content */}
            <div className="flex flex-col leading-tight">
              <span className="text-[13px] font-bold text-[#2A2D47]">
                John Doe – Portal
              </span>
              <span className="mt-0.5 text-[11px] leading-[1.3] text-[#4F5FE6]">
                Hey! Could you please review a
                <br />
                document for me?
              </span>
              <span className="mt-1 text-[10px] font-medium text-[#8C8CA1]">
                MAT-2237 · 2 h ago
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Default pill variant ─────────────────────────────────────── */
  const { tone, icon, label } = rest as DefaultVariantProps;

  return (
    <div
      className={cn("absolute", className)}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div
        className={cn(
          "flex items-center rounded-full shadow-xl select-none",
          "transition-transform duration-300 hover:scale-105",
          "animate-float",
          toneStyles[tone],
        )}
        style={{
          animationDelay,
          minWidth: "240px",
        }}
      >
        <div className="flex items-center gap-3.5 px-8 py-4">
          <span className={cn("flex h-7 w-7 items-center justify-center", iconToneStyles[tone])}>
            {icon}
          </span>
          <span className="text-xl font-bold tracking-wide whitespace-nowrap">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
