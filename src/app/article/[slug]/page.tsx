"use client";

import React, { useEffect, useState, use } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Clock, Share2, Bookmark, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createClient } from "@/lib/supabase/client";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { dir, language } = useLanguage();
  const resolvedParams = use(params);
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", resolvedParams.slug)
        .single();

      if (!error && data) {
        setArticle(data);
      }
      setLoading(false);
    };

    fetchArticle();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h1 className="text-2xl font-bold">Article not found / المقال غير موجود</h1>
        <Link href="/articles" className="text-primary hover:underline">Go back to articles</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col" dir={dir}>
      <PremiumAd position="top" />
      {/* Article Header */}
      <div className="bg-card/50 border-b border-border py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-6">
            <Link href="/">{language === "ar" ? "الرئيسية" : "Home"}</Link>
            <ChevronRight className={`w-3 h-3 text-muted-foreground ${dir === "rtl" ? "rotate-180" : ""}`} />
            <Link href="/articles">{language === "ar" ? "المقالات" : "Articles"}</Link>
            <ChevronRight className={`w-3 h-3 text-muted-foreground ${dir === "rtl" ? "rotate-180" : ""}`} />
            <span className="text-muted-foreground">{article.category}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-8">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800" />
              <div className="flex flex-col">
                <span className="font-bold text-foreground">{article.author}</span>
                <span className="text-xs text-muted-foreground">{language === "ar" ? "محرر التقنية" : "Tech Editor"}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> 
                {new Date(article.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Article Content */}
          <div className="lg:col-span-8">
            {article.image_url && (
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
                <img 
                  src={article.image_url} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <PremiumAd position="mid" />

            <article className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-muted-foreground mt-12">
              <div className="whitespace-pre-wrap leading-relaxed text-foreground">
                {article.content}
              </div>
            </article>

            {/* Social Share & Actions */}
            <div className="border-t border-border mt-16 pt-8 flex items-center justify-between">
              <div className="flex gap-4">
                <button className="flex items-center gap-2 bg-primary text-white font-bold px-4 py-2 rounded-xl text-sm">
                  <Share2 className="w-4 h-4" /> {language === "ar" ? "مشاركة" : "Share"}
                </button>
                <button className="p-2 bg-card border border-border rounded-xl text-foreground hover:text-primary transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            <ReadAlso currentSlug={article.slug} />
            <PremiumAd position="bottom" />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>

        </div>
      </main>
    </div>
  );
}

