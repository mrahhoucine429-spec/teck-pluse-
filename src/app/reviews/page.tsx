"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createClient } from "@/lib/supabase/client";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";
import { Star, TrendingDown, TrendingUp, Award } from "lucide-react";

export default function ReviewsPage() {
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
        .ilike("category", "%Review%") // Match "Review" or "مراجعة" etc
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
      <header className="bg-primary py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-8 h-8 text-primary-foreground/80" />
            <span className="font-black uppercase tracking-[0.4em] text-sm opacity-80">
              {language === "ar" ? "مختبر المراجعات" : "Review Lab"}
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic">
            {t("nav_reviews")}
          </h1>
          <p className="mt-8 text-xl max-w-2xl font-medium opacity-90 leading-relaxed">
            {language === "ar" ? "تقييماتنا لا تعتمد على الشائعات. نحن نختبر كل شيء حتى النهاية لنعطيك الخلاصة." : "Our reviews aren't based on rumors. We test everything to the limit to give you the bottom line."}
          </p>
        </div>
        
        {/* Abstract shapes */}
        <div className="absolute right-0 top-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/20 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {loading ? (
            <div className="col-span-full flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            </div>
          ) : articles.length === 0 ? (
             <div className="col-span-full text-center py-20 bg-card rounded-3xl border border-dashed border-border px-8">
              <p className="text-muted-foreground">{language === "ar" ? "نحن نختبر أجهزة جديدة حالياً..." : "We are testing new gadgets right now..."}</p>
            </div>
          ) : (
            articles.map((article, index) => (
              <React.Fragment key={article.slug}>
                <Link 
                  href={`/article/${article.slug}`}
                  className="group relative bg-card border-t-8 border-t-primary border-x border-b border-border p-8 rounded-3xl hover:-translate-y-2 transition-all hover:shadow-2xl"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-primary flex flex-col items-center justify-center text-white shrink-0">
                      <span className="text-2xl font-black leading-none">9.0</span>
                      <span className="text-[8px] font-black uppercase tracking-widest mt-1">Score</span>
                    </div>
                    <div className="flex gap-1 text-primary">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-muted-foreground line-clamp-3 leading-relaxed text-sm">
                      {article.excerpt}
                    </p>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{article.date}</span>
                    <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                      <TrendingUp className="w-4 h-4 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </Link>

                {/* Ads injection */}
                {index === 1 && (
                  <div className="col-span-full">
                    <PremiumAd position="mid" />
                  </div>
                )}
              </React.Fragment>
            ))
          )}
        </div>

        <ReadAlso />
        <PremiumAd position="bottom" />
      </main>
    </div>
  );
}
