import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới Thiệu | VinaTool - Hơn 10 Năm Đồng Hành Cùng Thợ Việt",
  description: "Tìm hiểu lịch sử phát triển, sứ mệnh cung cấp thiết bị cầm tay, máy khoan pin, dụng cụ đo chính hãng Makita, Bosch, DeWalt uy tín hàng đầu tại Việt Nam.",
};

import { ShieldCheck, Award, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { COMPANY_INFO } from "@/data/config";

export default function AboutPage() {
  const values = [
    {
      title: "Chính Hãng Tuyệt Đối",
      description: "Chúng tôi cam kết toàn bộ máy móc, phụ kiện phân phối đều nhập khẩu chính ngạch 100%, đền tiền gấp 10 lần phát hiện hàng nhái.",
      icon: <ShieldCheck className="h-6 w-6 text-accent" />,
    },
    {
      title: "Kỹ Thuật Chuyên Sâu",
      description: "Đội ngũ kỹ sư VinaTool am hiểu tường tận thông số thiết bị, luôn hỗ trợ hướng dẫn vận hành, sửa chữa trọn đời sản phẩm.",
      icon: <Award className="h-6 w-6 text-accent" />,
    },
    {
      title: "Khách Hàng Làm Trung Tâm",
      description: "Mọi chính sách giao hàng hỏa tốc, bảo hành điện tử nhanh chóng, đổi mới 7 ngày đều hướng tới sự an tâm cao nhất của quý khách.",
      icon: <Users className="h-6 w-6 text-accent" />,
    },
  ];

  return (
    <div className="w-full flex-1 flex flex-col bg-background pb-16">
      
      {/* Hero Header Banner */}
      <section className="bg-slate-900 text-white py-16 md:py-24 text-center border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-accent text-xs font-black tracking-widest uppercase">
            Hồ Sơ Doanh Nghiệp
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-2 mb-6 leading-tight">
            VinaTool - Công Cụ Vượt Trội, Kiến Tạo Tương Lai
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Hành trình hơn 10 năm đồng hành cùng những người thợ Việt, kiến tạo những giá trị cơ khí bền vững bằng trang thiết bị và dịch vụ đẳng cấp quốc tế.
          </p>
        </div>
      </section>

      {/* Main introduction content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text and Slogan */}
          <div className="flex flex-col gap-5 text-sm text-foreground/80 leading-relaxed">
            <h2 className="text-2xl md:text-3xl font-extrabold text-title-blue tracking-tight leading-snug">
              Lịch Sử Phát Triển Và Sứ Mệnh Của Chúng Tôi
            </h2>
            <div className="h-1 w-12 bg-accent rounded-full mb-2"></div>
            <p>
              Được thành lập từ năm 2016, <strong>{COMPANY_INFO.name}</strong> xuất phát từ một cửa hàng cơ khí nhỏ tại Hà Nội với khát vọng đơn giản hóa quy trình tiếp cận công nghệ xây dựng hiện đại cho nhà thầu Việt Nam.
            </p>
            <p>
              Qua thời gian dài cải tiến chất lượng phục vụ, VinaTool đã trở thành đại lý ủy quyền chính thức cấp I của hàng loạt thương hiệu cơ khí hàng đầu thế giới như <strong>Makita, Bosch, DeWalt, Stanley, Laisai, Safety Jogger</strong>. Chúng tôi tự hào phân phối các dòng máy khoan, máy cắt bàn, máy hơi và dụng cụ đo lường đạt tiêu chuẩn quốc tế cho hơn 15.000 dự án xây dựng dân dụng, công nghiệp lớn nhỏ trên toàn quốc.
            </p>
            <p>
              Sứ mệnh của chúng tôi không chỉ dừng lại ở bán lẻ công cụ chất lượng, mà còn là người bạn đồng hành tin cậy, chuyển giao công nghệ thi công hiện đại, an toàn và tối ưu hóa hiệu suất làm việc cho từng người thợ Việt.
            </p>
          </div>

          {/* Right image box with overlay frame details */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-border bg-muted/15 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600"
              alt="VinaTool store overview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-6 text-white">
              <div>
                <span className="bg-accent text-white font-bold text-[9px] tracking-widest uppercase px-2 py-0.5 rounded mb-1.5 inline-block">
                  Trụ Sở Chính
                </span>
                <h4 className="font-extrabold text-sm sm:text-base leading-snug">Showroom & Văn phòng đại diện VinaTool tại Hà Nội</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-muted/30 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-title-blue tracking-tight">
              Giá Trị Cốt Lõi
            </h2>
            <p className="text-xs text-muted-foreground mt-2">
              Những nguyên tắc nền tảng định hình văn hóa làm việc và phục vụ tại VinaTool
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <Card key={i} className="flex flex-col items-center text-center p-6 h-full">
                <div className="p-4 bg-primary/5 text-primary rounded-2xl mb-4 shrink-0 shadow-xs">
                  {v.icon}
                </div>
                <h3 className="font-extrabold text-base text-foreground mb-2.5">
                  {v.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Authorized Partners display */}
      <section className="max-w-7xl mx-auto px-4 py-16 w-full text-center">
        <h2 className="text-xl md:text-2xl font-extrabold text-title-blue tracking-tight mb-2">
          Đối Tác Ủy Quyền Chính Thức
        </h2>
        <p className="text-xs text-muted-foreground mb-8">
          VinaTool vinh dự hợp tác phân phối linh kiện, máy móc trực tiếp từ các tập đoàn cơ khí toàn cầu
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {["BOSCH", "MAKITA", "DEWALT", "STANLEY"].map((brand) => (
            <div
              key={brand}
              className="border border-border/80 rounded-xl p-5 bg-card flex items-center justify-center font-black tracking-widest text-slate-400 text-sm hover:text-primary hover:border-primary/20 hover:shadow-sm transition-all"
            >
              {brand} AUTHORIZED
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/products">
            <Button variant="accent" className="font-bold py-2.5 px-6 cursor-pointer">
              Bắt Đầu Khám Phá Mua Sắm &raquo;
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
