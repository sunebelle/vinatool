"use client";

import React from "react";
import Link from "next/link";
import { Calendar, User, ShoppingCart, BookOpen, ArrowLeft, Star } from "lucide-react";
import { Article, ARTICLES } from "@/data/articles";
import { PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import AdPlacements from "@/components/common/AdPlacements";

export default function ArticleDetailClient({ article }: { article: Article }) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.categoryName,
    });
    toast({
      title: "Đã Thêm Vào Giỏ Hàng",
      description: `${product.name} đã được thêm thành công.`,
      variant: "success",
    });
  };

  // Find related products
  const relatedProducts = PRODUCTS.filter((p) =>
    article.relatedProductIds.includes(p.id)
  );

  // Find other recent articles
  const otherArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  // Helper to format content blocks (headings, points, paragraphs)
  const renderFormattedContent = (text: string) => {
    return text.split("\n\n").map((block, idx) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith("###")) {
        return (
          <h3 key={idx} className="text-lg md:text-xl font-extrabold text-foreground mt-6 mb-3">
            {trimmed.replace("###", "").trim()}
          </h3>
        );
      }

      if (trimmed.startsWith("1.") || trimmed.startsWith("-")) {
        const lines = trimmed.split("\n");
        return (
          <ul key={idx} className="list-disc pl-5 my-3 space-y-1.5 text-sm text-foreground/80">
            {lines.map((line, lIdx) => (
              <li key={lIdx} className="leading-relaxed">
                {line.replace(/^(\d+\.|\-)/, "").trim()}
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={idx} className="text-sm text-foreground/85 leading-relaxed mb-4">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted-foreground mb-6 flex items-center gap-1.5 font-medium">
        <Link href="/" className="hover:text-primary">Trang chủ</Link>
        <span>/</span>
        <Link href="/news" className="hover:text-primary">Tin tức & Cẩm nang</Link>
        <span>/</span>
        <span className="text-foreground/85 truncate max-w-sm">{article.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Article Body */}
        <main className="lg:col-span-3 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xs flex flex-col gap-6">
          {/* Metadata */}
          <div className="flex flex-col gap-3">
            <Badge variant="primary" className="w-fit">
              {article.category === "guide" ? "CẨM NANG HƯỚNG DẪN" : article.category === "news" ? "TIN TỨC CƠ KHÍ" : "ĐÁNH GIÁ THỰC TẾ"}
            </Badge>
            <h1 className="text-xl md:text-3xl font-black text-foreground leading-tight tracking-tight">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-muted-foreground font-semibold border-b border-border/50 pb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                Đăng bởi: {article.author}
              </span>
            </div>
          </div>

          {/* Banner cover Image */}
          <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden border border-border/60 bg-muted/15 relative">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>

          {/* Slogan Summary box */}
          <div className="bg-muted/15 border-l-4 border-accent p-4 rounded-r-xl italic text-sm text-foreground/80 leading-relaxed font-medium">
            {article.summary}
          </div>

          {/* Main content body */}
          <article className="prose dark:prose-invert max-w-none">
            {renderFormattedContent(article.content)}
          </article>

          {/* Return back button */}
          <div className="border-t border-border/50 pt-6 mt-4 flex items-center">
            <Link href="/news">
              <Button variant="outline" size="sm" className="flex items-center gap-2 cursor-pointer text-xs">
                <ArrowLeft className="h-4 w-4" />
                Quay lại mục lục tin tức
              </Button>
            </Link>
          </div>
        </main>

        {/* Right Column: Recommended products & other articles */}
        <aside className="lg:col-span-1 flex flex-col gap-6">
          {/* Related Tools widget */}
          {relatedProducts.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
              <h3 className="font-extrabold text-base text-foreground mb-4 border-l-2 border-accent pl-2">
                Thiết Bị Được Nhắc Đến
              </h3>
              <div className="flex flex-col gap-4">
                {relatedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-3 border-b border-border/40 pb-3 last:border-0 last:pb-0"
                  >
                    <Link href={`/products/${p.id}`} className="flex gap-2.5 group">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-12 w-12 rounded-lg object-cover border border-border/50 shrink-0 bg-muted/15"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-xs text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                          {p.name}
                        </h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-[11px] font-black text-accent">
                            {p.price.toLocaleString("vi-VN")} đ
                          </span>
                        </div>
                      </div>
                    </Link>
                    <Button
                      size="sm"
                      onClick={(e) => handleAddToCart(p, e)}
                      icon={<ShoppingCart className="h-3.5 w-3.5" />}
                      className="w-full text-[11px] py-1 cursor-pointer"
                    >
                      Thêm vào giỏ
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ad Space widget */}
          <AdPlacements position="sidebar_ads" />

          {/* Other Articles widget */}
          {otherArticles.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
              <h3 className="font-extrabold text-base text-foreground mb-4 border-l-2 border-accent pl-2">
                Tin Tức Liên Quan
              </h3>
              <div className="flex flex-col gap-4">
                {otherArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/news/${art.slug}`}
                    className="group flex gap-2.5 border-b border-border/30 pb-3 last:border-0 last:pb-0"
                  >
                    <div className="h-10 w-14 shrink-0 rounded-md overflow-hidden bg-muted/15 border border-border/50">
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-xs text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {art.title}
                      </h4>
                      <span className="text-[9px] text-muted-foreground">{art.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
