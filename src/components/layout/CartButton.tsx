"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart/useCart";

export function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Корзина, позиций: ${count}`}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-cream-deep/60"
    >
      <ShoppingBag className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-gradient px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}