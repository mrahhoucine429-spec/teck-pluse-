"use client";

import React from "react";
import { useLanguage } from "../providers/LanguageProvider";

interface PremiumAdProps {
  position: "top" | "mid" | "bottom";
}

export function PremiumAd({ position }: PremiumAdProps) {
  const { language } = useLanguage();

  const getLabel = () => {
    if (language === "ar") {
      return position === "top" ? "إعلان علوي مميز" : position === "mid" ? "مساحة إعلانية" : "إعلان سفلي";
    }
    return position === "top" ? "Top Premium Ad" : position === "mid" ? "Advertisement" : "Bottom Ad";
  };

  return (
    <div className="w-full py-4 px-4 overflow-hidden">
      <div className="relative w-full h-32 md:h-40 bg-gradient-to-r from-secondary/5 via-secondary/10 to-secondary/5 border border-dashed border-secondary/20 rounded-3xl flex items-center justify-center group cursor-pointer transition-all hover:border-primary/30">
        <div className="absolute top-2 right-4 text-[10px] font-black uppercase text-secondary/40 tracking-widest leading-none">
          {language === "ar" ? "إعلان" : "AD"}
        </div>
        
        <div className="text-center space-y-2">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-secondary/60 group-hover:text-primary/60 transition-colors">
            {getLabel()}
          </p>
          <div className="h-[2px] w-8 mx-auto bg-primary/20 group-hover:w-16 transition-all duration-500" />
        </div>

        {/* Decorative elements */}
        <div className="absolute -left-10 -top-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all" />
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-all" />
      </div>
    </div>
  );
}
