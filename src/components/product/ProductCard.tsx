"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatPricePerKg } from "@/lib/utils";
import { parseVariants } from "@/types/database";
import type { ProductCardData } from "@/lib/data/products";
import { ProductModal } from "./ProductModal";

export function ProductCard({ product }: { product: ProductCardData }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const variants = parseVariants(product.variants);
  const extras = variants.map((v) => v.price_extra);
  const fromPrice = product.price + (extras.length ? Math.min(...extras) : 0);
  const priceVaries = extras.length > 0 && Math.max(...extras) !== Math.min(...extras);

  return (
    <>
      <article className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line/60 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-warm active:scale-[0.98] sm:rounded-card">
        <div className="relative">
          <ProductImage src={product.image_url} alt={product.name} />
          {!product.is_available && (
            <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white sm:left-3 sm:top-3 sm:text-xs">
              Нет в наличии
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-5">
          <h3 className="font-display text-[0.95rem] font-bold leading-snug sm:text-lg">
            <button
              ref={triggerRef}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
              className="text-left after:absolute after:inset-0"
            >
              {product.name}
            </button>
          </h3>

          {product.description && (
            <p className="mt-2 hidden line-clamp-2 text-sm leading-relaxed text-ink-muted sm:block">
              {product.description}
            </p>
          )}
          {variants.length > 0 && (
            <p className="mt-1.5 text-[11px] font-semibold text-brand sm:mt-3 sm:text-xs">
              Есть варианты
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-2 pt-3 sm:pt-5">
            <span className="text-sm font-bold text-brand-dark sm:text-base">
              {priceVaries && "от "}
              {formatPricePerKg(fromPrice)}
            </span>
            <span
              aria-hidden
              className="hidden items-center gap-1 text-sm font-semibold text-brand transition-all group-hover:gap-2 sm:inline-flex"
            >
              Выбрать <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </article>

      {open && <ProductModal product={product} onClose={close} />}
    </>
  );
}