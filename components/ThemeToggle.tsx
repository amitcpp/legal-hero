"use client";

import { Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored === "dark" || (!stored && prefersDark);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  // Avoid hydration mismatch — don't render until mounted
  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="fixed right-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full
        bg-white/80 shadow-lg backdrop-blur-md transition-all duration-300
        hover:scale-110 hover:shadow-xl
        dark:bg-[#2A2D47]/80 dark:shadow-indigo-500/10"
    >
      {dark ? (
        <Sun className="h-5 w-5 text-amber-400" />
      ) : (
        <Moon className="h-5 w-5 text-[#4F5FE6]" />
      )}
    </button>
  );
}
