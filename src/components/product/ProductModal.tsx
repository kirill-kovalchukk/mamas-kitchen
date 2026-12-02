
"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Truck, Wheat, X } from "lucide-react";
import { AccordionItem } from "@/components/ui/Accordion";
import { ProductImage } from "@/components/ui/ProductImage";
import { parseVariants } from "@/types/database";
import type { ProductCardData } from "@/lib/data/products";
import { DeliveryInfo } from "./DeliveryInfo";
import { PurchasePanel } from "./PurchasePanel";

export function ProductModal({
  product,
  onClose,
}: {
  product: ProductCardData;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const variants = parseVariants(product.variants);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-[100] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        tabIndex={-1}
        className="animate-fade-up relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-cream shadow-warm outline-none sm:rounded-3xl"
      >
        <button
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          className="sticky top-3 z-10 float-right mr-3 mt-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-soft transition-colors hover:text-brand"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-2 md:gap-8">
          <div className="overflow-hidden rounded-card shadow-soft md:self-start">
            <ProductImage
              src={product.image_url}
              alt={product.name}
              sizes="(min-width: 768px) 400px, 100vw"
              priority
            />
          </div>

          <div>
            <h2 className="pr-10 font-display text-2xl font-bold leading-tight sm:text-3xl">
              {product.name}
            </h2>

            {product.description && (
              <p className="mt-3 leading-relaxed text-ink-muted">
                {product.description}
              </p>
            )}

            <div className="mt-5">
              <PurchasePanel
                product={{
                  id: product.id,
                  name: product.name,
                  image_url: product.image_url,
                  price: product.price,
                  is_available: product.is_available,
                }}
                variants={variants}
              />
            </div>

            <div className="mt-6">
              {product.ingredients && (
                <AccordionItem
                  title="Состав"
                  icon={<Wheat className="h-5 w-5 text-brand" />}
                >
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {product.ingredients}
                  </p>
                </AccordionItem>
              )}

           <AccordionItem
  title="Доставка"
  icon={<Truck className="h-5 w-5 text-brand" />}
>
  <p className="text-sm leading-relaxed text-ink-muted">
    Доставляем заказы по городу, а также отправляем большинство товаров
    по Украине. Подробные условия доставки можно посмотреть
    на странице «Контакты».
  </p>
</AccordionItem>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
