"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";
import { Layers } from "lucide-react";

export default function ArticlesPage() {
  const { t, dir, language } = useLanguage();
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get("category");
  
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      setError(null);
      try {
        const supabase = createClient();
        let query = supabase
          .from("articles")
          .select("*")
          .eq("language", language);
        
        if (categoryFilter) {
          query = query.ilike("category", `%${categoryFilter}%`);
        }
        
        const { data, error: supabaseError } = await query.order("created_at", { ascending: false });

        if (supabaseError) {
          setError(supabaseError.message);
        } else if (data) {
          setArticles(data);
        }
      } catch (err: any) {
        setError(err.message || "An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [language, categoryFilter]);

  return (
    <div className="flex flex-col" dir={dir}>
      <PremiumAd position="top" />
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
              {language === "ar" ? "الأرشيف الكامل" : "Full Archive"}
            </span>
          </div>
          <h1 className="text-5xl font-black uppercase">
            {categoryFilter ? (language === "ar" ? `${categoryFilter}` : categoryFilter) : t("nav_articles")}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl">
            {categoryFilter 
              ? (language === "ar" ? `استكشف أحدث المقالات في قسم ${categoryFilter}.` : `Explore the latest articles in the ${categoryFilter} category.`)
              : (language === "ar" ? "آخر الأخبار والتحليلات التقنية من قاعدة البيانات." : "Latest news and tech insights from the database.")}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-12 space-y-16">
            {error && (
              <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl">
                <strong>Error:</strong> {error}
              </div>
            )}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : !articles || articles.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border px-8">
                <p className="text-muted-foreground text-lg italic">No articles found in this section. / لم نجد مقالات في هذا القسم.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {articles.map((article: any, index: number) => (
                  <React.Fragment key={article.id}>
                    <div className={`${index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                      <ArticleCard 
                        title={article.title}
                        category={article.category}
                        image={article.image_url}
                        excerpt={article.excerpt}
                        author={article.author}
                        date={new Date(article.created_at).toLocaleDateString()}
                        slug={article.slug}
                      />
                    </div>
                    
                    {/* Position Mid Ad after 6th item */}
                    {index === 5 && (
                      <div className="col-span-full py-8">
                        <PremiumAd position="mid" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            <ReadAlso />
            <PremiumAd position="bottom" />
          </div>
        </div>
      </main>
    </div>
  );
}
