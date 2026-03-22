"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";
import { LayoutGrid, AppWindow, Zap } from "lucide-react";

export default function AppsPage() {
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
        .ilike("category", "%App%")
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
      <header className="bg-card border-b border-border py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
            <AppWindow className="w-3 h-3" />
            {language === "ar" ? "برمجيات وأدوات" : "Software & Tools"}
          </div>
          <h1 className="text-5xl font-black uppercase">{t("nav_apps")}</h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-xl">
            {language === "ar" ? "دليلك الشامل لأفضل التطبيقات التي ستجعل حياتك الرقمية أسهل وأكثر إنتاجية." : "Your comprehensive guide to the best apps that will make your digital life easier and more productive."}
          </p>
        </div>
        
        {/* Background Graphic */}
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/5 rounded-full -mr-64 -mt-64 blur-[100px]" />
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : articles.length === 0 ? (
             <div className="col-span-full text-center py-20 bg-card rounded-3xl border border-dashed border-border">
              <p className="text-muted-foreground">{language === "ar" ? "نحن نبحث عن أفضل التطبيقات لك..." : "We are scouting for the best apps for you..."}</p>
            </div>
          ) : (
            articles.map((article, index) => (
              <React.Fragment key={article.slug}>
                <Link 
                  href={`/article/${article.slug}`}
                  className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={article.image} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow gap-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/60">{article.category}</span>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{article.excerpt}</p>
                  </div>
                </Link>

                {/* Conditional Ad after 3rd item */}
                {index === 2 && (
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
