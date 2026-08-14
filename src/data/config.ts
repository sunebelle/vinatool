export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  link: string;
  buttonText: string;
  isActive: boolean;
}

export interface AdSpace {
  id: string;
  position: "home_top" | "home_sidebar" | "product_list" | "product_detail" | "sidebar_ads";
  title: string;
  imageUrl: string;
  link: string;
  isActive: boolean;
  type: "banner" | "banner-small" | "card";
}

export interface CompanyInfo {
  name: string;
  logoText: string;
  slogan: string;
  phone: string;
  hotline: string;
  email: string;
  address: string;
  workingHours: string;
  mapEmbedUrl: string;
  socials: {
    facebook: string;
    youtube: string;
    zalo: string;
  };
}

export const COMPANY_INFO: CompanyInfo = {
  name: "CÔNG TY CỔ PHẦN CÔNG CỤ VINA (VINATOOL)",
  logoText: "VinaTool",
  slogan: "Công Cụ Vượt Trội - Kiến Tạo Tương Lai",
  phone: "1900 88 99 22",
  hotline: "0866 114 802",
  email: "support@vinatool.vn",
  address: "Tòa nhà VinaTool, Số 123 Đường Láng, Phường Láng Hạ, Quận Đống Đa, Hà Nội",
  workingHours: "Thứ 2 - Thứ 7: 8h00 - 18h00 | Chủ nhật: 9h00 - 16h00",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.09681418357!2d105.8137356154023!3d21.02881189315359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab5b8f6797a7%3A0xb3638062e7834574!2zMTIzIMSQxrDhu51uZyBMw6FuZywgTmd1eeG7hW4gVHHLo2ksIMSQ4buRbmcgxJBhLCBIw6AgTuG7mWksIFZpZXRuYW0!5e0!3m2!1sen!2s!4v1628888888888!5m2!1sen!2s",
  socials: {
    facebook: "https://facebook.com/vinatool.official",
    youtube: "https://youtube.com/c/vinatool",
    zalo: "https://zalo.me/0866114802  ",
  },
};

export const HERO_BANNERS: Banner[] = [
  {
    id: "banner-1",
    title: "ĐẠI TIỆC DỤNG CỤ PIN CHÍNH HÃNG",
    subtitle: "Giảm tới 35% cho tất cả dòng máy khoan, máy mài pin công nghệ mới từ Bosch, Makita, Dewalt",
    imageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200",
    link: "/products?category=may-dung-pin",
    buttonText: "Mua Ngay Cực Ưu Đãi",
    isActive: true,
  },
  {
    id: "banner-2",
    title: "MÁY KHOAN ĐIỆN & MÁY CƯA CHUYÊN NGHIỆP",
    subtitle: "Sức mạnh vượt trội, hoạt động bền bỉ trong mọi công trình. Bảo hành chính hãng 12 tháng.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",
    link: "/products?category=may-dung-dien",
    buttonText: "Khám Phá Bộ Sưu Tập",
    isActive: true,
  },
  {
    id: "banner-3",
    title: "THIẾT BỊ ĐO & MÁY DÒ TỰ ĐỘNG CHUẨN XÁC",
    subtitle: "Dẫn đầu công nghệ đo lường khoảng cách, dò kim loại, độ ẩm. Đơn giản hóa quy trình thi công.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
    link: "/products?category=thiet-bi-dung-cu-do",
    buttonText: "Xem Danh Sách Thiết Bị",
    isActive: true,
  },
];

export const ADS_PLACEMENTS: AdSpace[] = [
  {
    id: "ad-sidebar-1",
    position: "sidebar_ads",
    title: "Ưu đãi Vàng - Tặng mũ bảo hiểm bảo hộ cao cấp khi mua đơn hàng trên 2 triệu!",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400",
    link: "/products?category=dung-cu-bao-ho",
    isActive: true,
    type: "card",
  },
  {
    id: "ad-list-top",
    position: "product_list",
    title: "Xả Kho Thiết Bị Đo Lường & Dụng Cụ Hơi - Đồng Giá Từ 499k",
    imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1000",
    link: "/products?price_max=1000000",
    isActive: true,
    type: "banner",
  },
  {
    id: "ad-detail-sidebar",
    position: "product_detail",
    title: "Combo Công Cụ Đồ Nghề Cầm Tay Đa Năng - Giảm Thêm 10% Cho Hội Viên",
    imageUrl: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=600",
    link: "/products?category=cong-cu-do-nghe",
    isActive: true,
    type: "card",
  },
];
