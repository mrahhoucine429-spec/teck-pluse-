"use client";
import React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="relative">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
          <Zap className="text-white w-6 h-6 fill-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent rounded-lg border-2 border-background" />
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-black tracking-tighter leading-none">TECH<span className="text-primary">PULSE</span></span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Premium Media</span>
      </div>
    </Link>
  );
};
