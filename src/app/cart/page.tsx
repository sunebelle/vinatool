"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2, ArrowLeft, Ticket, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const { toast } = useToast();

  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "VINATOOL10") {
      setDiscountPercent(10);
      toast({
        title: "Áp Mã Khuyến Mãi Thành Công!",
        description: "Mã VINATOOL10 giúp giảm giá 10% trên tổng giá trị hàng.",
        variant: "success",
      });
    } else {
      toast({
        title: "Mã Không Hợp Lệ",
        description: "Mã giảm giá nhập vào không chính xác hoặc đã hết hạn.",
        variant: "destructive",
      });
    }
  };

  const discountAmount = (cartTotal * discountPercent) / 100;
  const shippingFee = cartTotal >= 2000000 || cartTotal === 0 ? 0 : 40000;
  const finalTotal = cartTotal - discountAmount + shippingFee;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center text-center w-full flex-1">
        <div className="h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mb-6">
          <ShoppingCart className="h-10 w-10 text-muted-foreground/60" />
        </div>
        <h1 className="text-2xl font-extrabold text-foreground mb-2">Giỏ Hàng Của Bạn Đang Trống</h1>
        <p className="text-sm text-muted-foreground max-w-sm mb-8 leading-relaxed">
          Hiện tại bạn chưa chọn mua bất kỳ thiết bị hay phụ kiện nào. Hãy quay lại xem danh sách sản phẩm để lựa chọn nhé.
        </p>
        <Link href="/products">
          <Button variant="accent" className="font-bold py-2.5 px-6 cursor-pointer">
            Xem Sản Phẩm Ngay
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-8 tracking-tight">
        Giỏ Hàng Của Bạn
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Cart items table */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm text-left">
                <thead className="bg-muted/30 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Sản Phẩm</th>
                    <th className="px-6 py-4 text-center">Đơn Giá</th>
                    <th className="px-6 py-4 text-center">Số Lượng</th>
                    <th className="px-6 py-4 text-right">Tổng Cộng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      {/* Product identity cell */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 object-cover rounded-xl border border-border bg-muted/15 shrink-0"
                          />
                          <div className="min-w-0">
                            <Link
                              href={`/products/${item.id}`}
                              className="font-extrabold text-sm text-foreground hover:text-primary transition-colors block truncate max-w-[200px]"
                            >
                              {item.name}
                            </Link>
                            <span className="text-[10px] text-muted-foreground uppercase font-bold block mt-0.5">
                              {item.category}
                            </span>
                            <button
                              onClick={() => {
                                removeFromCart(item.id);
                                toast({
                                  title: "Đã xóa sản phẩm",
                                  description: `Đã xóa ${item.name} khỏi giỏ hàng.`,
                                  variant: "default",
                                });
                              }}
                              className="text-[11px] text-red-500 hover:text-red-700 font-bold inline-flex items-center gap-1 mt-2.5 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              Xóa khỏi giỏ
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Unit Price cell */}
                      <td className="px-6 py-4 text-center font-bold text-foreground">
                        {item.price.toLocaleString("vi-VN")} đ
                      </td>

                      {/* Quantity select cell */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center border border-border rounded-lg bg-secondary/15 overflow-hidden w-24 mx-auto justify-between select-none">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2.5 py-1.5 font-bold hover:bg-secondary cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2.5 py-1.5 font-bold hover:bg-secondary cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      {/* Item Total cell */}
                      <td className="px-6 py-4 text-right font-black text-accent">
                        {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Clear all action */}
            <div className="p-4 bg-muted/10 border-t border-border flex justify-between items-center flex-wrap gap-3">
              <Link
                href="/products"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" />
                Tiếp tục mua hàng
              </Link>
              <button
                onClick={() => {
                  clearCart();
                  toast({
                    title: "Giỏ Hàng Trống",
                    description: "Đã dọn dẹp toàn bộ sản phẩm khỏi giỏ hàng.",
                    variant: "default",
                  });
                }}
                className="text-xs font-bold text-red-500 hover:underline cursor-pointer"
              >
                Xóa tất cả sản phẩm
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing details summary */}
        <div className="flex flex-col gap-6">
          
          {/* Coupon Form card */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs">
            <h3 className="font-extrabold text-base text-foreground mb-3.5 flex items-center gap-1.5">
              <Ticket className="h-4.5 w-4.5 text-accent" />
              Mã Giảm Giá
            </h3>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              Nhập mã giảm giá để hưởng ưu đãi. Nhập thử <span className="font-bold text-accent">VINATOOL10</span> để giảm 10%.
            </p>
            <form onSubmit={applyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Ví dụ: VINATOOL10"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="bg-secondary/40 text-foreground border border-border rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary/20 flex-1 uppercase"
              />
              <Button type="submit" size="sm" className="text-xs font-bold cursor-pointer">
                Áp Dụng
              </Button>
            </form>
          </div>

          {/* Checkout pricing receipt */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs flex flex-col gap-4">
            <h3 className="font-extrabold text-base text-foreground pb-3 border-b border-border/50">
              Tổng Hợp Đơn Hàng
            </h3>
            
            <div className="flex flex-col gap-2.5 text-sm text-foreground/80 border-b border-border/40 pb-4">
              <div className="flex justify-between">
                <span>Tạm tính ({cartItems.length} mặt hàng):</span>
                <span className="font-bold text-foreground">{cartTotal.toLocaleString("vi-VN")} đ</span>
              </div>
              
              {discountPercent > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400 font-medium">
                  <span>Khuyến mãi giảm ({discountPercent}%):</span>
                  <span>- {discountAmount.toLocaleString("vi-VN")} đ</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                {shippingFee === 0 ? (
                  <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
                    Miễn phí
                  </span>
                ) : (
                  <span className="font-bold text-foreground">{shippingFee.toLocaleString("vi-VN")} đ</span>
                )}
              </div>
              
              {shippingFee > 0 && (
                <p className="text-[10px] text-muted-foreground">
                  (Mua thêm <span className="font-bold text-accent">{(2000000 - cartTotal).toLocaleString("vi-VN")} đ</span> để được miễn phí vận chuyển)
                </p>
              )}
            </div>

            <div className="flex justify-between items-baseline mb-2">
              <span className="font-extrabold text-base text-foreground">Tổng cộng (Đã có VAT):</span>
              <span className="text-xl font-black text-accent">{finalTotal.toLocaleString("vi-VN")} đ</span>
            </div>

            <Link href="/checkout" className="w-full">
              <Button
                variant="accent"
                className="w-full py-3 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                Tiến Hành Thanh Toán
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
