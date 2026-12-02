"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/lib/cart/useCart";
import { cn, formatPrice, formatPricePerKg, formatQuantity } from "@/lib/utils";
import type { ProductVariant } from "@/types/database";
import { Button } from "@/components/ui/Button";

const { min, step, max, initial } = siteConfig.catalog.quantity;
const { freeFromKg } = siteConfig.delivery;

type Props = {
  product: {
    id: string;
    name: string;
    image_url: string | null;
    price: number;
    is_available: boolean;
  };
  variants: ProductVariant[];
};

export function PurchasePanel({ product, variants }: Props) {
  const { items, addItem } = useCart();
  const [variantIndex, setVariantIndex] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(initial);
  const [added, setAdded] = useState(false);

  const variant = variantIndex === null ? null : variants[variantIndex];
  const unitPrice = product.price + (variant?.price_extra ?? 0);
  const needsVariant = variants.length > 0 && !variant;
  const canBuy = product.is_available && !needsVariant;

  const cartKg = items.reduce((sum, i) => sum + i.quantity, 0);

  const changeQuantity = (delta: number) => {
    setQuantity((q) => Math.min(max, Math.max(min, q + delta)));
    setAdded(false);
  };

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image_url,
      variantName: variant?.name ?? null,
      unitPrice,
      quantity,
    });
    setAdded(true);
  };

  const label = !product.is_available
    ? "Нет в наличии"
    : needsVariant
      ? "Сначала выберите вариант"
      : added
        ? "Добавлено в корзину"
        : "Добавить в корзину";

  const deliveryHint =
    cartKg <= 0
      ? `Бесплатная доставка при заказе от ${freeFromKg} кг`
      : cartKg >= freeFromKg
        ? `В корзине ${formatQuantity(cartKg)}: доставка бесплатная`
        : `В корзине ${formatQuantity(cartKg)}. До бесплатной доставки ещё ${formatQuantity(freeFromKg - cartKg)}`;

  return (
    <div className="rounded-card border border-line bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-ink-muted">Цена</span>
        <span className="text-xl font-bold text-brand-dark">{formatPricePerKg(unitPrice)}</span>
      </div>

      {variants.length > 0 && (
        <fieldset className="mt-5">
          <legend className="mb-3 text-sm font-semibold">Выберите вариант</legend>
          <div role="radiogroup" className="flex flex-wrap gap-2">
            {variants.map((v, i) => (
              <button
                key={v.name}
                type="button"
                role="radio"
                aria-checked={variantIndex === i}
                onClick={() => {
                  setVariantIndex(i);
                  setAdded(false);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                  variantIndex === i
                    ? "border-brand bg-brand text-white shadow-warm"
                    : "border-line bg-cream-soft hover:border-brand/50",
                )}
              >
                {v.name}
                {v.price_extra > 0 && ` +${formatPrice(v.price_extra)}`}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">Количество</span>
        <div
          className="flex items-center rounded-full border border-line bg-cream-soft"
          role="group"
          aria-label="Количество, кг"
        >
          <button
            type="button"
            aria-label="Уменьшить количество"
            disabled={quantity <= min}
            onClick={() => changeQuantity(-step)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span aria-live="polite" className="min-w-16 text-center font-bold tabular-nums">
            {formatQuantity(quantity)}
          </span>
          <button
            type="button"
            aria-label="Увеличить количество"
            disabled={quantity >= max}
            onClick={() => changeQuantity(step)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
        <span className="text-sm text-ink-muted">Итого</span>
        <span className="text-2xl font-bold">{formatPrice(unitPrice * quantity)}</span>
      </div>

      <Button className="mt-5 w-full" size="lg" disabled={!canBuy} onClick={handleAdd}>
        {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
        {label}
      </Button>

      {added && (
        <Button href="/cart" variant="secondary" className="mt-3 w-full">
          Перейти в корзину
        </Button>
      )}

      <p className="mt-4 text-center text-xs text-ink-muted">{deliveryHint}</p>
    </div>
  );
}