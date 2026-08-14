"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/config";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function ContactPage() {
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Tư vấn thông số kỹ thuật",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng nhập đầy đủ tên, số điện thoại và lời nhắn.",
        variant: "warning",
      });
      return;
    }

    setSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Gửi Yêu Cầu Thành Công!",
        description: `Cảm ơn bạn ${form.name}. VinaTool đã ghi nhận thư liên hệ và sẽ liên hệ hỗ trợ bạn qua điện thoại trong vòng 1-2 giờ.`,
        variant: "success",
      });
      setForm({
        name: "",
        phone: "",
        email: "",
        subject: "Tư vấn thông số kỹ thuật",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-background pb-16">
      {/* Contact Hero Banner */}
      <section className="relative w-full py-16 md:py-24 overflow-hidden bg-slate-950 text-white border-b border-slate-800 text-center">
        {/* Background Image with opacity */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
            alt="VinaTool customer service office"
            className="w-full h-full object-cover opacity-25"
          />
          {/* Gradient Overlay for legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/85 to-slate-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="text-accent text-xs font-black tracking-widest uppercase">
            Hỗ Trợ & Liên Hệ
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-2 mb-4 leading-tight text-white">
            Liên Hệ Với VinaTool
          </h1>
          <div className="h-1 w-16 bg-accent mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Mọi thắc mắc về đơn hàng, thông tin kỹ thuật máy móc, hợp tác đại lý dự án xin vui lòng liên hệ với VinaTool qua biểu mẫu dưới đây hoặc các đường dây nóng.
          </p>
        </div>
      </section>

      {/* Main Form Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
        {/* Left Column: Direct info and embedded map */}
        <div className="flex flex-col gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-xs flex flex-col gap-4">
            <h3 className="font-extrabold text-base text-foreground mb-1 pb-2 border-b border-border/50">
              Thông Tin Liên Hệ Trực Tiếp
            </h3>
            
            <div className="flex flex-col gap-3 text-sm text-foreground/80">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Địa chỉ văn phòng & Showroom:</span>
                  <span className="text-muted-foreground">{COMPANY_INFO.address}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-accent shrink-0" />
                <div>
                  <span className="font-bold block">Hotline kinh doanh:</span>
                  <span className="text-muted-foreground">{COMPANY_INFO.phone} (Mã nhánh 1: Đơn hàng; Nhánh 2: Kỹ thuật)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-accent shrink-0" />
                <div>
                  <span className="font-bold block">Thư điện tử hỗ trợ:</span>
                  <span className="text-muted-foreground">{COMPANY_INFO.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Thời gian tiếp nhận khách hàng:</span>
                  <span className="text-muted-foreground">{COMPANY_INFO.workingHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google map iframe */}
          <div className="rounded-2xl border border-border overflow-hidden shadow-xs h-72 w-full">
            <iframe
              src={COMPANY_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              title="VinaTool map location"
            />
          </div>
        </div>

        {/* Right Column: Contact form */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-xs">
          <h3 className="font-extrabold text-base text-foreground mb-4 pb-2 border-b border-border/50">
            Gửi Thư Điện Tử Liên Hệ
          </h3>

          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Họ và tên của bạn"
                id="name"
                value={form.name}
                onChange={handleInputChange}
                placeholder="Nhập tên của bạn..."
                required
              />
              <Input
                label="Số điện thoại di động"
                id="phone"
                value={form.phone}
                onChange={handleInputChange}
                placeholder="Số điện thoại..."
                required
              />
            </div>

            <Input
              label="Địa chỉ email liên hệ (Không bắt buộc)"
              id="email"
              type="email"
              value={form.email}
              onChange={handleInputChange}
              placeholder="user@example.com..."
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="subject" className="text-sm font-medium text-foreground/80">Chủ đề liên hệ</label>
              <select
                id="subject"
                value={form.subject}
                onChange={handleInputChange}
                className="bg-card text-foreground border border-border rounded-lg py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-sm border-border hover:border-muted-foreground/40 h-[46px]"
              >
                <option value="Tư vấn thông số kỹ thuật">Tư vấn thông số kỹ thuật máy móc</option>
                <option value="Hỗ trợ bảo hành sửa chữa">Hỗ trợ bảo hành sửa chữa đổi mới</option>
                <option value="Hợp tác kinh doanh đại lý">Hợp tác kinh doanh, đại lý dự án</option>
                <option value="Ý kiến đóng góp dịch vụ">Ý kiến đóng góp phản hồi dịch vụ</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-medium text-foreground/80">Nội dung chi tiết lời nhắn</label>
              <textarea
                id="message"
                placeholder="Nhập chi tiết yêu cầu hỗ trợ của bạn tại đây..."
                value={form.message}
                onChange={handleInputChange}
                rows={4}
                className="bg-card text-foreground border border-border focus:border-primary/50 focus:ring-primary/20 rounded-lg px-4 py-2.5 text-sm resize-none"
                required
              />
            </div>

            <Button
              type="submit"
              variant="accent"
              loading={submitting}
              icon={<Send className="h-4.5 w-4.5" />}
              className="py-3 font-extrabold text-sm cursor-pointer shadow mt-2 ml-auto"
            >
              Gửi Yêu Cầu Liên Hệ
            </Button>
          </form>
        </div>
      </div>
      </div>
    </div>
  );
}
