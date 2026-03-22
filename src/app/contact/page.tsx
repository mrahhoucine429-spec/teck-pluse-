"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { Mail, MapPin, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ContactPage() {
  const { language, dir } = useLanguage();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("contact_messages")
        .insert([formData]);
      
      if (error) throw error;
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <div className="flex flex-col" dir={dir}>
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            {language === "ar" ? "اتصل بنا" : "Contact Us"}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
            {language === "ar" 
              ? "نحن هنا للإجابة على تساؤلاتكم. لا تترددوا في التواصل معنا." 
              : "We are here to answer your questions. Don't hesitate to reach out."}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-3xl border border-border space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{language === "ar" ? "البريد الإلكتروني" : "Email Address"}</h3>
                <p className="text-muted-foreground select-all">houcinmrah50@gmail.com</p>
              </div>
            </div>
            
            <div className="bg-card p-8 rounded-3xl border border-border space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{language === "ar" ? "الموقع" : "Location"}</h3>
                <p className="text-muted-foreground">Algeria / الجزائر</p>
              </div>
            </div>
          </div>

          <section className="bg-card border border-border rounded-3xl p-10 space-y-8 shadow-sm">
            <h2 className="text-3xl font-black">{language === "ar" ? "أرسل لنا رسالة" : "Send us a Message"}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">{language === "ar" ? "الاسم" : "Name"}</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background border border-border rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">{language === "ar" ? "البريد الإلكتروني" : "Email"}</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-background border border-border rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">{language === "ar" ? "الموضوع" : "Subject"}</label>
                <input 
                  required 
                  type="text" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">{language === "ar" ? "الرسالة" : "Message"}</label>
                <textarea 
                  required 
                  rows={6} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-background border border-border rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                ></textarea>
              </div>
              
              <button 
                disabled={status !== "idle"}
                className="bg-primary text-white font-black py-5 px-10 rounded-2xl hover:bg-primary/90 transition-all w-full md:w-auto flex items-center justify-center gap-3 text-lg"
              >
                {status === "loading" ? <Loader2 className="w-6 h-6 animate-spin" /> : 
                 status === "success" ? <><CheckCircle className="w-6 h-6" /> {language === "ar" ? "تم الإرسال بنجاح" : "Message Sent"}</> :
                 <><Send className="w-6 h-6" /> {language === "ar" ? "إرسال الرسالة" : "Send Message"}</>}
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
