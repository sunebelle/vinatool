import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/components/ui/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VinaTool - Công Cụ Vượt Trội, Kiến Tạo Tương Lai",
  description: "Website doanh nghiệp chuyên phân phối và bán lẻ máy khoan pin, máy khoan búa, máy cưa, thiết bị đo chính hãng Bosch, Makita, DeWalt chất lượng cao.",
  keywords: "vinatool, máy khoan pin, máy dùng điện, dụng cụ cơ khí, thiết bị đo lường, makita, bosch, dewalt",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-200">
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <ToastProvider>
                <Header />
                <main className="flex-1 w-full flex flex-col">
                  {children}
                </main>
                <Footer />
              </ToastProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
