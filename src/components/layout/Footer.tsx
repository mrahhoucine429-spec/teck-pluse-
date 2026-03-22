"use client";

import React from "react";
import { Logo } from "@/components/ui/Logo";
import { Twitter, Youtube, Instagram, Mail } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";

export const Footer = () => {
  const { t, dir } = useLanguage();

  return (
    <footer className="bg-card border-t border-border mt-20" dir={dir}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="space-y-6">
            <Logo />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("footer_desc")}
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-background border border-border rounded-lg hover:text-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 bg-background border border-border rounded-lg hover:text-primary transition-colors">
                <Youtube className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 bg-background border border-border rounded-lg hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">{t("footer_topics")}</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/phones" className="hover:text-primary transition-colors">{dir === "rtl" ? "هواتف ذكية" : "Smartphones"}</Link></li>
              <li><Link href="/articles?category=AI" className="hover:text-primary transition-colors">{dir === "rtl" ? "الذكاء الاصطناعي" : "Artificial Intelligence"}</Link></li>
              <li><Link href="/articles?category=Gaming" className="hover:text-primary transition-colors">{dir === "rtl" ? "أجهزة الألعاب" : "Gaming Gear"}</Link></li>
              <li><Link href="/articles?category=Software" className="hover:text-primary transition-colors">{dir === "rtl" ? "عروض البرمجيات" : "Software Deals"}</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">{t("footer_company")}</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">{dir === "rtl" ? "من نحن" : "About Us"}</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">{dir === "rtl" ? "اتصل بنا" : "Contact"}</Link></li>
              <li><Link href="/staff" className="hover:text-primary transition-colors">{dir === "rtl" ? "فريق العمل" : "Staff"}</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">{dir === "rtl" ? "سياسة الخصوصية" : "Privacy Policy"}</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase font-bold tracking-widest">
          <span>{dir === "rtl" ? "© 2026 تيك بلس | بوابتكم الموثوقة إلى العالم الرقمي." : "© 2026 TechPulse | Your Trusted Guide to the Digital World."}</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Cookies</Link>
            <Link href="#" className="hover:text-primary">Ad Choices</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
