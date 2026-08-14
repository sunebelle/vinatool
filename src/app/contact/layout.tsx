import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liên Hệ VinaTool | Tư Vấn Kỹ Thuật & Đơn Hàng 24/7",
  description: "Liên hệ VinaTool qua hotline 1900 88 99 22 hoặc gửi yêu cầu hỗ trợ trực tuyến về bảo hành, tư vấn sản phẩm cơ khí cầm tay chính hãng.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
