import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tin Tức & Cẩm Nang Kỹ Thuật | VinaTool",
  description: "Cập nhật tin tức khuyến mãi mới nhất, hướng dẫn kỹ thuật vận hành máy móc an toàn và các bài viết đánh giá dụng cụ cơ khí chuyên sâu tại VinaTool.",
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
