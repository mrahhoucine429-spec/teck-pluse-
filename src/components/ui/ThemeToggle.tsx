"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/50 backdrop-blur-sm transition-all duration-500 hover:bg-muted group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden",
      )}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <Sun className="h-5 w-5 rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
        <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100 text-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
