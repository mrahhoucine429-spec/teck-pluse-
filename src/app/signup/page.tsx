"use client";

import { useState } from "react";
import { signUp } from "../login/actions";
import { Logo } from "@/components/ui/Logo";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Lock, Mail, User, ArrowRight, Loader2, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  const { dir, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(formData: FormData) {
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      setError(language === "ar" ? "كلمات المرور غير متطابقة" : "Passwords do not match");
      return;
    }

    setLoading(true);
    setError(null);
    const result = await signUp(formData);
    
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4" dir={dir}>
        <div className="w-full max-w-md text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-3xl font-black uppercase">
            {language === "ar" ? "تم إنشاء الحساب!" : "Account Created!"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ar" 
              ? "يرجى التحقق من بريدك الإلكتروني لتأكيد التسجيل." 
              : "Please check your email to confirm your registration."}
          </p>
          <Link href="/login" className="block w-full py-4 bg-primary text-white font-bold rounded-xl">
            {language === "ar" ? "العودة لتسجيل الدخول" : "Back to Login"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 py-12" dir={dir}>
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <Logo />
          <h1 className="text-3xl font-black uppercase tracking-tight">
            {language === "ar" ? "إنشاء حساب جديد" : "Create New Account"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ar" ? "انضم لأسرة TechPulse اليوم" : "Join the TechPulse family today"}
          </p>
        </div>

        <form action={handleSubmit} className="bg-card border border-border p-8 rounded-3xl shadow-xl space-y-5">
          {error && (
            <div className="p-4 bg-red-100 border border-red-400 text-red-700 text-sm rounded-xl">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">
                {language === "ar" ? "الاسم" : "First Name"}
              </label>
              <div className="relative">
                <User className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", dir === "rtl" ? "right-4" : "left-4")} />
                <input
                  name="firstName"
                  type="text"
                  required
                  className={cn("w-full bg-background border border-border rounded-xl py-3 outline-none focus:ring-1 focus:ring-primary transition-all", dir === "rtl" ? "pr-12 pl-4 text-right" : "pl-12 pr-4")}
                  placeholder={language === "ar" ? "محمد" : "John"}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">
                {language === "ar" ? "اللقب" : "Last Name"}
              </label>
              <div className="relative">
                <User className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", dir === "rtl" ? "right-4" : "left-4")} />
                <input
                  name="lastName"
                  type="text"
                  required
                  className={cn("w-full bg-background border border-border rounded-xl py-3 outline-none focus:ring-1 focus:ring-primary transition-all", dir === "rtl" ? "pr-12 pl-4 text-right" : "pl-12 pr-4")}
                  placeholder={language === "ar" ? "علي" : "Doe"}
                />
              </div>
            </div>
          </div>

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

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">
              {language === "ar" ? "تأكيد كلمة المرور" : "Confirm Password"}
            </label>
            <div className="relative">
              <Lock className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground", dir === "rtl" ? "right-4" : "left-4")} />
              <input
                name="confirmPassword"
                type="password"
                required
                className={cn("w-full bg-background border border-border rounded-xl py-3 outline-none focus:ring-1 focus:ring-primary transition-all", dir === "rtl" ? "pr-12 pl-4 text-right" : "pl-12 pr-4")}
                placeholder="••••••••"
              />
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
                {language === "ar" ? "إنشاء حساب" : "Create Account"}
                <ArrowRight className={cn("w-5 h-5 group-hover:translate-x-1 transition-transform", dir === "rtl" && "rotate-180 group-hover:-translate-x-1")} />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {language === "ar" ? "لديك حساب بالفعل؟" : "Already have an account?"}{" "}
          <Link href="/login" className="text-primary font-bold hover:underline">
            {language === "ar" ? "تسجيل الدخول" : "Sign In"}
          </Link>
        </p>
      </div>
    </div>
  );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(" ");
