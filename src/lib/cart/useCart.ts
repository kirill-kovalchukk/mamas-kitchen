"use client";

import { useCallback, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { round2 } from "@/lib/utils";

export type CartItem = {
  key: string;
  productId: string;
  name: string;
  image: string | null;
  variantName: string | null;
  unitPrice: number;
  quantity: number;
};

const STORAGE_KEY = "mk-cart-v1";
const EMPTY: CartItem[] = [];
const { min, max } = siteConfig.catalog.quantity;

let cache: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isItem(x: unknown): x is CartItem {
  if (!x || typeof x !== "object") return false;
  const i = x as Record<string, unknown>;
  return (
    typeof i.key === "string" &&
    typeof i.productId === "string" &&
    typeof i.name === "string" &&
    typeof i.unitPrice === "number" &&
    typeof i.quantity === "number" &&
    i.quantity > 0 &&
    (i.variantName === null || typeof i.variantName === "string") &&
    (i.image === null || typeof i.image === "string")
  );
}

function getSnapshot(): CartItem[] {
  if (!loaded) {
    loaded = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      cache = Array.isArray(parsed) ? parsed.filter(isItem) : EMPTY;
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function emit(next: CartItem[]) {
  cache = next;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // хранилище недоступно: корзина живёт до закрытия страницы
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false; // изменили в другой вкладке
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const clamp = (q: number) => Math.min(max, Math.max(min, Math.round(q)));

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const addItem = useCallback((input: Omit<CartItem, "key">) => {
    const key = `${input.productId}::${input.variantName ?? ""}`;
    const current = getSnapshot();
    const existing = current.find((i) => i.key === key);
    emit(
      existing
        ? current.map((i) =>
            i.key === key
              ? { ...i, unitPrice: input.unitPrice, quantity: clamp(i.quantity + input.quantity) }
              : i,
          )
        : [...current, { ...input, key, quantity: clamp(input.quantity) }],
    );
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    emit(getSnapshot().map((i) => (i.key === key ? { ...i, quantity: clamp(quantity) } : i)));
  }, []);

  const removeItem = useCallback((key: string) => {
    emit(getSnapshot().filter((i) => i.key !== key));
  }, []);

  const clear = useCallback(() => emit(EMPTY), []);

  const total = round2(items.reduce((s, i) => s + i.unitPrice * i.quantity, 0));

  return { items, count: items.length, total, addItem, updateQuantity, removeItem, clear };
}