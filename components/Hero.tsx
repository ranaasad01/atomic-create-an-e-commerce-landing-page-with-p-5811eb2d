import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5">
              <Star className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
              <span className="text-orange-300 text-sm font-medium">Summer Sale — Up to 40% Off</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                Discover Products
                <span className="block text-orange-400">{"You'll Love"}</span>
              </h1>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                Shop the latest trends in electronics, fashion, and accessories. Curated collections, unbeatable prices, and fast delivery — all in one place.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#products"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#promo"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                View Deals
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-xs text-gray-400 mt-0.5">Happy Customers</div>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1,200+</div>
                <div className="text-xs text-gray-400 mt-0.5">Products</div>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">4.9★</div>
                <div className="text-xs text-gray-400 mt-0.5">Avg. Rating</div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-transparent rounded-3xl" />
              <img
                src="https://cdn.prod.website-files.com/659415b46df8ea43c3877776/67d49f3d8922c5f1f1c33801_featured-products-blog-post-cover-image.jpg"
                alt="Featured products"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-orange-500 fill-orange-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Top Rated</div>
                  <div className="text-sm font-bold text-gray-900">4.9 / 5.0</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
