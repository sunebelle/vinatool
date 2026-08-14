"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CreditCard, Landmark, Truck, ShieldCheck, Ticket } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, addOrderToHistory } = useAuth();
  const { toast } = useToast();

  // Ship Form fields
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    address: user?.address || "",
    city: "Hà Nội",
    notes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bank" | "card">("cod");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Sync user info if loaded late
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name,
        phone: user.phone,
        email: user.email,
        address: user.address,
      }));
    }
  }, [user]);

  // Protect route
  useEffect(() => {
    if (cartItems.length === 0) {
      router.push("/cart");
    }
  }, [cartItems, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "VINATOOL10") {
      setDiscountPercent(10);
      toast({
        title: "Áp Mã Thành Công!",
        description: "Được giảm giá 10% trên tổng giá trị hàng.",
        variant: "success",
      });
    } else {
      toast({
        title: "Thất Bại",
        description: "Mã giảm giá không chính xác.",
        variant: "destructive",
      });
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      toast({
        title: "Thiếu Thông Tin",
        description: "Vui lòng nhập đầy đủ Tên, Số điện thoại và Địa chỉ giao hàng.",
        variant: "destructive",
      });
      return;
    }

    const discountAmount = (cartTotal * discountPercent) / 100;
    const shippingFee = cartTotal >= 2000000 ? 0 : 40000;
    const finalTotal = cartTotal - discountAmount + shippingFee;

    // Record order in history
    const orderItems = cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const recordedOrder = addOrderToHistory({
      items: orderItems,
      total: finalTotal,
      shippingAddress: `${formData.address}, ${formData.city}`,
      paymentMethod: paymentMethod === "cod" ? "COD" : paymentMethod === "bank" ? "Chuyển khoản" : "Thẻ Visa",
    });

    // Clear cart and go to success screen
    clearCart();

    toast({
      title: "Đặt Hàng Thành Công!",
      description: "Đơn hàng đã được lưu nhận. Mã vận đơn: " + recordedOrder.id,
      variant: "success",
    });

    // Pass details via sessionStorage for the success screen
    sessionStorage.setItem("last_order_details", JSON.stringify(recordedOrder));

    router.push(`/order-success?id=${recordedOrder.id}`);
  };

  const discountAmount = (cartTotal * discountPercent) / 100;
  const shippingFee = cartTotal >= 2000000 ? 0 : 40000;
  const finalTotal = cartTotal - discountAmount + shippingFee;

  if (cartItems.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 flex flex-col">
      <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-8 tracking-tight">
        Thông Tin Thanh Toán & Giao Hàng
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Columns: Forms */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Shipping Form Card */}
          <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-4">
            <h3 className="font-extrabold text-base text-foreground border-b border-border/50 pb-3 flex items-center gap-1.5">
              <Truck className="h-4.5 w-4.5 text-accent" />
              1. Địa Chỉ Nhận Hàng
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Họ và tên người nhận"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Nhập tên người nhận hàng..."
                required
              />
              <Input
                label="Số điện thoại liên lạc"
                id="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Ví dụ: 0912345xxx..."
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <Input
                  label="Địa chỉ cụ thể (Số nhà, Tên đường)"
                  id="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Số 20, Ngách 15 Ngõ 120..."
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className="text-sm font-medium text-foreground/80">Tỉnh / Thành phố</label>
                <select
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
                  className="bg-card text-foreground border border-border rounded-lg py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-base border-border hover:border-muted-foreground/40 h-[46px]"
                >
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Hải Phòng">Hải Phòng</option>
                  <option value="Cần Thơ">Cần Thơ</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="notes" className="text-sm font-medium text-foreground/80">Ghi chú giao hàng (Không bắt buộc)</label>
              <textarea
                id="notes"
                placeholder="Giao giờ hành chính, gọi trước khi đến..."
                value={formData.notes}
                onChange={handleInputChange}
                rows={3}
                className="bg-card text-foreground border border-border focus:border-primary/50 focus:ring-primary/20 rounded-lg px-4 py-2.5 text-sm resize-none"
              />
            </div>
          </div>

          {/* Payment Method Selector Card */}
          <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-4">
            <h3 className="font-extrabold text-base text-foreground border-b border-border/50 pb-3 flex items-center gap-1.5">
              <CreditCard className="h-4.5 w-4.5 text-accent" />
              2. Phương Thức Thanh Toán
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* COD option */}
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all flex flex-col gap-2 ${
                  paymentMethod === "cod"
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-muted-foreground/30 bg-card"
                }`}
              >
                <div className="h-8 w-8 rounded-lg bg-green-150 flex items-center justify-center text-green-700 font-extrabold text-xs">
                  COD
                </div>
                <span className="font-bold text-xs text-foreground">Thanh toán khi nhận</span>
                <span className="text-[10px] text-muted-foreground">Thử máy rồi trả tiền</span>
              </button>

              {/* Bank Transfer option */}
              <button
                type="button"
                onClick={() => setPaymentMethod("bank")}
                className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all flex flex-col gap-2 ${
                  paymentMethod === "bank"
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-muted-foreground/30 bg-card"
                }`}
              >
                <Landmark className="h-8 w-8 text-blue-600" />
                <span className="font-bold text-xs text-foreground">Chuyển khoản trực tiếp</span>
                <span className="text-[10px] text-muted-foreground">Nhận hướng dẫn quét mã QR</span>
              </button>

              {/* Visa Card option */}
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all flex flex-col gap-2 ${
                  paymentMethod === "card"
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-muted-foreground/30 bg-card"
                }`}
              >
                <CreditCard className="h-8 w-8 text-orange-600" />
                <span className="font-bold text-xs text-foreground">Thẻ Visa / MasterCard</span>
                <span className="text-[10px] text-muted-foreground">Thử thanh toán thẻ qua cổng</span>
              </button>
            </div>

            {/* Sub-panel for Bank instructions */}
            {paymentMethod === "bank" && (
              <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-4 text-xs text-foreground flex flex-col gap-2 mt-2 leading-relaxed">
                <span className="font-extrabold text-blue-700 dark:text-blue-400">HƯỚNG DẪN CHUYỂN KHOẢN:</span>
                <p>Quý khách vui lòng chuyển khoản theo thông tin chi tiết dưới đây. Đơn hàng sẽ được duyệt giao ngay khi nhận được báo có:</p>
                <div className="grid grid-cols-2 gap-2 font-semibold bg-card p-3 rounded-lg border border-border/50">
                  <div>Tên ngân hàng:</div>
                  <div className="text-primary font-bold">Ngân hàng TMCP Ngoại Thương (Vietcombank)</div>
                  <div>Chủ tài khoản:</div>
                  <div>CONG TY CP CONG CU VINA</div>
                  <div>Số tài khoản:</div>
                  <div className="text-accent font-black tracking-wide">1029384756</div>
                  <div>Nội dung chuyển khoản:</div>
                  <div className="text-primary font-bold italic">Tên KH + Số điện thoại đặt hàng</div>
                </div>
              </div>
            )}

            {/* Sub-panel for Credit Cards */}
            {paymentMethod === "card" && (
              <div className="border border-border/60 bg-muted/15 rounded-2xl p-4 flex flex-col gap-3 mt-2">
                <span className="font-bold text-xs text-foreground/80">Nhập thông tin thẻ (Bản thử nghiệm):</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Số thẻ (4111 2222 3333 4444)"
                      className="bg-card border border-border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-accent w-full"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Hạn dùng (MM/YY)"
                      className="bg-card border border-border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-accent w-full"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Checkout Pricing Summary */}
        <div className="flex flex-col gap-6">
          
          {/* Coupon input */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <h3 className="font-extrabold text-base text-foreground flex items-center gap-1.5">
              <Ticket className="h-4.5 w-4.5 text-accent" />
              Mã Khuyến Mãi
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Nhập mã..."
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="bg-secondary/40 text-foreground border border-border rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary/20 flex-1 uppercase"
              />
              <Button type="button" onClick={applyCoupon} size="sm" className="text-xs font-bold cursor-pointer">
                Áp Dụng
              </Button>
            </div>
            {discountPercent > 0 && (
              <span className="text-xs font-bold text-green-600 dark:text-green-400">
                Đã giảm 10% (mã VINATOOL10)
              </span>
            )}
          </div>

          {/* Checkout items receipt list */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-xs flex flex-col gap-4">
            <h3 className="font-extrabold text-base text-foreground pb-3 border-b border-border/50">
              Chi Tiết Đơn Hàng ({cartItems.length})
            </h3>

            {/* List items mini scroll */}
            <div className="max-h-60 overflow-y-auto divide-y divide-border/30 pr-1 flex flex-col gap-2.5">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3 pt-2.5 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-10 w-10 object-cover rounded-lg border border-border shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xs text-foreground truncate">{item.name}</h5>
                    <span className="text-[10px] text-muted-foreground">
                      Số lượng: {item.quantity} x {item.price.toLocaleString("vi-VN")} đ
                    </span>
                  </div>
                  <span className="text-xs font-black text-foreground shrink-0 self-center">
                    {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                  </span>
                </div>
              ))}
            </div>

            {/* Pricing math details */}
            <div className="border-t border-border/50 pt-4 flex flex-col gap-2.5 text-xs text-foreground/80">
              <div className="flex justify-between">
                <span>Cộng tiền hàng:</span>
                <span className="font-bold text-foreground">{cartTotal.toLocaleString("vi-VN")} đ</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400 font-bold">
                  <span>Mã giảm giá ({discountPercent}%):</span>
                  <span>- {discountAmount.toLocaleString("vi-VN")} đ</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                {shippingFee === 0 ? (
                  <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded">
                    Miễn phí
                  </span>
                ) : (
                  <span className="font-bold text-foreground">{shippingFee.toLocaleString("vi-VN")} đ</span>
                )}
              </div>
            </div>

            {/* Grand Total */}
            <div className="border-t border-border/50 pt-4 flex justify-between items-baseline">
              <span className="font-extrabold text-sm text-foreground">Tổng cộng phải trả:</span>
              <span className="text-xl font-black text-accent">{finalTotal.toLocaleString("vi-VN")} đ</span>
            </div>

            {/* Place Order CTA */}
            <Button
              type="submit"
              variant="accent"
              className="w-full py-3 font-extrabold text-sm cursor-pointer shadow-md mt-2"
            >
              Xác Nhận Đặt Hàng & Thanh Toán
            </Button>

            {/* Security reassurance footer */}
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground font-semibold pt-2.5 border-t border-border/40 text-center">
              <ShieldCheck className="h-4 w-4 text-green-600" />
              <span>Giao dịch bảo mật 256-bit SSL</span>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
}
