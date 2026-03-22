"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { User } from "lucide-react";

export default function StaffPage() {
  const { language, dir } = useLanguage();

  return (
    <div className="flex flex-col" dir={dir}>
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            {language === "ar" ? "فريق العمل" : "Our Staff"}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
            {language === "ar" 
              ? "تعرف على الأشخاص المبدعين خلف TechPulse." 
              : "Meet the creative minds behind TechPulse."}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Founder Profile */}
            <div className="bg-card p-10 rounded-[2.5rem] border border-border group relative overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-8">
                <User className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-black mb-2 tracking-tight">MRAH HOUCINE</h3>
              <p className="text-primary font-black text-xs uppercase tracking-[0.2em] mb-6">
                {language === "ar" ? "المؤسس ورئيس التحرير" : "Founder & Editor in Chief"}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {language === "ar" 
                  ? "شغوف بالتقنية والابتكار الرقمي، يسعى جلياً لإيصال المعلومة التقنية بأبسط الطرق الممكنة للمستخدم العربي."
                  : "Passionate about technology and digital innovation, striving to deliver technical information in the simplest possible ways to the Arab user."}
              </p>
            </div>

            {/* Recruitment card */}
            <div className="bg-primary/5 border-2 border-dashed border-primary/20 p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-6">
              <h4 className="text-2xl font-black">{language === "ar" ? "هل تود الانضمام إلينا؟" : "Want to join us?"}</h4>
              <p className="text-muted-foreground leading-relaxed max-w-xs">
                {language === "ar" 
                  ? "نحن دائماً نبحث عن المواهب الجديدة في الكتابة والتحليل التقني للمساهمة في رحلتنا." 
                  : "We are always looking for new talents in technical writing and analysis to join our journey."}
              </p>
              <a href="/contact" className="bg-white border border-border hover:border-primary text-primary font-black px-8 py-4 rounded-2xl uppercase tracking-widest text-xs transition-all shadow-sm">
                {language === "ar" ? "تواصل معنا" : "Contact Us"}
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
