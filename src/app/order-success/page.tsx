"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ShoppingBag, BookOpen, MapPin, CreditCard } from "lucide-react";
import { Order } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    // Attempt to load detailed state from session storage
    const saved = sessionStorage.getItem("last_order_details");
    if (saved) {
      try {
        setOrder(JSON.parse(saved));
        return;
      } catch (e) {
        console.error(e);
      }
    }

    // Fallback Mock Order if session storage is empty
    const orderId = searchParams.get("id") || "VT-" + Math.floor(100000 + Math.random() * 900000);
    const mockOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString("vi-VN"),
      items: [
        { id: "p-1", name: "Thiết bị VinaTool mẫu", price: 1500000, quantity: 1 }
      ],
      total: 1540000,
      shippingAddress: "Số 123 Đường Láng, Hà Nội",
      paymentMethod: "COD",
      status: "pending",
    };
    setOrder(mockOrder);
  }, [searchParams]);

  if (!order) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 flex flex-col items-center w-full flex-1">
      {/* Dynamic Animated Check Circle */}
      <div className="flex items-center justify-center h-20 w-20 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 mb-6 border border-green-500/20">
        <CheckCircle2 className="h-12 w-12" />
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2 text-center tracking-tight">
        Đặt Hàng Thành Công!
      </h1>
      <p className="text-sm text-muted-foreground text-center mb-8 max-w-md leading-relaxed">
        Hệ thống đã tiếp nhận yêu cầu mua hàng của bạn. Đội ngũ tư vấn viên VinaTool sẽ liên hệ qua điện thoại để xác nhận đơn trong ít phút.
      </p>

      {/* Invoice receipt panel */}
      <div className="bg-card border border-border rounded-2xl w-full p-6 shadow-sm flex flex-col gap-5 text-sm mb-8">
        <div className="flex justify-between items-center pb-3 border-b border-border/50 flex-wrap gap-2">
          <div>
            <span className="text-xs text-muted-foreground">Mã đơn hàng:</span>
            <p className="font-extrabold text-base text-primary tracking-wide uppercase">{order.id}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-muted-foreground">Ngày đặt hàng:</span>
            <p className="font-bold text-foreground">{order.date}</p>
          </div>
        </div>

        {/* Shipping address & payment details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border/40 pb-4">
          <div className="flex gap-2">
            <MapPin className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-muted-foreground font-semibold">Địa chỉ giao hàng:</span>
              <p className="font-bold text-foreground leading-snug mt-0.5">{order.shippingAddress}</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <CreditCard className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
            <div>
              <span className="text-xs text-muted-foreground font-semibold">Hình thức thanh toán:</span>
              <p className="font-bold text-foreground mt-0.5">{order.paymentMethod}</p>
            </div>
          </div>
        </div>

        {/* Product items table */}
        <div className="flex flex-col gap-3">
          <span className="text-xs text-muted-foreground font-semibold">Sản phẩm đặt mua:</span>
          <div className="divide-y divide-border/30">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between py-2 first:pt-0">
                <div className="pr-4">
                  <p className="font-bold text-foreground leading-snug">{item.name}</p>
                  <span className="text-[10px] text-muted-foreground">
                    Số lượng: {item.quantity} x {item.price.toLocaleString("vi-VN")} đ
                  </span>
                </div>
                <span className="font-black text-foreground shrink-0 self-center">
                  {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Total Cost receipt */}
        <div className="border-t border-border/50 pt-4 flex justify-between items-baseline">
          <span className="font-extrabold text-foreground">Tổng số tiền thanh toán (COD):</span>
          <span className="text-xl font-black text-accent">{order.total.toLocaleString("vi-VN")} đ</span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-4 flex-col sm:flex-row w-full sm:w-auto">
        <Link href="/products" className="flex-1 sm:flex-initial">
          <Button variant="accent" className="w-full flex items-center justify-center gap-2 font-bold cursor-pointer px-6">
            <ShoppingBag className="h-4.5 w-4.5" />
            Tiếp Tục Mua Hàng
          </Button>
        </Link>
        <Link href="/news" className="flex-1 sm:flex-initial">
          <Button variant="outline" className="w-full flex items-center justify-center gap-2 font-bold cursor-pointer px-6">
            <BookOpen className="h-4.5 w-4.5" />
            Đọc Hướng Dẫn Vận Hành
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="max-w-3xl mx-auto px-4 py-20 flex justify-center items-center flex-1">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
