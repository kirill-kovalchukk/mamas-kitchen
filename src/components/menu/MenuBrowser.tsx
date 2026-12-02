"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/lib/data/categories";
import type { ProductCardData } from "@/lib/data/products";

type Props = {
  products: ProductCardData[];
  categories: CategoryItem[];
  initialCategory?: string; // id категории или "all"
  syncUrl?: boolean; // обновлять ?category= в адресе (страница /menu)
};

export function MenuBrowser({
  products,
  categories,
  initialCategory = "all",
  syncUrl = false,
}: Props) {
  const router = useRouter();
  const [active, setActive] = useState(initialCategory);
  const [prevInitial, setPrevInitial] = useState(initialCategory);
  const [query, setQuery] = useState("");

  // Адрес изменился снаружи (ссылка из меню или футера): подстраиваем выбор
  if (prevInitial !== initialCategory) {
    setPrevInitial(initialCategory);
    setActive(initialCategory);
  }

  const select = (id: string) => {
    setActive(id);
    if (syncUrl) {
      const slug = categories.find((c) => c.id === id)?.slug;
      router.replace(slug ? `/menu?category=${slug}` : "/menu", { scroll: false });
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (active === "all" || p.category_id === active) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          (p.description ?? "").toLowerCase().includes(q)),
    );
  }, [products, active, query]);

  const chip = (isActive: boolean) =>
    cn(
      "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all",
      isActive
        ? "border-brand bg-brand-gradient text-white shadow-warm"
        : "border-line bg-white hover:border-brand/50",
    );

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button type="button" className={chip(active === "all")} onClick={() => select("all")}>
            Все
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={chip(active === c.id)}
              onClick={() => select(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <label className="relative block md:w-72">
          <span className="sr-only">Поиск по меню</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск блюда"
            className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-ink-muted/70 focus:border-brand"
          />
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-ink-muted">
          Ничего не нашлось. Попробуйте другой запрос или категорию.
        </p>
      )}
    </div>
  );
}