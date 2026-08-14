import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh Sách Thiết Bị & Dụng Cụ | VinaTool - Công Cụ Vượt Trội",
  description: "Khám phá danh mục dụng cụ cầm tay chính hãng Makita, Bosch, DeWalt tại VinaTool. Cam kết chất lượng, bảo hành điện tử chính hãng, giao hàng toàn quốc.",
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
