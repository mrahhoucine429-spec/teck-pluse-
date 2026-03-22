"use client";

import { useState } from "react";
import { login, signInWithGoogle } from "./actions";
import { Logo } from "@/components/ui/Logo";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Lock, Mail, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { dir, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4" dir={dir}>
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <Logo />
          <h1 className="text-3xl font-black uppercase tracking-tight">
            {language === "ar" ? "تسجيل الدخول" : "Sign In"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ar" ? "أهلاً بك مجدداً في TechPulse" : "Welcome back to TechPulse"}
          </p>
        </div>

        <div className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-6">
          <button
            onClick={() => signInWithGoogle()}
            className="w-full flex items-center justify-center gap-3 bg-white text-black border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-all font-bold text-sm shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {language === "ar" ? "تسجيل عبر غوغل" : "Sign in with Google"}
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">{language === "ar" ? "أو عبر البريد" : "Or via email"}</span>
            </div>
          </div>

          <form action={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-100 border border-red-400 text-red-700 text-sm rounded-xl">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">
                  {language === "ar" ? "البريد الإلكتروني" : "Email Address"}
                </label>
                <div className="relative">
                  <Mail className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", dir === "rtl" ? "right-4" : "left-4")} />
                  <input
                    name="email"
                    type="email"
                    required
                    className={cn("w-full bg-background border border-border rounded-xl py-3 outline-none focus:ring-1 focus:ring-primary transition-all", dir === "rtl" ? "pr-12 pl-4 text-right" : "pl-12 pr-4")}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">
                  {language === "ar" ? "كلمة المرور" : "Password"}
                </label>
                <div className="relative">
                  <Lock className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", dir === "rtl" ? "right-4" : "left-4")} />
                  <input
                    name="password"
                    type="password"
                    required
                    className={cn("w-full bg-background border border-border rounded-xl py-3 outline-none focus:ring-1 focus:ring-primary transition-all", dir === "rtl" ? "pr-12 pl-4 text-right" : "pl-12 pr-4")}
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {language === "ar" ? "دخول" : "Sign In"}
                  <ArrowRight className={cn("w-5 h-5 group-hover:translate-x-1 transition-transform", dir === "rtl" && "rotate-180 group-hover:-translate-x-1")} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground pt-2">
            {language === "ar" ? "ليس لديك حساب؟" : "Don't have an account?"}{" "}
            <Link href="/signup" className="text-primary font-bold hover:underline">
              {language === "ar" ? "أنشئ حساباً" : "Create one"}
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          {language === "ar" 
            ? "هذا النظام محمي. يقتصر الوصول على الموصلين المصرح لهم فقط." 
            : "This system is protected. Access is restricted to authorized personnel only."}
        </p>
      </div>
    </div>
  );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(" ");
