"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface Order {
  id: string;
  date: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  shippingAddress: string;
  paymentMethod: string;
  status: "pending" | "processing" | "shipped" | "delivered";
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  orders: Order[];
}

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, name?: string) => boolean;
  register: (name: string, email: string, phone: string, address: string) => boolean;
  logout: () => void;
  addOrderToHistory: (order: Omit<Order, "id" | "date" | "status">) => Order;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("vinatool_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user storage", e);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      if (user) {
        localStorage.setItem("vinatool_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("vinatool_user");
      }
    }
  }, [user, mounted]);

  const login = (email: string, name = "Khách Hàng VinaTool") => {
    // Simple mock authentication: Any valid email gets logged in
    if (!email.includes("@")) return false;
    
    // Check if we already have local details or use defaults
    const mockUser: UserProfile = {
      name: email === "admin@vinatool.vn" ? "Quản trị viên" : name,
      email,
      phone: "0987654321",
      address: "123 Đường Láng, Đống Đa, Hà Nội",
      orders: [],
    };
    setUser(mockUser);
    return true;
  };

  const register = (name: string, email: string, phone: string, address: string) => {
    if (!email.includes("@") || !name) return false;
    const mockUser: UserProfile = {
      name,
      email,
      phone,
      address,
      orders: [],
    };
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const addOrderToHistory = (orderData: Omit<Order, "id" | "date" | "status">) => {
    const newOrder: Order = {
      ...orderData,
      id: "VT-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("vi-VN"),
      status: "pending",
    };

    if (user) {
      setUser((prevUser) => {
        if (!prevUser) return null;
        return {
          ...prevUser,
          orders: [newOrder, ...prevUser.orders],
        };
      });
    }

    return newOrder;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, addOrderToHistory }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
