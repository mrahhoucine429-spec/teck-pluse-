"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, Calendar, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export const Hero = () => {
  const { t, dir, language } = useLanguage();
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroArticles = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("language", language)
        .order("created_at", { ascending: false })
        .limit(4);

      if (!error && data) {
        setArticles(data);
      }
      setLoading(false);
    };

    fetchHeroArticles();
  }, [language]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-card h-[400px] rounded-3xl" />
          <div className="lg:col-span-4 space-y-4">
             <div className="bg-card h-20 rounded-xl" />
             <div className="bg-card h-20 rounded-xl" />
             <div className="bg-card h-20 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const mainArticle = articles[0];
  const sideArticles = articles.slice(1);

  if (!mainArticle) return null;

  return (
    <section className="relative w-full py-10 md:py-16 overflow-hidden" dir={dir}>
      {/* Background decoration */}
      <div className={cn(
        "absolute top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10",
        dir === "rtl" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"
      )} />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Featured Article */}
          <motion.div 
            initial={{ opacity: 0, x: dir === "rtl" ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-8 relative group cursor-pointer"
          >
            <Link href={`/article/${mainArticle.slug}`} className="block relative h-full">
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-3xl shadow-xl">
                <img 
                  src={mainArticle.image_url} 
                  alt={mainArticle.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {mainArticle.category}
                    </span>
                    <span className="flex items-center gap-1 text-white/80 text-xs font-medium">
                      <TrendingUp className="w-3 h-3 text-accent" /> {t("hero_trending")}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 group-hover:text-primary transition-colors line-clamp-2">
                    {mainArticle.title}
                  </h2>
                  
                  <p className="text-white/70 text-sm md:text-lg max-w-2xl line-clamp-2 mb-6 font-medium">
                    {mainArticle.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 text-white/60 text-xs font-semibold uppercase tracking-widest">
                    <span>{mainArticle.author}</span>
                    <span className="w-1 h-1 bg-white/40 rounded-full" />
                    <span>{new Date(mainArticle.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Side Featured / Trending List */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" /> {t("top_stories")}
              </h3>
              <Link href="/trending" className="text-xs font-bold text-primary hover:underline flex items-center">
                {t("view_all")} <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              {sideArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`} className="group flex gap-4 items-start p-2 rounded-xl transition-colors hover:bg-card">
                  <div className="relative w-24 h-24 overflow-hidden rounded-xl flex-shrink-0">
                    <img 
                      src={article.image_url} 
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col gap-1 overflow-hidden">
                    <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{article.category}</span>
                    <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-auto text-[10px] text-muted-foreground font-medium">
                      <Calendar className="w-3 h-3" /> {new Date(article.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Ad Placeholder - Hidden until content */}
            <div className="mt-auto min-h-[50px] w-full" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

