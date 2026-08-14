"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, User, Search } from "lucide-react";
import { ARTICLES, Article } from "@/data/articles";
import { PRODUCTS } from "@/data/products";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import AdPlacements from "@/components/common/AdPlacements";

export default function NewsIndexPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "guide" | "news" | "review">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categoriesList = [
    { id: "all", name: "Tất cả bài viết" },
    { id: "guide", name: "Cẩm nang hướng dẫn" },
    { id: "news", name: "Tin tức cơ khí" },
    { id: "review", name: "Đánh giá sản phẩm" },
  ];

  const getFilteredArticles = (): Article[] => {
    let list = [...ARTICLES];

    if (activeCategory !== "all") {
      list = list.filter((a) => a.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q)
      );
    }

    return list;
  };

  const filteredArticles = getFilteredArticles();
  const popularProducts = PRODUCTS.slice(0, 3); // Recommended list

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      {/* Page Title */}
      <div className="mb-8 border-b border-border pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
            Tin Tức & Cẩm Nang Kỹ Thuật
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Cập nhật kiến thức chuyên môn, hướng dẫn vận hành thiết bị an toàn và tin khuyến mãi mới nhất.
          </p>
        </div>

        {/* Local blog search */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <input
            type="text"
            placeholder="Tìm kiếm bài viết..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-card text-foreground border border-border focus:border-primary/50 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main list section */}
        <main className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Category filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all border ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground border-primary shadow"
                    : "bg-card text-foreground/80 border-border hover:bg-muted"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Articles list */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20 bg-card border border-border rounded-2xl p-8">
              <BookOpen className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
              <h3 className="font-extrabold text-base text-foreground mb-1">Không tìm thấy bài viết</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Không tìm thấy bài viết nào khớp với từ khóa tìm kiếm của bạn. Vui lòng đổi từ khóa.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((art) => (
                <Card key={art.id} hoverable className="flex flex-col h-full">
                  <Link href={`/news/${art.slug}`} className="block aspect-[16/10] overflow-hidden relative bg-muted/20 border-b border-border/20">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <Badge variant="primary" className="absolute bottom-3 left-3 shadow">
                      {art.category === "guide" ? "Cẩm Nang" : art.category === "news" ? "Tin Tức" : "Đánh Giá"}
                    </Badge>
                  </Link>
                  <CardContent className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-semibold mb-2.5">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {art.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {art.author}
                        </span>
                      </div>
                      <Link href={`/news/${art.slug}`} className="block mb-2">
                        <h3 className="font-extrabold text-base text-foreground hover:text-primary transition-colors line-clamp-2 leading-snug">
                          {art.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                        {art.summary}
                      </p>
                    </div>

                    <Link
                      href={`/news/${art.slug}`}
                      className="inline-flex items-center gap-1 text-xs text-accent font-extrabold hover:underline"
                    >
                      Đọc tiếp &raquo;
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>

        {/* Right Sidebar widgets */}
        <aside className="lg:col-span-1 flex flex-col gap-6">
          {/* Ad Space widget */}
          <AdPlacements position="sidebar_ads" />

          {/* Recommended Products list */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
            <h3 className="font-extrabold text-base text-foreground mb-4 border-l-2 border-accent pl-2">
              Sản Phẩm Khuyên Dùng
            </h3>
            <div className="flex flex-col gap-4">
              {popularProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="group flex gap-3 border-b border-border/40 pb-3 last:border-0 last:pb-0"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-12 w-12 rounded-lg object-cover border border-border/50 shrink-0 bg-muted/15"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-xs text-foreground group-hover:text-primary transition-colors truncate">
                      {p.name}
                    </h4>
                    <span className="text-[10px] text-accent font-bold mt-0.5 block">
                      {p.price.toLocaleString("vi-VN")} đ
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
