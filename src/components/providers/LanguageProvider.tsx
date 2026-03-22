"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  en: {
    nav_home: "Home",
    nav_phones: "Phones",
    nav_apps: "Apps",
    nav_reviews: "Reviews",
    nav_news: "News",
    nav_articles: "Articles",
    nav_admin: "Admin",
    nav_login: "Login",
    nav_logout: "Logout",
    nav_user: "User",
    hero_badge: "Review",
    hero_trending: "Trending",
    hero_title: "The Future of Tech",
    hero_desc: "Deep dives into the latest gadgets and innovation.",
    latest_stories: "Latest Stories",
    load_more: "Load More",
    trending_now: "Trending Now",
    categories: "Categories",
    all_articles: "All Articles",
    footer_desc: "Leading the digital conversation with deep dives into the latest tech.",
    footer_topics: "Topics",
    footer_company: "Company",
  },
  ar: {
    nav_home: "الرئيسية",
    nav_phones: "هواتف",
    nav_apps: "تطبيقات",
    nav_reviews: "مراجعات",
    nav_news: "أخبار",
    nav_articles: "المقالات",
    nav_admin: "لوحة التحكم",
    nav_login: "دخول",
    nav_logout: "خروج",
    nav_user: "مستخدم",
    hero_badge: "مراجعة",
    hero_trending: "شائع",
    hero_title: "مستقبل التقنية بين يديك",
    hero_desc: "تحليلات معمقة لأحدث الهواتف والابتكارات الرقمية.",
    latest_stories: "آخر المقالات",
    load_more: "تحميل المزيد",
    trending_now: "شائع الآن",
    categories: "التصنيفات",
    all_articles: "كل المقالات",
    footer_desc: "نقود الحوار الرقمي من خلال تحليلات معمقة للتقنية والمستقبل.",
    footer_topics: "المواضيع",
    footer_company: "الشركة",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
