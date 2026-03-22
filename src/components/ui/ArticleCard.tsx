"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface ArticleCardProps {
  title: string;
  category: string;
  image: string;
  excerpt: string;
  author: string;
  date: string;
  slug: string;
  featured?: boolean;
}

export const ArticleCard = ({
  title,
  category,
  image,
  excerpt,
  author,
  date,
  slug,
  featured = false,
}: ArticleCardProps) => {
  const { dir } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-2xl hover:shadow-primary/5",
        featured ? "md:col-span-2 md:row-span-2" : "col-span-1"
      )}
      dir={dir}
    >
      <Link href={`/article/${slug}`} className="block h-full">
        <div className={cn("relative overflow-hidden", featured ? "aspect-[16/9]" : "aspect-[4/3]")}>
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60" />
          
          <div className={cn(
            "absolute top-4",
            dir === "rtl" ? "right-4" : "left-4"
          )}>
            <span className="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
              {category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground uppercase tracking-widest mb-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {date}
            </span>
            <span className="flex items-center gap-1 text-primary font-bold">
              {author}
            </span>
          </div>
          
          <h3 className={cn(
            "font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2",
            featured ? "text-2xl md:text-3xl" : "text-xl"
          )}>
            {title}
          </h3>
          
          <p className="mt-3 text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {excerpt}
          </p>

          <div className="mt-6 flex items-center justify-end">
            <div className={cn(
              "p-2 rounded-full bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white",
              dir === "rtl" && "rotate-180"
            )}>
              <ArrowUpRight className={cn("w-5 h-5")} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
