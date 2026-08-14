"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast({
        title: "Thiếu Thông Tin",
        description: "Vui lòng nhập đầy đủ Email và Mật khẩu.",
        variant: "warning",
      });
      return;
    }

    setLoading(true);

    // Simulate login call
    setTimeout(() => {
      const success = login(email, "Khách Hàng Thử Nghiệm");
      setLoading(false);

      if (success) {
        toast({
          title: "Đăng Nhập Thành Công!",
          description: `Chào mừng bạn quay lại với VinaTool.`,
          variant: "success",
        });
        
        // Go back to previous page or home
        router.push("/");
      } else {
        toast({
          title: "Lỗi Đăng Nhập",
          description: "Vui lòng kiểm tra định dạng email của bạn.",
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
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">Đăng Nhập Hệ Thống</h2>
        <p className="text-xs text-muted-foreground mt-1">Đăng nhập tài khoản để đặt hàng nhanh và tích lũy ưu đãi hội viên.</p>
      </div>

      {/* Login form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Địa chỉ Email"
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@example.com..."
          icon={<Mail className="h-4.5 w-4.5" />}
          required
        />

        <div className="flex flex-col gap-1.5">
          <Input
            label="Mật khẩu tài khoản"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu..."
            icon={<Lock className="h-4.5 w-4.5" />}
            required
          />
          <div className="text-right">
            <button
              type="button"
              onClick={() =>
                toast({
                  title: "Thử Nghiệm",
                  description: "Chức năng lấy lại mật khẩu đang được tích hợp.",
                  variant: "default",
                })
              }
              className="text-[11px] text-primary hover:underline font-semibold cursor-pointer"
            >
              Quên mật khẩu?
            </button>
          </div>
        </div>

        <Button
          type="submit"
          variant="accent"
          loading={loading}
          icon={<LogIn className="h-4.5 w-4.5" />}
          className="w-full py-3 font-extrabold text-sm cursor-pointer mt-2"
        >
          Đăng Nhập
        </Button>
      </form>

      {/* Extra actions redirecting to sign up */}
      <div className="border-t border-border/60 pt-4 text-center text-xs text-muted-foreground flex flex-col gap-2">
        <span>Tài khoản thử nhanh: <span className="font-bold text-accent">admin@vinatool.vn</span> | mật khẩu bất kỳ</span>
        <div>
          <span>Bạn chưa có tài khoản? </span>
          <Link
            href="/register"
            className="text-primary hover:underline font-extrabold inline-flex items-center gap-0.5"
          >
            Đăng ký thành viên <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
