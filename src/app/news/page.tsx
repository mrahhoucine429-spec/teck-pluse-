"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createClient } from "@/lib/supabase/client";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";
import { Newspaper, Bell, TrendingUp } from "lucide-react";

export default function NewsPage() {
  const { language, dir, t } = useLanguage();
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("language", language)
        .ilike("category", "%News%")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setArticles(data.map(a => ({
          ...a,
          image: a.image_url,
          date: new Date(a.created_at).toLocaleDateString()
        })));
      }
      setLoading(false);
    };

    fetchArticles();
  }, [language]);

  return (
    <div className="flex flex-col" dir={dir}>
      <PremiumAd position="top" />
      <header className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-4 border-foreground">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4 font-black uppercase tracking-[0.2em] text-xs">
                <Bell className="w-4 h-4 animate-bounce" />
                {language === "ar" ? "تغطية مباشرة" : "Live Coverage"}
              </div>
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">{t("nav_news")}</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-sm font-medium">
              {language === "ar" ? "ابقَ على اطلاع بأحدث التطورات في عالم التكنولوجيا لحظة بلحظة." : "Stay informed with the latest developments in the tech world moment by moment."}
            </p>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="relative max-w-4xl mx-auto pl-8 md:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-24">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : articles.length === 0 ? (
               <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                <p className="text-muted-foreground">{language === "ar" ? "لا توجد أخبار حالياً." : "No news found yet."}</p>
              </div>
            ) : (
              articles.map((article, index) => (
                <div key={article.slug} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute left-[-37px] md:left-1/2 top-4 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 z-10" />
                  
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                      <div className={`flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-primary ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                        <span>{article.date}</span>
                        <TrendingUp className="w-3 h-3" />
                      </div>
                      <h2 className={`text-2xl font-black leading-tight hover:text-primary transition-colors cursor-pointer ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <a href={`/article/${article.slug}`}>{article.title}</a>
                      </h2>
                      <p className={`text-muted-foreground text-sm leading-relaxed line-clamp-2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="w-full md:w-1/2">
                      <div className="aspect-video rounded-3xl overflow-hidden border border-border shadow-2xl hover:border-primary/50 transition-all">
                        <img src={article.image} className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* Mid Ad Injection after 2nd item */}
                  {index === 1 && (
                    <div className="my-24 py-12 border-y border-border/50">
                      <PremiumAd position="mid" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <ReadAlso />
        <PremiumAd position="bottom" />
      </main>
    </div>
  );
}
