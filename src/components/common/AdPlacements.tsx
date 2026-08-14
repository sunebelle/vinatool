"use client";

import React from "react";
import Link from "next/link";
import { ADS_PLACEMENTS, AdSpace } from "@/data/config";
import { ExternalLink } from "lucide-react";

interface AdPlacementsProps {
  position: AdSpace["position"];
  className?: string;
}

export default function AdPlacements({ position, className = "" }: AdPlacementsProps) {
  // Find active ads for the specified position
  const activeAds = ADS_PLACEMENTS.filter((ad) => ad.position === position && ad.isActive);

  if (activeAds.length === 0) return null;

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {activeAds.map((ad) => {
        if (ad.type === "banner") {
          return (
            <Link
              key={ad.id}
              href={ad.link}
              className="group relative block w-full rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/20 transition-all aspect-[4/1] md:aspect-[5/1]"
            >
              <img
                src={ad.imageUrl}
                alt={ad.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center px-6 md:px-12 text-white">
                <span className="bg-accent text-white font-bold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full w-fit mb-2">
                  Quảng Cáo
                </span>
                <h4 className="text-sm md:text-xl font-bold leading-tight max-w-lg drop-shadow">
                  {ad.title}
                </h4>
              </div>
            </Link>
          );
        }

        // Render card ads (like in sidebar list)
        return (
          <div
            key={ad.id}
            className="group relative bg-card border border-border rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all"
          >
            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-border/40">
              <img
                src={ad.imageUrl}
                alt={ad.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-2 right-2 bg-black/60 text-white font-bold text-[8px] tracking-wider uppercase px-1.5 py-0.5 rounded">
                Tài Trợ
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h5 className="font-bold text-sm text-foreground leading-snug line-clamp-2">
                {ad.title}
              </h5>
              <Link
                href={ad.link}
                className="inline-flex items-center gap-1 text-xs text-accent font-bold hover:underline cursor-pointer"
              >
                Khám Phá Ngay <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
