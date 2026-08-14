"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Truck,
  RotateCcw,
  Wrench,
  ChevronRight as ArrowRight,
  Star,
  ShoppingCart,
  Bookmark,
  BookOpen,
} from "lucide-react";
import { HERO_BANNERS, COMPANY_INFO } from "@/data/config";
import { CATEGORIES, PRODUCTS, Product } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import AdPlacements from "@/components/common/AdPlacements";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function Home() {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [activeBanner, setActiveBanner] = useState(0);
  const [selectedProductTab, setSelectedProductTab] = useState<"featured" | "bestseller" | "new">("featured");

  const activeBanners = HERO_BANNERS.filter((b) => b.isActive);

  // Auto rotate banners
  useEffect(() => {
    if (activeBanners.length === 0) return;
    const interval = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  const handlePrevBanner = () => {
    setActiveBanner((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const handleNextBanner = () => {
    setActiveBanner((prev) => (prev + 1) % activeBanners.length);
  };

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
      description: `${product.name} (x1) đã được thêm vào giỏ hàng của bạn.`,
      variant: "success",
    });
  };

  const getFilteredProducts = (): Product[] => {
    switch (selectedProductTab) {
      case "featured":
        return PRODUCTS.filter((p) => p.isFeatured);
      case "bestseller":
        return PRODUCTS.filter((p) => p.isBestSeller);
      case "new":
        return PRODUCTS.filter((p) => p.isNewArrival || p.id === "p-2" || p.id === "p-11");
      default:
        return PRODUCTS;
    }
  };

  return (
    <div className="flex-1 w-full bg-background flex flex-col pb-16">
      
      {/* 1. Dynamic Hero Banner Carousel */}
      <section className="relative w-full aspect-[21/9] md:aspect-[25/8] overflow-hidden bg-slate-950">
        {activeBanners.length > 0 && (
          <div className="w-full h-full relative">
            {activeBanners.map((banner, index) => (
              <div
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === activeBanner ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img
                  src={banner.imageUrl}
                  alt={banner.title}
                  className="w-full h-full object-cover opacity-80"
                />
                {/* Overlay text */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-center px-6 sm:px-12 md:px-20 text-white max-w-xl md:max-w-2xl">
                  <span className="text-accent text-xs md:text-sm font-bold tracking-widest uppercase mb-2">
                    Khuyến Mại Độc Quyền
                  </span>
                  <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 leading-tight text-white drop-shadow">
                    {banner.title}
                  </h1>
                  <p className="text-xs sm:text-sm md:text-base text-slate-350 mb-6 line-clamp-3">
                    {banner.subtitle}
                  </p>
                  <Link href={banner.link} className="w-fit">
                    <Button variant="accent" className="font-bold cursor-pointer">
                      {banner.buttonText} &raquo;
                    </Button>
                  </Link>
                </div>
              </div>
            ))}

            {/* Slider controls */}
            <button
              onClick={handlePrevBanner}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-accent/80 text-white rounded-full transition-all cursor-pointer hidden sm:block"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNextBanner}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-accent/80 text-white rounded-full transition-all cursor-pointer hidden sm:block"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {activeBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveBanner(index)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    index === activeBanner ? "w-8 bg-accent" : "w-2.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. Core Strengths Features Grid */}
      <section className="bg-card py-6 border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0">
              <Truck className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground">Giao Hàng Nhanh</h4>
              <p className="text-xs text-muted-foreground">Toàn quốc, COD kiểm hàng</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground">100% Chính Hãng</h4>
              <p className="text-xs text-muted-foreground">Bosch, Makita, DeWalt...</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0">
              <RotateCcw className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground">7 Ngày Đổi Trả</h4>
              <p className="text-xs text-muted-foreground">Nếu phát hiện lỗi sản xuất</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0">
              <Wrench className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-foreground">Hỗ Trợ Kỹ Thuật</h4>
              <p className="text-xs text-muted-foreground">Đội ngũ kỹ sư 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Danh Mục Thiết Bị
          </h2>
          <div className="h-1 w-16 bg-accent mx-auto mt-3 mb-4 rounded-full"></div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Hệ thống sản phẩm phong phú đáp ứng đầy đủ yêu cầu khắt khe của mọi phân khúc công trình cơ khí và gia đình.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group bg-card border border-border hover:border-primary/20 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative border-b border-border/30 bg-muted/20">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-primary/95 text-primary-foreground h-9 w-9 rounded-xl flex items-center justify-center font-bold shadow-md">
                  {cat.name.substring(0, 2)}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-sm md:text-base text-foreground mb-1.5 group-hover:text-primary transition-colors">
                    {cat.name}
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent group-hover:underline">
                  Khám phá ngay &raquo;
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Product Highlights Section (Tabs) */}
      <section className="bg-muted/30 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-accent text-xs font-black tracking-widest uppercase">Gợi Ý Mua Sắm</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mt-1">Sản Phẩm Nổi Bật</h2>
            </div>
            
            {/* Tab controls */}
            <div className="flex bg-card border border-border rounded-xl p-1 w-fit shadow-xs">
              <button
                onClick={() => setSelectedProductTab("featured")}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  selectedProductTab === "featured"
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-foreground/75 hover:bg-muted"
                }`}
              >
                Tin Dùng
              </button>
              <button
                onClick={() => setSelectedProductTab("bestseller")}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  selectedProductTab === "bestseller"
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-foreground/75 hover:bg-muted"
                }`}
              >
                Bán Chạy
              </button>
              <button
                onClick={() => setSelectedProductTab("new")}
                className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  selectedProductTab === "new"
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-foreground/75 hover:bg-muted"
                }`}
              >
                Sản Phẩm Mới
              </button>
            </div>
          </div>

          {/* Products grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {getFilteredProducts().map((product) => {
              const hasDiscount = product.originalPrice && product.originalPrice > product.price;
              const discountPercent = hasDiscount
                ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
                : 0;

              return (
                <Card key={product.id} hoverable className="h-full flex flex-col">
                  <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted/10 group">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {hasDiscount && (
                      <Badge variant="danger" className="absolute top-3 left-3 shadow-md">
                        -{discountPercent}%
                      </Badge>
                    )}
                    {product.isBestSeller && (
                      <Badge variant="accent" className="absolute top-3 right-3 shadow-md">
                        Bán Chạy
                      </Badge>
                    )}
                  </Link>

                  <CardContent className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase font-bold">{product.categoryName}</span>
                      <Link href={`/products/${product.id}`} className="block mt-1 mb-2">
                        <h4 className="font-extrabold text-sm text-foreground line-clamp-2 hover:text-primary transition-colors min-h-[40px]">
                          {product.name}
                        </h4>
                      </Link>
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex text-yellow-400">
                          <Star className="h-3.5 w-3.5 fill-current" />
                        </div>
                        <span className="text-xs font-bold text-foreground">{product.rating}</span>
                        <span className="text-[10px] text-muted-foreground">({product.reviewsCount} đánh giá)</span>
                      </div>
                    </div>

                    <div className="border-t border-border/40 pt-3 mt-2 flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-base font-black text-accent">
                          {product.price.toLocaleString("vi-VN")} đ
                        </span>
                        {hasDiscount && (
                          <span className="text-xs text-muted-foreground line-through">
                            {product.originalPrice!.toLocaleString("vi-VN")} đ
                          </span>
                        )}
                      </div>

                      <Button
                        size="sm"
                        onClick={(e) => handleAddToCart(product, e)}
                        icon={<ShoppingCart className="h-3.5 w-3.5" />}
                        className="w-full cursor-pointer"
                      >
                        Thêm Vào Giỏ
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Ads Placement Banner */}
      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <AdPlacements position="product_list" />
      </section>

      {/* 6. Technical Guides & News Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-accent text-xs font-black tracking-widest uppercase">Chia Sẻ Kinh Nghiệm</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mt-1">Tin Tức & Hướng Dẫn Kỹ Thuật</h2>
          </div>
          <Link
            href="/news"
            className="text-xs md:text-sm font-bold text-primary hover:underline flex items-center gap-1 shrink-0"
          >
            Tất cả bài viết &raquo;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((art) => (
            <Card key={art.id} hoverable className="flex flex-col h-full">
              <Link href={`/news/${art.slug}`} className="block aspect-[16/10] overflow-hidden relative bg-muted/20">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 bg-primary text-white text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded">
                  {art.category === "guide" ? "Cẩm Nang" : art.category === "news" ? "Tin Tức" : "Đánh Giá"}
                </span>
              </Link>
              <CardContent className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-muted-foreground font-semibold">{art.date}</span>
                  <Link href={`/news/${art.slug}`} className="block mt-1.5 mb-2.5">
                    <h4 className="font-extrabold text-base text-foreground hover:text-primary transition-colors line-clamp-2">
                      {art.title}
                    </h4>
                  </Link>
                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                    {art.summary}
                  </p>
                </div>
                
                <Link
                  href={`/news/${art.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs text-accent font-extrabold hover:underline"
                >
                  Đọc thêm <BookOpen className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 7. Corporate Brand Identity & Testimonials Banner */}
      <section className="bg-slate-900 text-white py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent text-sm font-extrabold uppercase tracking-widest">Về Thương Hiệu VinaTool</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-2 mb-6 leading-tight">
              Đồng Hành Cùng Những Công Trình Thế Kỷ
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Hơn 10 năm hoạt động tại thị trường Việt Nam, {COMPANY_INFO.name} đã khẳng định vị thế là nhà phân phối dụng cụ cầm tay và thiết bị công nghiệp chính hãng uy tín hàng đầu. Chúng tôi đem đến sự an tâm tuyệt đối với bảo hành điện tử chính thức, dịch vụ bảo trì định kỳ từ đội ngũ chuyên gia tận tâm.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-slate-800 pt-6">
              <div>
                <span className="block text-accent text-3xl font-black">15,000+</span>
                <span className="text-xs text-slate-400">Khách hàng tin tưởng</span>
              </div>
              <div>
                <span className="block text-accent text-3xl font-black">500+</span>
                <span className="text-xs text-slate-400">Dòng máy chính hãng</span>
              </div>
              <div>
                <span className="block text-accent text-3xl font-black">63</span>
                <span className="text-xs text-slate-400">Tỉnh thành bao phủ</span>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-850 border border-slate-800 rounded-2xl p-8 relative">
            <span className="text-5xl text-accent/20 absolute -top-2 left-6 font-serif">“</span>
            <div className="relative flex flex-col gap-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm italic text-slate-350 leading-relaxed">
                Tôi mua máy đo tường và máy cân mực Laisai ở VinaTool để đi làm công trình. Máy dùng cực kỳ ổn định, dọi tia laser rất sáng ngoài trời. Nhân viên tư vấn kỹ thuật hiểu biết sâu sắc và giao hàng cực nhanh chỉ trong buổi chiều. Sẽ tiếp tục ủng hộ VinaTool trong các dự án tới.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="h-10 w-10 bg-accent text-white rounded-full flex items-center justify-center font-bold">
                  QD
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-200">Anh Nguyễn Quốc Đạt</h5>
                  <span className="text-xs text-slate-400">Nhà thầu xây dựng - Công ty Đạt Phát</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
