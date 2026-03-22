"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "../providers/LanguageProvider";
import { ChevronRight, ArrowLeftRight } from "lucide-react";

export function ReadAlso({ currentSlug }: { currentSlug?: string }) {
  const { language, dir } = useLanguage();
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    const fetchRelated = async () => {
      const supabase = createClient();
      let query = supabase
        .from("articles")
        .select("title, slug, category, image_url")
        .eq("language", language)
        .limit(3);
      
      if (currentSlug) {
        query = query.neq("slug", currentSlug);
      }

      const { data } = await query;
      if (data) setArticles(data);
    };

    fetchRelated();
  }, [language, currentSlug]);

  if (articles.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-border">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <ArrowLeftRight className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-black uppercase tracking-tight">
          {language === "ar" ? "اقرأ أيضاً" : "Read Also"}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Link 
            key={article.slug}
            href={`/article/${article.slug}`}
            className="group flex flex-col gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <img 
                src={article.image_url} 
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase text-primary tracking-widest bg-primary/10 px-2 py-0.5 rounded-md">
                {article.category}
              </span>
              <h4 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
