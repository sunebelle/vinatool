"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Phone,
  Clock,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  LogOut,
  ShoppingBag,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES, searchProducts, Product } from "@/data/products";
import { COMPANY_INFO } from "@/data/config";
import Logo from "@/components/common/Logo";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { cartCount, cartTotal } = useCart();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };
  const { user, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle search autocomplete
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const results = searchProducts(searchQuery);
      setSearchResults(results.slice(0, 5));
      setShowSearchDropdown(true);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchDropdown(false);
    }
  };

  const handleResultClick = (productId: string) => {
    router.push(`/products/${productId}`);
    setSearchQuery("");
    setShowSearchDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-card/90 backdrop-blur-md border-b border-border shadow-sm">
      {/* Top utility bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <Phone className="h-3.5 w-3.5 text-accent" />
              Hotline: {COMPANY_INFO.phone}
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-primary-foreground/80">
              <Clock className="h-3.5 w-3.5" />
              {COMPANY_INFO.workingHours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-primary-foreground/90 font-medium">
              Vinatool: <span className="text-accent italic font-semibold">{COMPANY_INFO.slogan}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Mobile hamburger menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1 text-foreground/80 hover:text-foreground cursor-pointer"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Logo className="h-9 w-9" />
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-primary dark:text-foreground">
                VINA<span className="text-accent">TOOL</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground -mt-1 hidden sm:block">
                Professional Industrial Tools
              </span>
            </div>
          </Link>

          {/* Search bar */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-lg relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm máy khoan, máy cưa, thiết bị đo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary/50 text-foreground border border-border focus:border-primary/50 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Autocomplete Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
                <div className="p-2 border-b border-border text-xs text-muted-foreground font-medium">
                  Kết quả tìm kiếm phù hợp
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleResultClick(product.id)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-muted text-left border-b border-border/40 last:border-0 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-10 w-10 object-cover rounded-md border border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold truncate text-foreground">
                          {product.name}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          Mã: {product.code}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-accent">
                          {product.price.toLocaleString("vi-VN")} đ
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="p-2 bg-muted/30 border-t border-border text-center">
                  <button
                    onClick={handleSearchSubmit}
                    className="text-xs text-primary font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Xem tất cả kết quả <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons (Theme, Account, Cart) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Theme selector */}
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground/80 hover:bg-secondary rounded-full cursor-pointer transition-colors"
              title="Đổi giao diện"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5 text-accent" />
              )}
            </button>

            {/* Profile account */}
            <div ref={profileRef} className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center gap-1.5 p-1.5 hover:bg-secondary rounded-full cursor-pointer transition-colors"
                  >
                    <div className="h-8 w-8 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  </button>

                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-lg py-2 z-50 animate-fade-in">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-bold text-foreground truncate">{user.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/support"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted"
                          onClick={() => setShowProfileDropdown(false)}
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Lịch sử đơn hàng ({user.orders?.length || 0})
                        </Link>
                      </div>
                      <div className="border-t border-border pt-1">
                        <button
                          onClick={() => {
                            logout();
                            setShowProfileDropdown(false);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 text-left cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" />
                          Đăng xuất
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 p-2 text-foreground/80 hover:bg-secondary rounded-full cursor-pointer transition-colors"
                  title="Tài khoản"
                >
                  <User className="h-5 w-5" />
                </Link>
              )}
            </div>

            {/* Cart summary */}
            <Link
              href="/cart"
              className="flex items-center gap-2 p-2 bg-accent/10 hover:bg-accent/15 text-accent rounded-full relative cursor-pointer transition-colors"
              title="Giỏ hàng"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-card">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Main categories bar & static page links */}
      <nav className="hidden lg:block border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center">
            {/* Mega menu products */}
            <div className="relative group py-3 pr-6">
              <button className="flex items-center gap-1.5 text-foreground hover:text-primary cursor-pointer transition-colors">
                Danh mục sản phẩm
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              {/* Mega menu dropdown */}
              <div className="absolute top-full left-0 w-[600px] bg-card border border-border rounded-xl shadow-xl p-4 grid grid-cols-2 gap-3 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 mt-0">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.slug}`}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted border border-transparent hover:border-border/50 transition-all"
                  >
                    <div className="h-10 w-10 shrink-0 bg-primary/5 text-primary rounded-lg flex items-center justify-center font-bold">
                      {cat.shortCut}
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-foreground mb-0.5">{cat.name}</h5>
                      <p className="text-xs text-muted-foreground line-clamp-1 font-normal">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="h-4 w-px bg-border my-auto"></div>

            {/* Static pages link */}
            <div className="flex gap-6 pl-6 py-3">
              <Link
                href="/"
                className={`${
                  isActive("/")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Trang chủ
              </Link>
              <Link
                href="/about"
                className={`${
                  isActive("/about")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Giới thiệu
              </Link>
              <Link
                href="/products"
                className={`${
                  isActive("/products")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Sản phẩm
              </Link>
              <Link
                href="/news"
                className={`${
                  isActive("/news")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Tin tức & Hướng dẫn
              </Link>
              <Link
                href="/support"
                className={`${
                  isActive("/support")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Hỗ trợ kỹ thuật
              </Link>
              <Link
                href="/contact"
                className={`${
                  isActive("/contact")
                    ? "text-accent font-bold"
                    : "text-foreground/80 hover:text-primary"
                } transition-colors`}
              >
                Liên hệ
              </Link>
            </div>
          </div>
          
          <div className="text-accent text-xs font-bold py-3">
            Đổi trả trong 7 ngày - Giao hỏa tốc
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex justify-start">
          <div className="w-80 max-w-full bg-card h-full flex flex-col p-5 shadow-2xl relative overflow-y-auto animate-slide-right">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-muted text-foreground/80 hover:text-foreground cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Mobile search */}
            <div className="mt-8 mb-6">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Tìm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-secondary/60 text-foreground border border-border focus:border-primary/50 rounded-lg py-2.5 pl-4 pr-10 text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Mobile nav links */}
            <div className="flex flex-col gap-4 text-base font-bold text-foreground">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Trang chủ
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/about") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Giới thiệu
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/products") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Sản phẩm
              </Link>
              <div className="border-t border-border my-2"></div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-black">Danh Mục Sản Phẩm</p>
              <div className="grid grid-cols-1 gap-2 pl-2">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-semibold text-foreground/80 hover:text-accent py-1"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <div className="border-t border-border my-2"></div>
              <Link
                href="/news"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/news") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Tin tức & Hướng dẫn
              </Link>
              <Link
                href="/support"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/support") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Hỗ trợ kĩ thuật
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`${isActive("/contact") ? "text-accent font-bold" : "text-foreground/80 hover:text-primary"}`}
              >
                Liên hệ
              </Link>
            </div>

            <div className="mt-auto pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground mb-1">{COMPANY_INFO.name}</p>
              <p className="text-xs font-bold text-primary flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-accent" />
                Hotline: {COMPANY_INFO.phone}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
