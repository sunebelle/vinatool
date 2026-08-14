"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, Star, ShoppingCart, RotateCcw } from "lucide-react";
import { PRODUCTS, CATEGORIES, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import AdPlacements from "@/components/common/AdPlacements";

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  const { toast } = useToast();

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [priceMin, setPriceMin] = useState<string>("");
  const [priceMax, setPriceMax] = useState<string>("");
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>("default");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state from query parameters
  useEffect(() => {
    const category = searchParams.get("category") || "";
    const search = searchParams.get("search") || "";
    const pMin = searchParams.get("price_min") || "";
    const pMax = searchParams.get("price_max") || "";

    setSelectedCategory(category);
    setSearchQuery(search);
    if (pMin) setPriceMin(pMin);
    if (pMax) setPriceMax(pMax);
  }, [searchParams]);

  // Apply search query submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuery({ search: searchQuery });
  };

  // Helper to update url search query
  const updateQuery = (paramsToUpdate: Record<string, string | null>) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    
    Object.entries(paramsToUpdate).forEach(([key, value]) => {
      if (value === null || value === "") {
        current.delete(key);
      } else {
        current.set(key, value);
      }
    });

    const search = current.toString();
    const query = search ? `?${search}` : "";
    router.push(`/products${query}`);
  };

  const handleCategorySelect = (slug: string) => {
    const newVal = selectedCategory === slug ? "" : slug;
    setSelectedCategory(newVal);
    updateQuery({ category: newVal || null });
  };

  const handlePriceApply = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuery({
      price_min: priceMin || null,
      price_max: priceMax || null,
    });
  };

  const resetFilters = () => {
    setSelectedCategory("");
    setSearchQuery("");
    setPriceMin("");
    setPriceMax("");
    setMinRating(0);
    setSortBy("default");
    router.push("/products");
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
      description: `${product.name} đã được thêm thành công.`,
      variant: "success",
    });
  };

  // Filter products locally
  const getFilteredProducts = (): Product[] => {
    let list = [...PRODUCTS];

    // Category filter
    if (selectedCategory) {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Price filters
    if (priceMin) {
      const min = parseFloat(priceMin);
      if (!isNaN(min)) {
        list = list.filter((p) => p.price >= min);
      }
    }
    if (priceMax) {
      const max = parseFloat(priceMax);
      if (!isNaN(max)) {
        list = list.filter((p) => p.price <= max);
      }
    }

    // Rating filter
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }

    // Sort
    if (sortBy === "price_asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "name_asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      {/* Title */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-title-blue tracking-tight">
            Danh Sách Thiết Bị & Dụng Cụ
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Hiển thị {filteredProducts.length} sản phẩm phù hợp yêu cầu
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:max-w-md">
          {/* Search bar inside list page */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm trong danh mục này..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card text-foreground border border-border focus:border-primary/50 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden p-2.5 bg-card border border-border rounded-lg text-foreground hover:bg-muted cursor-pointer flex items-center gap-1.5 text-sm font-semibold shrink-0"
          >
            <SlidersHorizontal className="h-4 w-4 text-accent" />
            <span>Bộ lọc</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className={`lg:col-span-1 flex flex-col gap-6 ${showMobileFilters ? "flex" : "hidden lg:flex"}`}>
          {/* Categories Card */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
            <h3 className="font-extrabold text-base text-foreground mb-4 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              Danh Mục Sản Phẩm
            </h3>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.slug)}
                  className={`w-full text-left px-3 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat.slug
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/80 hover:bg-muted"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] ${selectedCategory === cat.slug ? "text-white/80" : "text-muted-foreground"}`}>
                    &raquo;
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter Form */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
            <h3 className="font-extrabold text-base text-foreground mb-4">Khoảng Giá (VND)</h3>
            <form onSubmit={handlePriceApply} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Từ"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="bg-secondary/40 text-foreground border border-border rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-primary/20 text-center"
                />
                <input
                  type="number"
                  placeholder="Đến"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="bg-secondary/40 text-foreground border border-border rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-primary/20 text-center"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="flex-1 text-xs py-1 cursor-pointer">
                  Áp Dụng
                </Button>
                {(priceMin || priceMax) && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setPriceMin("");
                      setPriceMax("");
                      updateQuery({ price_min: null, price_max: null });
                    }}
                    className="p-1.5"
                  >
                    Xóa
                  </Button>
                )}
              </div>
            </form>
          </div>

          {/* Review Filter */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
            <h3 className="font-extrabold text-base text-foreground mb-4">Đánh Giá</h3>
            <div className="flex flex-col gap-2">
              {[5, 4, 3].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRating(minRating === star ? 0 : star)}
                  className={`w-full flex items-center justify-between text-xs py-1.5 px-2 rounded-lg cursor-pointer transition-all ${
                    minRating === star ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted text-foreground/80"
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < star
                            ? "text-yellow-400 fill-current"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                    <span className="ml-1">trở lên</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">&raquo;</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters button */}
          <Button
            variant="outline"
            onClick={resetFilters}
            className="w-full flex items-center justify-center gap-2 cursor-pointer py-2.5 text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            Thiết Lập Lại Bộ Lọc
          </Button>

          {/* Sidebar Ads placement */}
          <AdPlacements position="sidebar_ads" className="hidden lg:flex" />
        </aside>

        {/* Products Grid & Toolbar */}
        <main className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Sorting Header toolbar */}
          <div className="bg-card border border-border rounded-xl px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-xs">
            <div className="text-sm font-semibold text-foreground/80">
              {searchQuery && (
                <span>
                  Tìm kiếm: <span className="text-accent italic">"{searchQuery}"</span>
                </span>
              )}
              {selectedCategory && (
                <span className="ml-2 font-bold text-primary">
                  [ Danh mục: {CATEGORIES.find((c) => c.slug === selectedCategory)?.name} ]
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
              <label htmlFor="sort" className="text-xs font-bold text-muted-foreground whitespace-nowrap">
                Sắp xếp:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-secondary/40 text-foreground border border-border rounded-lg text-xs py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer w-fit"
              >
                <option value="default">Mặc định</option>
                <option value="price_asc">Giá: Thấp &rarr; Cao</option>
                <option value="price_desc">Giá: Cao &rarr; Thấp</option>
                <option value="rating">Đánh giá cao nhất</option>
                <option value="name_asc">Tên: A-Z</option>
              </select>
            </div>
          </div>

          {/* Ads space inside product listing */}
          <AdPlacements position="product_list" className="w-full lg:hidden" />

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-card border border-border border-dashed rounded-3xl p-8">
              <svg
                className="h-16 w-16 text-muted-foreground/45 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <h3 className="text-lg font-bold text-foreground mb-1">
                Không Tìm Thấy Sản Phẩm Phù Hợp
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mb-6">
                Vui lòng thử điều chỉnh lại tầm giá, bỏ chọn các danh mục hoặc bấm nút bên dưới để đặt lại toàn bộ bộ lọc.
              </p>
              <Button onClick={resetFilters} className="font-bold cursor-pointer">
                Xóa Bộ Lọc Tìm Kiếm
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const hasDiscount = product.originalPrice && product.originalPrice > product.price;
                const discountPercent = hasDiscount
                  ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
                  : 0;

                return (
                  <Card key={product.id} hoverable className="h-full flex flex-col">
                    <Link
                      href={`/products/${product.id}`}
                      className="block relative aspect-square overflow-hidden bg-muted/10 group border-b border-border/20"
                    >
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
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                          {product.categoryName}
                        </span>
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
                          className="w-full cursor-pointer text-xs"
                        >
                          Thêm Vào Giỏ
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center items-center flex-1">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
