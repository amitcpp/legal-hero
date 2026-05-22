"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { motion } from "framer-motion";
import {
  Gavel,
  FileText,
  ListChecks,
  Receipt,
} from "lucide-react";
import { FloatingCard } from "@/components/FloatingCard";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";

/* ------------------------------------------------------------------ */
/*  Framer Motion helpers                                              */
/* ------------------------------------------------------------------ */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const cardFade = (delay: number) => ({
  hidden: { opacity: 0, scale: 0.85, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
});

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#E8EDF5] dark:bg-[#14162E]">
      {/* decorative background */}
      <BackgroundBlobs />

      <div className="relative mx-auto flex min-h-screen max-w-[1440px] items-center px-6 py-20 lg:px-16 xl:px-24">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-4">

          {/* ── Left column: text ─────────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[520px]"
          >
            <motion.h1
              variants={fadeUp}
              className={cn("text-[2.5rem] font-medium leading-[1.18] tracking-[-0.01em] text-[#9398B0] sm:text-[2.9rem] lg:text-[3.4rem] dark:text-slate-400")}
            >
              A single platform to{" "}
              <br className="hidden lg:block" />
              <span className="font-extrabold text-[#2A2D47] dark:text-white">
                manage
              </span>{" "}
              every part of
              <br />
              your{" "}
              <span className="font-extrabold text-[#4F5FE6] dark:text-indigo-400">
                legal work
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className={cn("mt-7 max-w-[420px] text-[15px] leading-relaxed text-[#8B8FA8] dark:text-slate-400 sm:text-base")}
            >
              Track matters, coordinate schedules, manage
              clients, centralize documents, and handle
              communication – all in one system.
            </motion.p>
          </motion.div>

          {/* ── Right column: floating cards ──────────────────────── */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="relative hidden min-h-[560px] md:block lg:min-h-[620px]"
          >
            {/*
              Reference positioning (approximate % within right column):
              Billing:    centre-right, high,    -22deg rotation, blue
              Matters:    left side, mid,        -12deg rotation, orange
              Portal:     centre-right, mid,     -3deg rotation,  lavender card
              Tasks:      centre-left, lower,    -5deg rotation,  dark navy
              Documents:  far right, bottom,     -6deg rotation,  dark navy (overflows)
            */}

            {/* Billing — blue pill, upper-centre-right */}
            <motion.div variants={cardFade(0.15)}>
              <FloatingCard
                tone="blue"
                rotation={-22}
                icon={<Receipt className="h-7 w-7" strokeWidth={2} />}
                label="Billing"
                className="left-[30%] top-[8%]"
                animationDelay="0s"
              />
            </motion.div>

            {/* Matters — orange pill, mid-left */}
            <motion.div variants={cardFade(0.3)}>
              <FloatingCard
                tone="orange"
                rotation={-12}
                icon={<Gavel className="h-7 w-7" strokeWidth={2} />}
                label="Matters"
                className="left-[-5%] top-[44%]"
                animationDelay="1s"
              />
            </motion.div>

            {/* John Doe Portal — lavender card, centre-right */}
            <motion.div variants={cardFade(0.45)}>
              <FloatingCard
                variant="portal"
                rotation={-3}
                className="left-[25%] top-[38%]"
                animationDelay="2s"
              />
            </motion.div>

            {/* Tasks — dark pill, lower-centre-left */}
            <motion.div variants={cardFade(0.6)}>
              <FloatingCard
                tone="dark"
                rotation={-5}
                icon={<ListChecks className="h-7 w-7" strokeWidth={2} />}
                label="Tasks"
                className="left-[8%] top-[70%]"
                animationDelay="3s"
              />
            </motion.div>

            {/* Documents — dark pill, lower-right (overflows edge) */}
            <motion.div variants={cardFade(0.75)}>
              <FloatingCard
                tone="dark"
                rotation={-6}
                icon={<FileText className="h-7 w-7" strokeWidth={2} />}
                label="Documents"
                className="left-[48%] top-[76%]"
                animationDelay="4s"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
