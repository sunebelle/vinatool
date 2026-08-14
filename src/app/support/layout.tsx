import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trung Tâm Hỗ Trợ Khách Hàng | VinaTool",
  description: "Tra cứu thời hạn bảo hành điện tử chính hãng, đọc hướng dẫn giao nhận đồng kiểm và chính sách đổi trả hàng trong vòng 7 ngày tại VinaTool.",
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
