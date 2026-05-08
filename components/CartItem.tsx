"use client";

import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { dispatch } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      {/* Image */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
              {product.category}
            </span>
            <h3 className="text-sm font-semibold text-gray-900 mt-0.5 line-clamp-2">
              {product.name}
            </h3>
          </div>
          <button
            onClick={() => dispatch({ type: "REMOVE_ITEM", productId: product.id })}
            className="flex-shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity Controls */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() =>
                dispatch({ type: "UPDATE_QUANTITY", productId: product.id, quantity: quantity - 1 })
              }
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-gray-900"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-semibold text-gray-900">
              {quantity}
            </span>
            <button
              onClick={() =>
                dispatch({ type: "UPDATE_QUANTITY", productId: product.id, quantity: quantity + 1 })
              }
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-gray-900"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="text-base font-bold text-gray-900">
              ${(product.price * quantity).toFixed(2)}
            </div>
            {quantity > 1 && (
              <div className="text-xs text-gray-400">${product.price.toFixed(2)} each</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
