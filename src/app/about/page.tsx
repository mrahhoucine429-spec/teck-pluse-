"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutPage() {
  const { language, dir } = useLanguage();

  return (
    <div className="flex flex-col" dir={dir}>
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            {language === "ar" ? "من نحن" : "About Us"}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
            {language === "ar" 
              ? "TechPulse هو وجهتكم لآخر المستجدات في عالم التكنولوجيا والابتكار الرقمي." 
              : "TechPulse is your destination for the latest in technology and digital innovation."}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-12 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              {language === "ar" ? "رؤيتنا" : "Our Vision"}
            </h2>
            <p>
              {language === "ar" 
                ? "في تيك بلس، نسعى لتبسيط التكنولوجيا وجعلها في متناول الجميع. نحن نؤمن بأن المستقبل رقمي، ومهمتنا هي مساعدتكم على فهمه واستغلاله بأفضل طريقة ممكنة."
                : "At TechPulse, we strive to simplify technology and make it accessible to everyone. We believe the future is digital, and our mission is to help you understand and leverage it in the best way possible."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">
              {language === "ar" ? "ماذا نقدم؟" : "What We Offer"}
            </h2>
            <ul className="list-disc list-inside space-y-3">
              <li>{language === "ar" ? "مراجعات دقيقة لأحدث الهواتف والأجهزة." : "In-depth reviews of the latest phones and devices."}</li>
              <li>{language === "ar" ? "أخبار تقنية يومية وموثوقة." : "Daily and reliable tech news."}</li>
              <li>{language === "ar" ? "شروحات تقنية مبسطة." : "Simplified technical tutorials."}</li>
              <li>{language === "ar" ? "توصيات لأفضل التطبيقات والبرمجيات." : "Recommendations for the best apps and software."}</li>
            </ul>
          </section>

          <div className="bg-primary/5 border border-primary/20 p-8 rounded-3xl mt-12">
            <h3 className="text-xl font-bold text-primary mb-4">
              {language === "ar" ? "قصتنا" : "Our Story"}
            </h3>
            <p>
              {language === "ar" 
                ? "بدأ تيك بلس كفكرة بسيطة من قبل مجموعة من المهتمين بالتقنية في الجزائر، ليتطور إلى منصة متكاملة تهدف لإثراء المحتوى التقني العربي وتقديم المعلومة بدقة وشفافية."
                : "TechPulse started as a simple idea by tech enthusiasts in Algeria, evolving into a complete platform aimed at enriching Arabic tech content and providing information with accuracy and transparency."}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
