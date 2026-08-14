"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { X, CheckCircle, AlertTriangle, Info } from "lucide-react";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "warning" | "destructive";
}

interface ToastContextType {
  toast: (options: Omit<ToastMessage, "id">) => void;
  dismiss: (id: string) => void;
  toasts: ToastMessage[];
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toast = useCallback(({ title, description, variant = "default" }: Omit<ToastMessage, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      dismiss(id);
    }, 4000);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast, dismiss, toasts }}>
      {children}
      <div className="fixed top-8 right-6 z-55 flex flex-col gap-2 max-w-sm w-11/12 sm:w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border-l-4 shadow-xl border-y border-r transition-all duration-300 animate-slide-in-right bg-white dark:bg-slate-900 text-foreground ${
              t.variant === "success"
              ? "border-l-green-500 border-y-green-500/10 border-r-green-500/10"
                : t.variant === "destructive"
                ? "border-l-red-500 border-y-red-500/10 border-r-red-500/10"
                : t.variant === "warning"
                  ? "border-l-yellow-500 border-y-yellow-500/10 border-r-yellow-500/10"
                  : "border-l-primary border-y-border border-r-border"
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {t.variant === "success" && <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />}
              {t.variant === "destructive" && <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />}
              {t.variant === "warning" && <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />}
              {t.variant === "default" && <Info className="h-5 w-5 text-primary" />}
            </div>
            
            <div className="flex-1 flex flex-col gap-0.5">
              <span className="font-semibold text-sm leading-none">{t.title}</span>
              {t.description && (
                <span className="text-xs text-muted-foreground">{t.description}</span>
              )}
            </div>

            <button
              onClick={() => dismiss(t.id)}
              className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-0.5 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
