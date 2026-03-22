"use client";

import React, { useEffect, useState } from "react";
import { TrendingUp, Award, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createClient } from "@/lib/supabase/client";

export const Sidebar = ({ className }: { className?: string }) => {
  const { t, dir, language } = useLanguage();
  const [trending, setTrending] = useState<any[]>([]);

  useEffect(() => {
    const fetchTrending = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("language", language)
        .order("created_at", { ascending: false })
        .limit(4);

      if (!error && data) setTrending(data);
    };
    fetchTrending();
  }, [language]);

  const CATEGORIES = [
    { en: "Smartphones", ar: "هواتف ذكية", href: "/phones" },
    { en: "Laptops", ar: "حواسيب محمولة", href: "/articles?category=Laptops" },
    { en: "AI", ar: "ذكاء اصطناعي", href: "/articles?category=AI" },
    { en: "Gaming", ar: "ألعاب", href: "/articles?category=Gaming" },
    { en: "Software", ar: "برمجيات", href: "/articles?category=Software" },
    { en: "Reviews", ar: "مراجعات", href: "/reviews" },
  ];

  return (
    <aside className={cn("space-y-8", className)} dir={dir}>
      {/* Ad Placeholder 1 */}
      <div className="w-full bg-muted/30 border border-dashed border-border rounded-2xl h-64 flex flex-col items-center justify-center text-[10px] font-bold text-muted-foreground/50 tracking-[0.2em] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative z-10">{t("advertisement") || "ADVERTISEMENT"}</span>
        <span className="text-[8px] mt-1 opacity-50 px-3 py-0.5 border border-border rounded-full uppercase tracking-widest">{t("place_here") || "Place Here"}</span>
      </div>

      {/* Trending Posts Widget */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" /> {t("trending_now")}
        </h3>
        <div className="space-y-6">
          {trending.map((article, i) => (
            <Link key={article.id} href={`/article/${article.slug}`} className="flex gap-4 group">
              <span className="text-2xl font-black text-muted-foreground/20 group-hover:text-primary/40 transition-colors">
                0{i + 1}
              </span>
              <div className="space-y-1 overflow-hidden">
                <span className="text-[10px] text-primary uppercase font-bold">{article.category}</span>
                <p className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories Widget */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4">{t("categories")}</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.en} 
              href={cat.href} 
              className="px-3 py-1.5 bg-muted/50 border border-border rounded-lg text-xs font-medium hover:bg-primary hover:text-white hover:border-primary transition-all"
            >
              {dir === "rtl" ? cat.ar : cat.en}
            </Link>
          ))}
        </div>
      </div>

      {/* Sticky Ad Placeholder */}
      <div className="sticky top-24 w-full bg-primary/5 border border-dashed border-primary/20 rounded-2xl h-80 flex flex-col items-center justify-center text-[10px] font-bold text-primary/30 tracking-[0.2em] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative z-10">{t("advertisement") || "ADVERTISEMENT"}</span>
        <span className="text-[8px] mt-1 opacity-50 px-3 py-0.5 border border-primary/20 rounded-full uppercase tracking-widest">{t("sticky_promo") || "Sticky Promo"}</span>
      </div>
    </aside>
  );
};

