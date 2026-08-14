import React from "react";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark" | "brand";
}

export default function Logo({ className = "h-9 w-9", variant = "brand" }: LogoProps) {
  // Determine color classes based on variant
  const hexagonColor = variant === "light" ? "text-white" : "text-primary";
  const gearColor = variant === "light" ? "text-slate-400" : "text-primary/60";
  const vColor = "text-accent"; // Always accent orange for the brand highlight

  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Hexagon */}
      <path
        d="M12 2L21.5 7.5v11L12 22L2.5 18.5v-11L12 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className={hexagonColor}
      />
      {/* Inner Gear Teeth */}
      <circle
        cx="12"
        cy="12"
        r="5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 2"
        className={gearColor}
      />
      {/* Central Stylized Caliper V-shape */}
      <path
        d="M8 9l4 7l4-7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={vColor}
      />
    </svg>
  );
}
