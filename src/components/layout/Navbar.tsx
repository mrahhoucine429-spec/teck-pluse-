"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { User as LucidUser, LogOut, Search, Menu, X, Languages } from "lucide-react";
import { logout, forceLogout } from "@/app/login/actions";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(null);
  const { language, setLanguage, t, dir } = useLanguage();

  useEffect(() => {
    const supabase = createClient();
    
    async function getSessionAndProfile() {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        setRole(profile?.role ?? 'user');
      } else {
        setRole(null);
      }
    }

    getSessionAndProfile();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        setRole(profile?.role ?? 'user');
      } else {
        setRole(null);
      }
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      subscription.unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const NAV_LINKS = [
    { name: t("nav_home"), href: "/" },
    { name: t("nav_phones"), href: "/phones" },
    { name: t("nav_apps"), href: "/apps" },
    { name: t("nav_reviews"), href: "/reviews" },
    { name: t("nav_articles"), href: "/articles" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-2"
          : "bg-transparent py-4"
      )}
      dir={dir}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
          {user && role === 'admin' && (
            <Link
              href="/admin"
              className="text-sm font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-lg"
            >
              {t("nav_admin")}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <Link 
              href="/login" 
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              <LucidUser className="w-3 h-3" />
              {t("nav_login")}
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-primary/10 border border-border">
                  {user.user_metadata?.avatar_url || user.user_metadata?.picture ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img 
                      src={user.user_metadata?.avatar_url || user.user_metadata?.picture} 
                      alt="Profile" 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <LucidUser className="w-4 h-4 text-primary" />
                    </div>
                  )}
                </div>
                <span className="hidden lg:inline text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  {user.user_metadata?.first_name || user.user_metadata?.full_name || t("nav_user")}
                </span>
              </Link>
              <button 
                onClick={async () => {
                  try {
                    const supabase = createClient();
                    await supabase.auth.signOut();
                  } catch (e) {
                  } finally {
                    await forceLogout();
                    window.location.href = '/login';
                  }
                }}
                className="flex items-center gap-2 px-3 py-2 text-red-500 hover:bg-red-50 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest"
                title={t("nav_logout")}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
          <button className="p-2 text-foreground/70 hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex items-center gap-2 p-2 rounded-lg border border-border bg-background hover:bg-muted transition-colors text-xs font-bold"
          >
            <Languages className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline uppercase">{language === "en" ? "AR" : "EN"}</span>
          </button>

          <ThemeToggle />
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 top-16 bg-background z-40 transition-transform duration-300 md:hidden",
        isMobileMenuOpen ? "translate-x-0" : (dir === "rtl" ? "-translate-x-full" : "translate-x-full")
      )}>
        <nav className="flex flex-col p-6 gap-6" dir={dir}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold border-b border-border pb-2 hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          {user ? (
            <>
            {user && role === 'admin' && (
            <Link
              href="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold text-primary border-b border-border pb-2"
            >
              {t("nav_admin")}
            </Link>
          )}
              <button
                onClick={async () => {
                  try {
                    const supabase = createClient();
                    await supabase.auth.signOut();
                  } catch (e) {
                  } finally {
                    await forceLogout();
                    window.location.href = '/login';
                  }
                }}
                className="text-lg font-bold text-red-500 text-left border-b border-border pb-2"
              >
                {t("nav_logout")}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold text-primary border-b border-border pb-2"
            >
              {t("nav_login")}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};
