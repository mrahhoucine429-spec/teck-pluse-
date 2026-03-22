"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function PrivacyPage() {
  const { language, dir } = useLanguage();

  return (
    <div className="flex flex-col" dir={dir}>
      <header className="bg-card border-b border-border py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            {language === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
            {language === "ar" 
              ? "نحن نولي أهمية كبرى لخصوصية بياناتكم وأمانها." 
              : "We place great importance on your data privacy and security."}
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-12 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-2xl font-black text-foreground">
              {language === "ar" ? "1. جمع المعلومات" : "1. Information Collection"}
            </h2>
            <p>
              {language === "ar" 
                ? "نقوم بجمع المعلومات التي تقدمها لنا مباشرة، مثل الاسم والبريد الإلكتروني عند التعليق على المقالات أو التواصل معنا."
                : "We collect information you provide directly to us, such as name and email when commenting on articles or contacting us."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-foreground">
              {language === "ar" ? "2. استخدام المعلومات" : "2. Use of Information"}
            </h2>
            <p>
              {language === "ar" 
                ? "نستخدم هذه المعلومات لتحسين تجربتكم على الموقع، وإرسال التحديثات الهامة، والرد على تساؤلاتكم بشكل دقيق."
                : "We use this information to improve your experience on the site, send important updates, and respond to your inquiries accurately."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-foreground">
              {language === "ar" ? "3. حماية البيانات" : "3. Data Protection"}
            </h2>
            <p>
              {language === "ar" 
                ? "نحن نستخدم إجراءات أمنية متطورة وتقنيات تشفير لضمان عدم وصول أطراف غير مصرح لها إلى بياناتكم الشخصية."
                : "We use advanced security measures and encryption technologies to ensure that unauthorized parties do not have access to your personal data."}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-black text-foreground">
              {language === "ar" ? "4. الكوكيز (Cookies)" : "4. Cookies"}
            </h2>
            <p>
              {language === "ar" 
                ? "يستخدم موقعنا الكوكيز لتحسين أداء الموقع وتخصيص المحتوى بما يناسب اهتماماتكم التقنية والبحثية."
                : "Our site uses cookies to improve website performance and personalize content to suit your technical and research interests."}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
