import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "success" | "warning" | "danger" | "outline";
  className?: string;
}

export function Badge({ children, variant = "primary", className = "" }: BadgeProps) {
  const baseStyle =
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 select-none";

  const variantStyles = {
    primary: "bg-primary text-primary-foreground shadow-xs",
    secondary: "bg-secondary text-secondary-foreground border border-border",
    accent: "bg-accent text-accent-foreground shadow-xs",
    success: "bg-emerald-600 text-white shadow-xs",
    warning: "bg-amber-500 text-amber-950 shadow-xs",
    danger: "bg-red-400 text-white shadow-xs",
    outline: "bg-transparent text-foreground border border-border",
  };

  return (
    <span className={`${baseStyle} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
