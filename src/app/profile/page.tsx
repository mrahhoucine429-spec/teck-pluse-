"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { User, Camera, Loader2, Save, ArrowLeft, CheckCircle, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { logout, forceLogout } from "../login/actions";

export default function ProfilePage() {
  const { dir, language } = useLanguage();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const supabase = createClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        
        if (userError || !user) {
          window.location.assign("/login");
          return;
        }
        
        setUser(user);

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (profileError) {
          console.error("Profile fetch error:", profileError);
        }

        if (profile) {
          setFirstName(profile.first_name || "");
          setLastName(profile.last_name || "");
          setBirthDate(profile.birth_date || "");
          setAvatarUrl(profile.avatar_url || user.user_metadata?.picture || "");
        } else {
          const meta = user.user_metadata || {};
          const parts = (meta.full_name || meta.name || "").split(" ");
          setFirstName(meta.first_name || parts[0] || "");
          setLastName(meta.last_name || parts.slice(1).join(" ") || "");
          setAvatarUrl(meta.avatar_url || meta.picture || "");
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    try {
      setSaving(true);
      const supabase = createClient();
      const ext = file.name.split('.').pop();
      const path = `avatars/${user.id}-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path);
      setAvatarUrl(publicUrl);
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    const supabase = createClient();
    const { error: upsertError } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        first_name: firstName,
        last_name: lastName,
        full_name: `${firstName} ${lastName}`.trim(),
        birth_date: birthDate || null,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      });

    if (upsertError) {
      setError(upsertError.message);
    } else {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12" dir={dir}>
      <div className="max-w-2xl mx-auto px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors text-sm font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === "ar" ? "الرئيسية" : "Back to Home"}
        </Link>

        <div className="bg-card border border-border rounded-3xl shadow-xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/5" />

          <div className="px-8 pb-8 -mt-16 text-center">
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full border-4 border-background overflow-hidden bg-muted mx-auto">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="w-16 h-16 text-primary" />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-all border-4 border-background"
              >
                <Camera className="w-5 h-5" />
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </div>
            <h1 className="text-2xl font-black mt-4 uppercase tracking-tight">
              {firstName || lastName ? `${firstName} ${lastName}`.trim() : (language === "ar" ? "مستخدم" : "User")}
            </h1>
            <p className="text-muted-foreground text-sm mt-1">{user?.email}</p>
          </div>

          <form onSubmit={handleSave} className="px-8 pb-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {language === "ar" ? "الاسم" : "First Name"}
                </label>
                <input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl py-3 px-4 outline-none focus:ring-1 focus:ring-primary transition-all"
                  dir={dir}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {language === "ar" ? "اللقب" : "Last Name"}
                </label>
                <input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl py-3 px-4 outline-none focus:ring-1 focus:ring-primary transition-all"
                  dir={dir}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {language === "ar" ? "تاريخ الميلاد" : "Date of Birth"}
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-background border border-border rounded-xl py-3 px-4 outline-none focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">{error}</div>
            )}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {language === "ar" ? "تم الحفظ بنجاح!" : "Saved successfully!"}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-primary text-white font-black py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-widest"
              >
                {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" />{language === "ar" ? "حفظ" : "Save"}</>}
              </button>
              <button
                type="button"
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
                className="flex-1 bg-red-50 text-red-600 border border-red-200 font-black py-4 rounded-xl hover:bg-red-100 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
              >
                <LogOut className="w-5 h-5" />
                {language === "ar" ? "خروج" : "Logout"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
