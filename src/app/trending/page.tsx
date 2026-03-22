"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { TrendingUp } from "lucide-react";

export default function TrendingPage() {
  const { language, dir, t } = useLanguage();
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("language", language)
        .order("created_at", { ascending: false })
        .limit(10);

      if (!error && data) {
        setArticles(data);
      }
      setLoading(false);
    };

    fetchTrending();
  }, [language]);

  return (
    <div className="flex flex-col" dir={dir}>
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            <span className="text-primary font-bold uppercase tracking-widest text-sm">
              {language === "ar" ? "الأكثر رواجاً" : "Trending Now"}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            {t("top_stories")}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl">
            {language === "ar" 
              ? "استكشف أكثر المواضيع تفاعلاً وأهم القصص التقنية لهذا الأسبوع." 
              : "Explore the most engaging topics and top tech stories of the week."}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : articles.length === 0 ? (
               <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                <p className="text-muted-foreground">{language === "ar" ? "لا توجد قصص رائجة حالياً." : "No trending stories found yet."}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {articles.map((article) => (
                  <ArticleCard 
                    key={article.id}
                    title={article.title}
                    category={article.category}
                    image={article.image_url}
                    excerpt={article.excerpt}
                    author={article.author}
                    date={new Date(article.created_at).toLocaleDateString()}
                    slug={article.slug}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
        </div>
      </main>
    </div>
  );
}
