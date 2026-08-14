"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { COMPANY_INFO } from "@/data/config";
import { useToast } from "@/components/ui/Toast";

// Custom SVG components for brand icons removed in Lucide v1.0.0+
const Facebook = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Youtube = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

export default function Footer() {
  const { toast } = useToast();
  const [emailInput, setEmailInput] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim() && emailInput.includes("@")) {
      toast({
        title: "Đăng Ký Thành Công!",
        description: `Bản tin khuyến mại sẽ được gửi đến email ${emailInput}`,
        variant: "success",
      });
      setEmailInput("");
    } else {
      toast({
        title: "Lỗi Đăng Ký",
        description: "Vui lòng nhập đúng định dạng email.",
        variant: "destructive",
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Info Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <svg
              className="h-8 w-8 text-accent shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
            <span className="text-2xl font-black tracking-tight text-white">
              VINA<span className="text-accent">TOOL</span>
            </span>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed uppercase font-bold tracking-wider">
            {COMPANY_INFO.slogan}
          </p>
          <div className="flex flex-col gap-3 mt-2 text-sm text-slate-400">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4.5 w-4.5 text-accent shrink-0" />
              <span>Hotline: {COMPANY_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4.5 w-4.5 text-accent shrink-0" />
              <span>Email: {COMPANY_INFO.email}</span>
            </div>
          </div>
        </div>

        {/* Categories Link Column */}
        <div>
          <h4 className="text-white text-base font-bold mb-4 tracking-tight border-l-2 border-accent pl-2.5">
            Danh Mục Nổi Bật
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="hover:text-accent transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="hover:text-accent transition-colors font-bold text-xs text-accent">
                Xem tất cả danh mục &raquo;
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Care Support policies */}
        <div>
          <h4 className="text-white text-base font-bold mb-4 tracking-tight border-l-2 border-accent pl-2.5">
            Chính Sách & Hỗ Trợ
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/support?tab=purchase" className="hover:text-accent transition-colors">
                Chính sách mua hàng
              </Link>
            </li>
            <li>
              <Link href="/support?tab=warranty" className="hover:text-accent transition-colors">
                Chính sách bảo hành đổi trả
              </Link>
            </li>
            <li>
              <Link href="/support?tab=delivery" className="hover:text-accent transition-colors">
                Phương thức vận chuyển
              </Link>
            </li>
            <li>
              <Link href="/support" className="hover:text-accent transition-colors">
                Câu hỏi thường gặp (FAQ)
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent transition-colors">
                Về chúng tôi
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white text-base font-bold mb-1 tracking-tight border-l-2 border-accent pl-2.5">
            Đăng Ký Nhận Tin
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Nhận ngay các thông báo xả kho thanh lý, coupon giảm giá 10% và ưu đãi công cụ hàng tháng.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
            <input
              type="email"
              placeholder="Nhập email của bạn..."
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 text-sm text-slate-200 px-2 py-1.5"
              required
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-white rounded-md p-2 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {/* Social icons */}
          <div className="flex items-center gap-3 mt-2">
            <a
              href={COMPANY_INFO.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-800 hover:bg-accent hover:text-white rounded-full transition-all text-slate-400"
            >
              <Facebook className="h-4.5 w-4.5" />
            </a>
            <a
              href={COMPANY_INFO.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-800 hover:bg-red-600 hover:text-white rounded-full transition-all text-slate-400"
            >
              <Youtube className="h-4.5 w-4.5" />
            </a>
            <a
              href={COMPANY_INFO.socials.zalo}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-full text-xs font-bold transition-all text-slate-400"
            >
              Zalo
            </a>
          </div>
        </div>

      </div>

      {/* Copy-right & certificate */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span>&copy; {new Date().getFullYear()} VinaTool. Mọi quyền được bảo lưu.</span>
          <span>Đăng ký doanh nghiệp số 0102030405 cấp bởi Sở KH&ĐT Thành phố Hà Nội.</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 rounded bg-slate-850">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            <span>Sản phẩm chính hãng 100%</span>
          </div>
          <div className="h-8 w-16 border border-slate-800 rounded bg-slate-800 flex items-center justify-center font-black text-[9px] text-accent tracking-widest uppercase">
            BỘ CÔNG THƯƠNG
          </div>
        </div>
      </div>
    </footer>
  );
}
