"use client";

import { Hero } from "@/components/sections/Hero";
import { Sidebar } from "@/components/layout/Sidebar";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PremiumAd } from "@/components/ui/PremiumAd";
import { ReadAlso } from "@/components/ui/ReadAlso";

const MOCK_ARTICLES = {
  en: [
    {
      title: "Google Pixel 9: The Most Refined Android Experience Yet",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop",
      excerpt: "Google's latest flagship focuses on AI integration and a premium hardware design that finally matches its software ambition.",
      author: "James Wilson",
      date: "4 Hours Ago",
      slug: "pixel-9-review",
    },
    {
      title: "Best Laptop Apps for Remote Work Productivity in 2024",
      category: "Apps",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop",
      excerpt: "From AI-powered note-taking to distributed team collaboration, these apps are essential for the modern professional.",
      author: "Elena Rossi",
      date: "6 Hours Ago",
      slug: "productivity-apps",
    },
    {
      title: "Sony WH-1000XM6: Everything We Know So Far",
      category: "Gadgets",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      excerpt: "Rumors suggest a new design and even better noise cancellation for Sony's upcoming flagship headphones.",
      author: "Marcus Chen",
      date: "1 Day Ago",
      slug: "sony-xm6-rumors",
    },
    {
      title: "PlayStation 5 Pro: Is the Upgrade Worth It?",
      category: "Gaming",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop",
      excerpt: "We compare the performance boosts and graphical enhancements of the new PS5 Pro across 20 different titles.",
      author: "Alex Reed",
      date: "2 Days Ago",
      slug: "ps5-pro-review",
    },
  ],
  ar: [
    {
      title: "جوجل بيكسل 9: تجربة أندرويد الأكثر رقيًا حتى الآن",
      category: "هواتف",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop",
      excerpt: "يركز أحدث هاتف رائد من جوجل على تكامل الذكاء الاصطناعي وتصميم أجهزة متميز يضاهي أخيرًا طموحات برمجياته.",
      author: "جيمس ويلسون",
      date: "منذ 4 ساعات",
      slug: "pixel-9-review",
    },
    {
      title: "أفضل تطبيقات الحاسوب المحمول للإنتاجية في العمل عن بعد 2024",
      category: "تطبيقات",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop",
      excerpt: "من تدوين الملاحظات المدعوم بالذكاء الاصطناعي إلى تعاون الفريق الموزع، هذه التطبيقات ضرورية للمحترف العصري.",
      author: "إيلينا روسي",
      date: "منذ 6 ساعات",
      slug: "productivity-apps",
    },
    {
      title: "سوني WH-1000XM6: كل ما نعرفه حتى الآن",
      category: "أجهزة",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      excerpt: "تشير الشائعات إلى تصميم جديد وإلغاء ضوضاء أفضل لسماعات الرأس الرائدة القادمة من سوني.",
      author: "ماركوس تشن",
      date: "منذ يوم",
      slug: "sony-xm6-rumors",
    },
    {
      title: "بلاي ستيشن 5 برو: هل يستحق الترقية؟",
      category: "ألعاب",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop",
      excerpt: "نقارن بين تعزيزات الأداء والتحسينات الرسومية لجهاز PS5 Pro الجديد عبر 20 لعبة مختلفة.",
      author: "أليكس رييد",
      date: "منذ يومين",
      slug: "ps5-pro-review",
    },
  ]
};

export default function Home() {
  const { t, language, dir } = useLanguage();
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchArticles = async () => {
      const supabase = createClient();
      
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        setIsAdmin(profile?.role === 'admin');
      }

      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("language", language)
        .order("created_at", { ascending: false })
        .limit(4);

      if (!error && data && data.length > 0) {
        setArticles(data.map(a => ({
          ...a,
          image: a.image_url,
          date: new Date(a.created_at).toLocaleDateString()
        })));
      } else {
        setArticles([]);
      }
      setLoading(false);
    };

    fetchArticles();
  }, [language]);

  return (
    <div className="flex flex-col" dir={dir}>
      <PremiumAd position="top" />
      <Hero />
      
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-12">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight">{t("latest_stories")}</h2>
              <div className={cn(
                "flex gap-4 text-xs font-bold text-muted-foreground",
                dir === "rtl" && "flex-row-reverse"
              )}>
                <button className="text-primary border-b-2 border-primary pb-4 -mb-[18px]">{dir === "rtl" ? "الكل" : "All"}</button>
                <button className="hover:text-foreground transition-colors pb-4">{t("nav_phones")}</button>
                <button className="hover:text-foreground transition-colors pb-4">{t("nav_apps")}</button>
                <button className="hover:text-foreground transition-colors pb-4">{t("nav_reviews")}</button>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : articles.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                <p className="text-muted-foreground">No articles found in the database. / لا توجد مقالات في قاعدة البيانات.</p>
                {isAdmin && (
                  <Link href="/admin" className="text-primary text-xs font-bold mt-2 inline-block uppercase">Add your first article</Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} {...article} />
                ))}
              </div>
            )}

            {/* Load More Button */}
            <div className="flex justify-center pt-8">
              <Link href="/articles" className="px-8 py-3 bg-secondary/10 border border-secondary/20 hover:bg-secondary hover:text-white rounded-full text-sm font-bold transition-all transform hover:scale-105">
                {t("all_articles")}
              </Link>
            </div>

            <PremiumAd position="mid" />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>

        </div>

        <ReadAlso />
        <PremiumAd position="bottom" />
      </main>
    </div>
  );
}
