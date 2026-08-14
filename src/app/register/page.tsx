"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, MapPin, Lock, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validations
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng nhập đầy đủ thông tin bắt buộc.",
        variant: "warning",
      });
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast({
        title: "Lỗi mật khẩu",
        description: "Mật khẩu xác nhận không trùng khớp.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Simulate register call
    setTimeout(() => {
      const success = register(form.name, form.email, form.phone, form.address);
      setLoading(false);

      if (success) {
        toast({
          title: "Đăng Ký Thành Viên Thành Công!",
          description: `Chào mừng ${form.name} tham gia cộng đồng VinaTool.`,
          variant: "success",
        });
        router.push("/");
      } else {
        toast({
          title: "Lỗi đăng ký",
          description: "Định dạng email không hợp lệ.",
          variant: "destructive",
        });
      }
    }, 1200);
  };

  return (
    <div className="max-w-md mx-auto my-12 px-4 py-8 bg-card border border-border rounded-3xl shadow-sm w-full animate-fade-in flex flex-col gap-6">
      {/* Header logo & title */}
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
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
          <span className="text-2xl font-black tracking-tight text-primary dark:text-foreground">
            VINA<span className="text-accent">TOOL</span>
          </span>
        </Link>
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">Đăng Ký Thành Viên</h2>
        <p className="text-xs text-muted-foreground mt-1">Đăng ký để cập nhật thông tin vận đơn nhanh nhất và lưu địa chỉ nhận hàng.</p>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Họ và tên của bạn"
          id="name"
          value={form.name}
          onChange={handleInputChange}
          placeholder="Ví dụ: Nguyễn Văn A..."
          icon={<User className="h-4.5 w-4.5" />}
          required
        />

        <Input
          label="Địa chỉ email liên hệ"
          type="email"
          id="email"
          value={form.email}
          onChange={handleInputChange}
          placeholder="yourname@gmail.com..."
          icon={<Mail className="h-4.5 w-4.5" />}
          required
        />

        <Input
          label="Số điện thoại di động"
          id="phone"
          value={form.phone}
          onChange={handleInputChange}
          placeholder="09xx xxx xxx..."
          icon={<Phone className="h-4.5 w-4.5" />}
          required
        />

        <Input
          label="Địa chỉ giao nhận hàng mặc định"
          id="address"
          value={form.address}
          onChange={handleInputChange}
          placeholder="Số nhà, Tên đường, Quận Huyện, Thành phố..."
          icon={<MapPin className="h-4.5 w-4.5" />}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Mật khẩu"
            type="password"
            id="password"
            value={form.password}
            onChange={handleInputChange}
            placeholder="Mật khẩu..."
            icon={<Lock className="h-4.5 w-4.5" />}
            required
          />
          <Input
            label="Nhập lại mật khẩu"
            type="password"
            id="confirmPassword"
            value={form.confirmPassword}
            onChange={handleInputChange}
            placeholder="Xác nhận..."
            icon={<Lock className="h-4.5 w-4.5" />}
            required
          />
        </div>

        <Button
          type="submit"
          variant="accent"
          loading={loading}
          icon={<UserPlus className="h-4.5 w-4.5" />}
          className="w-full py-3 font-extrabold text-sm cursor-pointer mt-2"
        >
          Đăng Ký Tài Khoản
        </Button>
      </form>

      {/* Redirect back to sign in */}
      <div className="border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
        <span>Đã có tài khoản? </span>
        <Link href="/login" className="text-primary hover:underline font-extrabold">
          Đăng nhập ngay
        </Link>
      </div>
    </div>
  );
}
