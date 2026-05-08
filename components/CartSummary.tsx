"use client";

import { ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from "@/context/CartContext";

export default function CartSummary() {
  const { subtotal } = useCart();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 space-y-4 sticky top-24">
      <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="font-medium text-green-600">FREE</span>
          ) : (
            <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
          )}
        </div>
        {shipping > 0 && (
          <p className="text-xs text-orange-500 bg-orange-50 px-3 py-2 rounded-lg">
            Add ${(50 - subtotal).toFixed(2)} more for free shipping!
          </p>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Estimated Tax (8%)</span>
          <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-200 pt-3 flex justify-between">
          <span className="font-bold text-gray-900">Total</span>
          <span className="font-bold text-xl text-gray-900">${total.toFixed(2)}</span>
        </div>
      </div>

      <button className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30">
        Proceed to Checkout
        <ArrowRight className="w-4 h-4" />
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
        <span>🔒</span>
        <span>Secure checkout — SSL encrypted</span>
      </div>

      <div className="flex items-center justify-center gap-3 pt-1">
        {["💳", "🏦", "📱"].map((icon, i) => (
          <div key={i} className="w-10 h-6 bg-white border border-gray-200 rounded flex items-center justify-center text-sm">
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
}
