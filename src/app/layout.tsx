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

                {/* Floating Zalo Contact Widget */}
                <a
                  href="https://zalo.me/0866114802"
                  target="_blank"
                  rel="noreferrer"
                  className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-primary/90 hover:bg-primary/95 text-white px-4 py-2.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 group border border-white/20 cursor-pointer"
                  aria-label="Liên hệ Zalo"
                >
                  {/* Pulse background animation */}
                  <span className="absolute -inset-0.5 rounded-full bg-primary opacity-40 animate-ping -z-10 group-hover:animate-none" />

                  {/* Speech bubble with Z icon */}
                  <svg
                    className="h-5.5 w-5.5 fill-none stroke-current"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    <text
                      x="50%"
                      y="55%"
                      dominantBaseline="middle"
                      textAnchor="middle"
                      fill="currentColor"
                      stroke="none"
                      fontSize="9"
                      fontWeight="black"
                      fontFamily="sans-serif"
                    >
                      Z
                    </text>
                  </svg>
                  <span className="text-xs font-black tracking-wide">Zalo Chat</span>
                </a>
              </ToastProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
