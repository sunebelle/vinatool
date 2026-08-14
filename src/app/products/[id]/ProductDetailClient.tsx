"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  ShoppingCart,
  CheckCircle,
  Truck,
  RotateCcw,
  Shield,
  FileText,
  Tag,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { Product, ProductComment } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { COMPANY_INFO } from "@/data/config";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import AdPlacements from "@/components/common/AdPlacements";

interface ClientProps {
  initialProduct: Product;
  similarProducts: Product[];
}

export default function ProductDetailClient({ initialProduct, similarProducts }: ClientProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [activeImage, setActiveImage] = useState(initialProduct.image);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "reviews">("desc");

  // Reviews Local State
  const [comments, setComments] = useState<ProductComment[]>(initialProduct.comments);
  const [commentName, setCommentName] = useState("");
  const [commentRating, setCommentRating] = useState(5);
  const [commentContent, setCommentContent] = useState("");

  const hasDiscount = initialProduct.originalPrice && initialProduct.originalPrice > initialProduct.price;
  const discountPercent = hasDiscount
    ? Math.round(((initialProduct.originalPrice! - initialProduct.price) / initialProduct.originalPrice!) * 100)
    : 0;

  const handleQuantityChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCartClick = () => {
    addToCart(
      {
        id: initialProduct.id,
        name: initialProduct.name,
        price: initialProduct.price,
        image: initialProduct.image,
        category: initialProduct.categoryName,
      },
      quantity
    );
    toast({
      title: "Đã Thêm Vào Giỏ Hàng",
      description: `${initialProduct.name} (x${quantity}) đã được thêm thành công.`,
      variant: "success",
    });
  };

  const handleBuyNow = () => {
    addToCart(
      {
        id: initialProduct.id,
        name: initialProduct.name,
        price: initialProduct.price,
        image: initialProduct.image,
        category: initialProduct.categoryName,
      },
      quantity
    );
    router.push("/checkout");
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentContent.trim()) {
      toast({
        title: "Lỗi bình luận",
        description: "Vui lòng điền tên và nội dung bình luận của bạn.",
        variant: "warning",
      });
      return;
    }

    const newComment: ProductComment = {
      id: "comment-" + Math.random().toString(36).substring(2, 9),
      userName: commentName.trim(),
      rating: commentRating,
      date: new Date().toLocaleDateString("vi-VN"),
      content: commentContent.trim(),
    };

    setComments([newComment, ...comments]);
    setCommentName("");
    setCommentRating(5);
    setCommentContent("");

    toast({
      title: "Cảm Ơn Bạn!",
      description: "Đánh giá của bạn đã được ghi nhận và hiển thị ngay bên dưới.",
      variant: "success",
    });
  };

  // Find related articles
  const relatedArticles = ARTICLES.filter((art) =>
    initialProduct.relatedArticleIds.includes(art.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      {/* Breadcrumbs */}
      <div className="text-xs text-muted-foreground mb-6 flex items-center gap-1.5 font-medium">
        <Link href="/" className="hover:text-primary">Trang chủ</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary">Sản phẩm</Link>
        <span>/</span>
        <Link href={`/products?category=${initialProduct.categorySlug}`} className="hover:text-primary">
          {initialProduct.categoryName}
        </Link>
        <span>/</span>
        <span className="text-foreground/80 truncate max-w-xs">{initialProduct.name}</span>
      </div>

      {/* Main product box */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xs mb-12">
        {/* Left Column: Image gallery */}
        <div className="flex flex-col gap-4">
          <div className="aspect-square w-full rounded-2xl overflow-hidden border border-border bg-muted/10 relative group">
            <img
              src={activeImage}
              alt={initialProduct.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {hasDiscount && (
              <Badge variant="danger" className="absolute top-4 left-4 text-xs font-bold px-3 py-1 shadow-md">
                TIẾT KIỆM {discountPercent}%
              </Badge>
            )}
          </div>
          {/* Thumbnails row */}
          {initialProduct.images && initialProduct.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {initialProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-20 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                    activeImage === img ? "border-accent scale-95" : "border-border hover:border-muted-foreground/30"
                  }`}
                >
                  <img src={img} alt={`thumbnail-${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Actions and description summary */}
        <div className="flex flex-col">
          {/* Category & Code info */}
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <Badge variant="primary">{initialProduct.categoryName}</Badge>
            <span className="text-xs font-semibold text-muted-foreground">Mã: {initialProduct.code}</span>
          </div>

          {/* Title */}
          <h1 className="text-xl md:text-3xl font-extrabold text-foreground leading-tight tracking-tight mb-3">
            {initialProduct.name}
          </h1>

          {/* Ratings */}
          <div className="flex items-center gap-1.5 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(initialProduct.rating) ? "fill-current" : "text-muted-foreground/20"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-extrabold text-foreground">{initialProduct.rating}</span>
            <span className="text-xs text-muted-foreground">({comments.length} đánh giá bình luận)</span>
          </div>

          {/* Prices block */}
          <div className="bg-muted/30 border border-border/40 rounded-2xl p-5 mb-6 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl md:text-3xl font-black text-accent">
              {initialProduct.price.toLocaleString("vi-VN")} đ
            </span>
            {hasDiscount && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  {initialProduct.originalPrice!.toLocaleString("vi-VN")} đ
                </span>
                <Badge variant="danger">Giảm {discountPercent}%</Badge>
              </>
            )}
          </div>

          {/* Short description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {initialProduct.description}
          </p>

          {/* Stock status */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-sm font-semibold text-foreground/80">Trạng thái:</span>
            {initialProduct.inStock ? (
              <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                Còn hàng sẵn kho
              </span>
            ) : (
              <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                Hết hàng tạm thời
              </span>
            )}
          </div>

          {/* Quantity selector & Action Buttons */}
          {initialProduct.inStock && (
            <div className="flex flex-col gap-4 border-t border-border/40 pt-6">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-foreground/80">Số lượng mua:</span>
                <div className="flex items-center border border-border rounded-lg bg-secondary/20 overflow-hidden w-32 justify-between">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="px-3.5 py-2 font-black text-foreground hover:bg-secondary border-r border-border cursor-pointer select-none"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold w-10 text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="px-3.5 py-2 font-black text-foreground hover:bg-secondary border-l border-border cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-2">
                <Button
                  variant="outline"
                  onClick={handleAddToCartClick}
                  icon={<ShoppingCart className="h-4 w-4" />}
                  className="py-3 cursor-pointer text-sm font-bold"
                >
                  Thêm Vào Giỏ
                </Button>
                <Button
                  variant="accent"
                  onClick={handleBuyNow}
                  className="py-3 cursor-pointer text-sm font-bold"
                >
                  Mua Ngay Lập Tức
                </Button>
              </div>
            </div>
          )}

          {/* Reassurance points */}
          <div className="grid grid-cols-3 gap-2 mt-8 pt-6 border-t border-border/40 text-[10px] sm:text-xs text-muted-foreground font-semibold">
            <div className="flex flex-col items-center gap-1 text-center">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Được đồng kiểm hàng</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <RotateCcw className="h-5 w-5 text-accent" />
              <span>Lỗi là đổi trong 7 ngày</span>
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
              <Truck className="h-5 w-5 text-primary" />
              <span>Free Ship đơn trên 2tr</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs section for description/specs/reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-12">
        {/* Left Column: Tab contents */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl overflow-hidden shadow-xs">
          {/* Tab headers */}
          <div className="flex border-b border-border bg-muted/20">
            <button
              onClick={() => setActiveTab("desc")}
              className={`flex-1 py-4 text-sm font-extrabold text-center border-b-2 cursor-pointer transition-all ${
                activeTab === "desc"
                  ? "border-primary text-primary bg-card"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Mô Tả Chi Tiết
            </button>
            <button
              onClick={() => setActiveTab("specs")}
              className={`flex-1 py-4 text-sm font-extrabold text-center border-b-2 cursor-pointer transition-all ${
                activeTab === "specs"
                  ? "border-primary text-primary bg-card"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Thông Số Kỹ Thuật
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`flex-1 py-4 text-sm font-extrabold text-center border-b-2 cursor-pointer transition-all ${
                activeTab === "reviews"
                  ? "border-primary text-primary bg-card"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Đánh Giá ({comments.length})
            </button>
          </div>

          <div className="p-6 md:p-8">
            {/* Description panel */}
            {activeTab === "desc" && (
              <div className="prose dark:prose-invert max-w-none text-sm text-foreground/80 leading-relaxed space-y-4">
                <h4 className="text-base font-bold text-foreground">Giới thiệu sản phẩm {initialProduct.name}</h4>
                <p>{initialProduct.description}</p>
                <p>
                  Sản phẩm được chế tạo từ vật liệu chịu lực cao cấp giúp giảm thiểu hỏng hóc do va đập và bảo vệ linh kiện bên trong một cách tối đa. Động cơ đời mới cung cấp xung nhịp lớn cho những nhát khoan đục dứt khoát trên kim loại, tường gạch cứng. Thích hợp cho cả thợ công trình chạy dự án lớn cũng như sử dụng trong các hộ gia đình để tân trang nhà cửa.
                </p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mt-6 border border-border">
                  <img src={initialProduct.image} alt={initialProduct.name} className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* Technical Specifications panel */}
            {activeTab === "specs" && (
              <div className="overflow-hidden border border-border rounded-xl">
                <table className="min-w-full divide-y divide-border text-sm">
                  <tbody className="divide-y divide-border bg-card">
                    {initialProduct.specs.map((spec, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? "bg-muted/15" : "bg-card"}>
                        <td className="px-6 py-3.5 font-bold text-foreground/80 w-1/3 border-r border-border/40">
                          {spec.name}
                        </td>
                        <td className="px-6 py-3.5 text-foreground/95">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Comments and Reviews panel */}
            {activeTab === "reviews" && (
              <div className="flex flex-col gap-8">
                {/* Score Summary breakdown */}
                <div className="bg-muted/15 border border-border/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 justify-between">
                  <div className="text-center sm:text-left">
                    <span className="text-5xl font-black text-foreground">{initialProduct.rating}</span>
                    <span className="text-lg font-bold text-muted-foreground"> / 5</span>
                    <div className="flex text-yellow-400 mt-2 justify-center sm:justify-start">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4.5 w-4.5 ${
                            i < Math.floor(initialProduct.rating) ? "fill-current" : "text-muted-foreground/20"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Đánh giá trung bình từ người mua đã kiểm chứng
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-1 w-full max-w-xs shrink-0 text-xs">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = comments.filter((c) => c.rating === stars).length;
                      const percent = comments.length > 0 ? (count / comments.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="w-3 font-semibold">{stars}</span>
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                            <div className="bg-yellow-400 h-full rounded-full" style={{ width: `${percent}%` }}></div>
                          </div>
                          <span className="w-6 text-right text-muted-foreground">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Review Form */}
                <form onSubmit={handleCommentSubmit} className="border border-border rounded-2xl p-5 md:p-6 flex flex-col gap-4 bg-muted/5">
                  <h4 className="font-extrabold text-base text-foreground mb-1">Viết Đánh Giá Của Bạn</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-foreground/80">Họ và tên của bạn:</label>
                      <input
                        type="text"
                        placeholder="Nhập tên hiển thị..."
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        className="bg-card text-foreground border border-border focus:border-primary/50 rounded-lg px-4 py-2.5 text-sm"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-foreground/80">Số sao đánh giá:</label>
                      <div className="flex items-center gap-1.5 h-10">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setCommentRating(star)}
                            className="p-1 cursor-pointer transition-colors"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= commentRating
                                  ? "text-yellow-400 fill-current"
                                  : "text-muted-foreground/30 hover:text-yellow-400/40"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-foreground/80">Nội dung đánh giá:</label>
                    <textarea
                      placeholder="Chia sẻ nhận xét thực tế về sản phẩm, dịch vụ..."
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      rows={4}
                      className="bg-card text-foreground border border-border focus:border-primary/50 rounded-lg px-4 py-2.5 text-sm resize-none"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-fit font-bold py-2.5 cursor-pointer ml-auto">
                    Gửi Đánh Giá Ngay
                  </Button>
                </form>

                {/* Comments List */}
                <div className="flex flex-col gap-4">
                  <h4 className="font-extrabold text-base text-foreground border-b border-border/60 pb-2">
                    Nhận xét khách hàng ({comments.length})
                  </h4>
                  {comments.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic text-center py-6">
                      Chưa có đánh giá nào cho thiết bị này. Hãy là người đầu tiên đóng góp ý kiến!
                    </p>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {comments.map((comm) => (
                        <div key={comm.id} className="border-b border-border/40 pb-4 last:border-0 last:pb-0 flex gap-4">
                          <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-350 font-bold flex items-center justify-center text-sm">
                            {comm.userName.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 flex flex-col">
                            <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                              <span className="font-bold text-sm text-foreground">{comm.userName}</span>
                              <span className="text-[10px] text-muted-foreground font-semibold">{comm.date}</span>
                            </div>
                            <div className="flex text-yellow-400 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < comm.rating ? "fill-current" : "text-muted-foreground/20"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-foreground/80 leading-relaxed bg-muted/10 p-3 rounded-xl">
                              {comm.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        </div>

        {/* Right Column: Support widgets & Related Advice articles */}
        <div className="flex flex-col gap-6">
          
          {/* Related Articles Box */}
          {relatedArticles.length > 0 && (
            <div className="bg-card border border-border rounded-3xl p-5 shadow-xs">
              <h3 className="font-extrabold text-base text-foreground mb-4 flex items-center gap-1.5">
                <BookOpen className="h-4.5 w-4.5 text-accent" />
                Cẩm Nang Vận Hành
              </h3>
              <div className="flex flex-col gap-4">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/news/${art.slug}`}
                    className="group flex gap-3 border-b border-border/40 pb-3 last:border-0 last:pb-0"
                  >
                    <div className="h-14 w-20 shrink-0 rounded-lg overflow-hidden border border-border/40 bg-muted/20">
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    </div>
                    <div className="flex-1 min-w-0">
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

          {/* Ad Space detail page */}
          <AdPlacements position="product_detail" />

          {/* Tech consulting hotline widget */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden border border-slate-800 shadow-sm">
            <div className="absolute top-0 right-0 h-24 w-24 bg-accent/10 rounded-bl-full pointer-events-none"></div>
            <span className="bg-accent text-white font-bold text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full">
              Hỗ Trợ Kỹ Thuật
            </span>
            <h4 className="font-extrabold text-base mt-2.5 mb-2 leading-snug">Bạn cần tư vấn chi tiết thông số?</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Các kỹ sư của chúng tôi sẵn sàng giải đáp thắc mắc về lắp đặt, phối hợp phụ kiện 24/7.
            </p>
            <div className="flex items-center gap-2">
              <Link href={`tel:${COMPANY_INFO.phone}`} className="flex-1">
                <Button size="sm" variant="accent" className="w-full font-bold text-xs cursor-pointer">
                  Gọi Ngay: {COMPANY_INFO.phone}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Similar products section (bottom grid) */}
      {similarProducts.length > 0 && (
        <section className="border-t border-border pt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
              Sản Phẩm Tương Tự
            </h2>
            <Link href="/products" className="text-xs font-bold text-primary hover:underline">
              Xem tất cả &raquo;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((product) => {
              const hasDisc = product.originalPrice && product.originalPrice > product.price;
              const discPercent = hasDisc
                ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
                : 0;

              return (
                <Card key={product.id} hoverable className="h-full flex flex-col">
                  <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted/10 group border-b border-border/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {hasDisc && (
                      <Badge variant="danger" className="absolute top-3 left-3 shadow-md">
                        -{discPercent}%
                      </Badge>
                    )}
                  </Link>

                  <CardContent className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold">{product.categoryName}</span>
                      <Link href={`/products/${product.id}`} className="block mt-1 mb-2">
                        <h4 className="font-extrabold text-sm text-foreground line-clamp-2 hover:text-primary transition-colors min-h-[40px]">
                          {product.name}
                        </h4>
                      </Link>
                    </div>

                    <div className="border-t border-border/40 pt-3 mt-2 flex items-center justify-between gap-1">
                      <span className="text-sm font-black text-accent">
                        {product.price.toLocaleString("vi-VN")} đ
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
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
                        }}
                        icon={<ShoppingCart className="h-3 w-3" />}
                        className="py-1 px-2.5 cursor-pointer text-xs"
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
