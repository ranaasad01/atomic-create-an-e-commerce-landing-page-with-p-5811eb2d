"use client";

import { useState } from "react";
import { X, ArrowRight } from 'lucide-react';
import Link from "next/link";

export default function PromoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div id="promo" className="relative bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-center gap-4 text-center flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className="font-bold text-sm sm:text-base">
                SUMMER SALE — Extra 15% off with code:
              </span>
              <span className="bg-white/20 border border-white/40 text-white font-mono font-bold text-sm px-3 py-1 rounded-lg tracking-widest">
                WAVE15
              </span>
            </div>
          </div>
          <Link
            href="#products"
            className="inline-flex items-center gap-1.5 bg-white text-orange-600 font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-orange-50 transition-colors"
          >
            Shop Now
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-white/20 transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
