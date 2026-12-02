"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Phone,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart, type CartItem } from "@/lib/cart/useCart";
import { formatPrice, formatPricePerKg, formatQuantity } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const { min, step, max } = siteConfig.catalog.quantity;
const { freeFromKg } = siteConfig.delivery;
const { phone, phoneHref } = siteConfig.contacts;

function Thumb({ item }: { item: CartItem }) {
  return (
    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-deep sm:h-24 sm:w-24">
      {item.image ? (
        <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-brand/40">
          <UtensilsCrossed className="h-7 w-7" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}

export function CartView() {
  const { items, total, updateQuantity, removeItem, clear } = useCart();
  const [notice, setNotice] = useState(false);

  // До гидратации корзина из localStorage ещё недоступна, поэтому показываем заглушку
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className="mt-10 h-48 animate-pulse rounded-card bg-cream-deep/50" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-card border border-line bg-white p-10 text-center shadow-soft">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cream-deep text-brand">
          <ShoppingBag className="h-7 w-7" />
        </span>
        <h2 className="font-display text-xl font-bold">Корзина пуста</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Выберите любимые блюда в меню, и они появятся здесь.
        </p>
        <Button href="/menu" className="mt-6">
          Перейти в меню
        </Button>
      </div>
    );
  }

  const totalKg = items.reduce((s, i) => s + i.quantity, 0);
  const progress = Math.min(100, (totalKg / freeFromKg) * 100);
  const left = Math.max(0, freeFromKg - totalKg);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.key}
            className="flex gap-4 rounded-card border border-line bg-white p-4 shadow-soft"
          >
            <Thumb item={item} />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold leading-snug sm:text-lg">
                    {item.name}
                  </h3>
                  {item.variantName && (
                    <p className="mt-0.5 text-sm text-ink-muted">{item.variantName}</p>
                  )}
                  <p className="mt-0.5 text-sm text-ink-muted">{formatPricePerKg(item.unitPrice)}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Удалить: ${item.name}`}
                  onClick={() => removeItem(item.key)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream-deep hover:text-brand"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                <div
                  className="flex items-center rounded-full border border-line bg-cream-soft"
                  role="group"
                  aria-label={`Количество: ${item.name}`}
                >
                  <button
                    type="button"
                    aria-label="Уменьшить количество"
                    disabled={item.quantity <= min}
                    onClick={() => updateQuantity(item.key, item.quantity - step)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="min-w-14 text-center text-sm font-bold tabular-nums">
                    {formatQuantity(item.quantity)}
                  </span>
                  <button
                    type="button"
                    aria-label="Увеличить количество"
                    disabled={item.quantity >= max}
                    onClick={() => updateQuantity(item.key, item.quantity + step)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-brand transition-colors hover:bg-white disabled:opacity-30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-bold">{formatPrice(item.unitPrice * item.quantity)}</p>
              </div>
            </div>
          </li>
        ))}

        <li className="px-1">
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Очистить корзину?")) clear();
            }}
            className="text-sm font-semibold text-ink-muted transition-colors hover:text-brand"
          >
            Очистить корзину
          </button>
        </li>
      </ul>

      <aside className="rounded-card border border-line bg-white p-6 shadow-soft lg:sticky lg:top-28">
        <h2 className="font-display text-xl font-bold">Ваш заказ</h2>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-muted">Общий вес</dt>
            <dd className="font-semibold">{formatQuantity(totalKg)}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-line pt-4">
            <dt className="text-ink-muted">Итого</dt>
            <dd className="text-2xl font-bold">{formatPrice(total)}</dd>
          </div>
        </dl>

        <div className="mt-5 rounded-2xl bg-cream-soft p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Gift className="h-4 w-4 text-brand" />
            {left === 0
              ? "Доставка бесплатная"
              : `До бесплатной доставки ещё ${formatQuantity(left)}`}
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream-deep">
            <div
              className="h-full rounded-full bg-brand-gradient transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {left > 0 && (
            <p className="mt-3 text-xs text-ink-muted">
              Заказы до {freeFromKg} кг можно забрать самостоятельно по адресу{" "}
              {siteConfig.contacts.address} или заказать такси.
            </p>
          )}
        </div>

        <Button className="mt-5 w-full" size="lg" onClick={() => setNotice(true)}>
          Купить
        </Button>

        {notice && (
          <p role="status" className="animate-fade-in mt-4 rounded-2xl bg-cream-deep/60 p-4 text-sm leading-relaxed">
            Онлайн-оформление заказа скоро заработает. А пока вы можете оформить заказ по
            телефону:{" "}
            <a href={phoneHref} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              <Phone className="h-3.5 w-3.5" /> {phone}
            </a>
          </p>
        )}

        <Link href="/menu" className="mt-4 block text-center text-sm font-semibold text-brand hover:underline">
          Продолжить выбор
        </Link>
      </aside>
    </div>
  );
}