"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";
import { Clock, User as UserIcon, Calendar } from "lucide-react";

export default function PhonesPage() {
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
        .ilike("category", "%Phone%")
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
      <header className="bg-gradient-to-b from-card to-background border-b border-border py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">
            {language === "ar" ? "أخبار التقنية" : "Tech News"}
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tighter">
            {t("nav_phones")}
          </h1>
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl leading-relaxed">
            {language === "ar" ? "تغطية حصرية لأحدث الهواتف الذكية، التسريبات، والمراجعات المتعمقة في مكان واحد." : "Exclusive coverage of the latest smartphones, leaks, and deep-dive reviews all in one place."}
          </p>
        </div>
        
        {/* Abstract background detail */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-10" />
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto space-y-16">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : articles.length === 0 ? (
             <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border px-8">
              <p className="text-muted-foreground text-lg italic">{language === "ar" ? "نحن نعمل على جلب أحدث الهواتف لك حالياً..." : "We are currently working on bringing you the latest phones..."}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12">
              {articles.map((article, index) => (
                <article key={article.slug} className="group relative flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-full md:w-[450px] aspect-video rounded-3xl overflow-hidden border border-border shadow-2xl shadow-primary/5 shrink-0">
                    <img 
                      src={article.image} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                  </div>
                  <div className="flex flex-col gap-4 py-2">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      <span className="text-primary bg-primary/10 px-3 py-1 rounded-full">{article.category}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                    </div>
                    <h2 className="text-3xl font-black leading-tight group-hover:text-primary transition-colors cursor-pointer">
                      <a href={`/article/${article.slug}`}>{article.title}</a>
                    </h2>
                    <p className="text-muted-foreground leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    <a 
                      href={`/article/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:gap-4 transition-all"
                    >
                      {language === "ar" ? "اقرأ المزيد" : "Read More"}
                    </a>
                  </div>
                  
                  {/* Mid Ad Injection */}
                  {index === 1 && (
                    <div className="col-span-full py-8 w-full border-y border-border/50 my-4 bg-muted/20 rounded-3xl">
                      <PremiumAd position="mid" />
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          <ReadAlso />
          <PremiumAd position="bottom" />
        </div>
      </main>
    </div>
  );
}
