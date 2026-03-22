"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Trash2, Edit2, Plus, LogOut, Search, ImagePlus, FileText, Loader2, Mail, CheckCircle, Bell } from "lucide-react";
import { logout } from "../login/actions";
import { useRouter } from "next/navigation";

interface Article {
  id: string;
  title: string;
  category: string;
  image_url: string;
  excerpt: string;
  content: string;
  author: string;
  slug: string;
  language: "en" | "ar";
  created_at?: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function AdminPage() {
  const router = useRouter();
  const { t, dir, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"articles" | "messages">("articles");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image_url: "",
    excerpt: "",
    content: "",
    author: "",
    slug: "",
    language: language,
  });

  const fetchArticles = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setArticles(data as Article[]);
  };

  const fetchMessages = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setMessages(data as Message[]);
  };

  useEffect(() => {
    async function checkAdmin() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (!profile || profile.role !== "admin") {
        router.push("/");
        return;
      }

      setLoading(false);
      fetchArticles();
      fetchMessages();
    }

    checkAdmin();
  }, [router]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingImage(true);
      const supabase = createClient();
      const ext = file.name.split('.').pop();
      const path = `articles/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(path, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(path);
      setFormData({ ...formData, image_url: publicUrl });
    } catch (err: any) {
      alert(language === "ar" ? "فشل الرفع: " + err.message : "Upload failed: " + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const supabase = createClient();
      if (editingId) {
        const { error: supabaseError } = await supabase
          .from("articles")
          .update(formData)
          .eq("id", editingId);
        if (supabaseError) throw supabaseError;
      } else {
        const { error: supabaseError } = await supabase
          .from("articles")
          .insert([formData]);
        if (supabaseError) throw supabaseError;
      }

      setSuccess(true);
      resetForm();
      fetchArticles();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (article: Article) => {
    setEditingId(article.id);
    setFormData({
      title: article.title,
      category: article.category,
      image_url: article.image_url,
      excerpt: article.excerpt,
      content: article.content,
      author: article.author,
      slug: article.slug,
      language: article.language as "en" | "ar",
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(language === "ar" ? "هل أنت متأكد من حذف هذا المقال؟" : "Are you sure you want to delete this article?")) return;
    try {
      const supabase = createClient();
      const { error } = await supabase.from("articles").delete().eq("id", id);
      if (error) throw error;
      fetchArticles();
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm(language === "ar" ? "حذف الرسالة؟" : "Delete this message?")) return;
    try {
      const supabase = createClient();
      await supabase.from("contact_messages").delete().eq("id", id);
      fetchMessages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const toggleMessageRead = async (id: string, currentStatus: boolean) => {
    try {
      const supabase = createClient();
      await supabase.from("contact_messages").update({ is_read: !currentStatus }).eq("id", id);
      fetchMessages();
    } catch (err: any) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      category: "",
      image_url: "",
      excerpt: "",
      content: "",
      author: "",
      slug: "",
      language: language,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background" dir={dir}>
      <header className="bg-card border-b border-border py-8 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-right">
            <h1 className="text-3xl font-black uppercase tracking-tighter">{t("nav_admin")}</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {language === "ar" ? "إدارة المحتوى والرسائل" : "Content & Message Management"}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-muted p-1 rounded-2xl border border-border">
              <button 
                onClick={() => setActiveTab("articles")}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "articles" ? "bg-card shadow-lg text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {language === "ar" ? "المقالات" : "Articles"}
              </button>
              <button 
                onClick={() => setActiveTab("messages")}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === "messages" ? "bg-card shadow-lg text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {language === "ar" ? "الرسائل" : "Messages"}
                {messages.filter((m: Message) => !m.is_read).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-card font-bold animate-pulse">
                    {messages.filter((m: Message) => !m.is_read).length}
                  </span>
                )}
              </button>
            </div>
            <button 
              onClick={() => logout()}
              className="flex items-center gap-2 text-red-500 hover:text-red-600 font-bold text-xs uppercase tracking-widest bg-red-500/5 px-5 py-2.5 rounded-xl border border-red-500/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              {language === "ar" ? "خروج" : "Exit"}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border border-border p-6 rounded-3xl flex items-center gap-4 shadow-sm">
            <div className="p-4 bg-primary/10 rounded-2xl text-primary"><FileText className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase">{language === "ar" ? "المقالات" : "Articles"}</p>
              <h3 className="text-2xl font-black">{articles.length}</h3>
            </div>
          </div>
          <div className="bg-card border border-border p-6 rounded-3xl flex items-center gap-4 shadow-sm">
            <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500"><Mail className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase">{language === "ar" ? "الرسائل" : "Messages"}</p>
              <h3 className="text-2xl font-black">{messages.length}</h3>
            </div>
          </div>
          <div className="bg-card border border-border p-6 rounded-3xl flex items-center gap-4 shadow-sm">
            <div className="p-4 bg-green-500/10 rounded-2xl text-green-500"><CheckCircle className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase">{language === "ar" ? "اللغة العربية" : "Arabic"}</p>
              <h3 className="text-2xl font-black">{articles.filter((a: Article) => a.language === 'ar').length}</h3>
            </div>
          </div>
          <div className="bg-card border border-border p-6 rounded-3xl flex items-center gap-4 shadow-sm">
            <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-500"><Bell className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase">{language === "ar" ? "غير مقروء" : "Unread"}</p>
              <h3 className="text-2xl font-black">{messages.filter((m: Message) => !m.is_read).length}</h3>
            </div>
          </div>
        </div>

        {activeTab === "articles" ? (
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Form */}
            <div className="bg-card p-10 rounded-[2.5rem] border border-border shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black tracking-tight italic">
                  {editingId 
                    ? (language === "ar" ? "تعديل مقال" : "EDIT POST") 
                    : (language === "ar" ? "مقال جديد" : "NEW POST")}
                </h2>
                {editingId && (
                  <button onClick={resetForm} className="bg-muted px-4 py-2 rounded-xl text-xs font-bold hover:bg-muted/80 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> {language === "ar" ? "إلغاء" : "CANCEL"}
                  </button>
                )}
              </div>
              
              {success && <div className="p-4 bg-green-500/10 text-green-600 rounded-2xl mb-8 border border-green-500/20 font-bold text-center">✓ {language === "ar" ? "تم الحفظ بنجاح!" : "SUCCESS!"}</div>}
              {error && <div className="p-4 bg-red-500/10 text-red-600 rounded-2xl mb-8 border border-red-500/20 font-bold text-center">⚠ {language === "ar" ? "خطأ: " : "ERROR: "} {error}</div>}

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "عنوان المقال" : "Article Title"}
                    </label>
                    <input required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all text-lg font-bold" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "التصنيف" : "Category"}
                    </label>
                    <select required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary appearance-none cursor-pointer font-bold" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                      <option value="" disabled>{language === "ar" ? "اختر تصنيفاً..." : "Select category..."}</option>
                      <option value="smartphones">{language === "ar" ? "هواتف ذكية" : "Smart Phones"}</option>
                      <option value="laptops">{language === "ar" ? "حواسيب محمولة" : "Laptops"}</option>
                      <option value="ai">{language === "ar" ? "ذكاء اصطناعي" : "Artificial Intelligence"}</option>
                      <option value="games">{language === "ar" ? "ألعاب" : "Games"}</option>
                      <option value="software">{language === "ar" ? "برمجيات" : "Software"}</option>
                      <option value="reviews">{language === "ar" ? "مراجعات" : "Reviews"}</option>
                      <option value="news">{language === "ar" ? "أخبار" : "News"}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "رابط الصورة / رفع" : "Image URL / Upload"}
                    </label>
                    <div className="flex gap-3">
                      <input required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all text-sm" value={formData.image_url} onChange={(e) => setFormData({...formData, image_url: e.target.value})} placeholder="https://..." />
                      <button type="button" onClick={() => imageInputRef.current?.click()} className="bg-primary hover:bg-primary/90 text-white p-4 rounded-2xl transition-all shadow-lg shadow-primary/20">{uploadingImage ? <Loader2 className="w-6 h-6 animate-spin" /> : <ImagePlus className="w-6 h-6" />}</button>
                      <input type="file" ref={imageInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "الرابط المختصر (Slug)" : "Custom Slug"}
                    </label>
                    <input required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-mono text-sm" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                    {language === "ar" ? "مقتطف قصير (المقدمة)" : "Short Excerpt (Intro)"}
                  </label>
                  <textarea required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary h-24 resize-none" value={formData.excerpt} onChange={(e) => setFormData({...formData, excerpt: e.target.value})} />
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                    {language === "ar" ? "المحتوى الكامل" : "Full Content"}
                  </label>
                  <textarea required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary h-80 min-h-[300px]" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "اسم الكاتب" : "Author Name"}
                    </label>
                    <input required className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-bold" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                      {language === "ar" ? "لغة المقال" : "Post Language"}
                    </label>
                    <select className="w-full bg-background/50 border border-border rounded-2xl p-4 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-bold" value={formData.language} onChange={(e) => setFormData({...formData, language: e.target.value as any})}>
                      <option value="en">{language === "ar" ? "الإنجليزية" : "English (LTR)"}</option>
                      <option value="ar">{language === "ar" ? "العربية" : "Arabic (RTL)"}</option>
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="w-full py-6 bg-primary text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-primary/30 disabled:opacity-50 text-xl">
                  {loading 
                    ? (language === "ar" ? "جاري المعالجة..." : "PROCESSING...") 
                    : editingId 
                      ? (language === "ar" ? "حفظ التعديلات" : "SAVE CHANGES") 
                      : (language === "ar" ? "نشر المقال" : "PUBLISH POST")}
                </button>
              </form>
            </div>

            {/* List */}
            <div className="bg-card p-10 rounded-[2.5rem] border border-border shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                <h2 className="text-2xl font-black italic tracking-widest flex items-center gap-3">
                  <FileText className="w-6 h-6 text-primary" /> {language === "ar" ? "جميع المقالات" : "ALL ARTICLES"}
                </h2>
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="text" placeholder={language === "ar" ? "بحث عن مقال..." : "Search post..."} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-6 py-3 bg-muted border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary transition-all text-sm font-bold" />
                </div>
              </div>

              <div className="space-y-4">
                {articles.filter((a: Article) => a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.category.toLowerCase().includes(searchQuery.toLowerCase())).map((article: Article) => (
                  <div key={article.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-3xl border border-transparent hover:border-primary/20 hover:bg-muted/50 transition-all group">
                    <div className="flex items-center gap-5 overflow-hidden">
                      <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                        <img src={article.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={article.title} />
                        <div className="absolute inset-0 bg-black/20" />
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-black text-lg leading-tight truncate">{article.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/10 rounded-md">
                            {article.category === "smartphones" ? (language === "ar" ? "هواتف" : "Smartphones") :
                             article.category === "laptops" ? (language === "ar" ? "حواسيب" : "Laptops") :
                             article.category === "ai" ? (language === "ar" ? "ذكاء اصطناعي" : "AI") :
                             article.category === "games" ? (language === "ar" ? "ألعاب" : "Games") :
                             article.category === "software" ? (language === "ar" ? "برمجيات" : "Software") :
                             article.category === "reviews" ? (language === "ar" ? "مراجعات" : "Reviews") :
                             article.category === "news" ? (language === "ar" ? "أخبار" : "News") : article.category}
                          </span>
                          <span className="text-[10px] text-muted-foreground uppercase">{article.language === "ar" ? "العربية" : "EN"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(article)} className="p-3 bg-white text-primary border border-border hover:border-primary rounded-2xl transition-all shadow-sm"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(article.id)} className="p-3 bg-white text-red-500 border border-border hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black italic tracking-tighter flex items-center gap-3">
                <Mail className="w-8 h-8 text-primary" /> {language === "ar" ? "الرسائل الواردة" : "RECENT INQUIRIES"}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {messages.length === 0 ? (
                <div className="bg-card p-20 text-center rounded-[3rem] border border-dashed border-border shadow-inner">
                  <Mail className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="text-muted-foreground font-bold">{language === "ar" ? "صندوق الرسائل فارغ." : "Inbox is empty."}</p>
                </div>
              ) : (
                messages.map((msg: Message) => (
                  <div key={msg.id} className={`bg-card p-8 rounded-[2.5rem] border transition-all duration-500 group ${msg.is_read ? 'border-border' : 'border-primary ring-4 ring-primary/5 shadow-2xl shadow-primary/10'}`}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${msg.is_read ? 'bg-muted' : 'bg-primary ring-4 ring-primary/20 animate-pulse'}`} />
                        <div className="text-right">
                          <h4 className="font-black text-xl tracking-tight">{msg.name}</h4>
                          <a href={`mailto:${msg.email}`} className="text-sm text-primary font-bold hover:underline">{msg.email}</a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleMessageRead(msg.id, msg.is_read)} className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${msg.is_read ? 'bg-white text-muted-foreground border-border' : 'bg-primary text-white border-primary shadow-lg shadow-primary/20'}`}>
                          {msg.is_read ? (language === "ar" ? "تحديد كغير مقروءة" : "MARK UNREAD") : (language === "ar" ? "تحديد كمقروءة" : "MARK READ")}
                        </button>
                        <button onClick={() => handleDeleteMessage(msg.id)} className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm"><Trash2 className="w-5 h-5" /></button>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-muted ring-1 ring-border p-6 rounded-3xl relative">
                        <div className={`absolute -top-3 ${language === 'ar' ? 'right-6' : 'left-6'} bg-card border border-border px-3 py-1 rounded-full text-[10px] font-black text-primary uppercase tracking-widest`}>
                          {msg.subject || (language === "ar" ? "بدون عنوان" : "NO SUBJECT")}
                        </div>
                        <p className="text-base leading-relaxed whitespace-pre-wrap font-medium">{msg.message}</p>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
                        <span>{language === "ar" ? "أرسلت عبر نموذج تواصل معنا" : "SENT VIA TECH PULSE FORM"}</span>
                        <span>{new Date(msg.created_at).toLocaleString(language === 'ar' ? 'ar-DZ' : 'en-US')}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
