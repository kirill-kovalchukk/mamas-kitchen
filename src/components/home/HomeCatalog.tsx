"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/lib/data/categories";
import type { ProductCardData } from "@/lib/data/products";

type Props = {
  featured: ProductCardData[];
  products: ProductCardData[];
  categories: CategoryItem[];
  failed: boolean;
};

export function HomeCatalog({ featured, products, categories, failed }: Props) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const scrollToMenu = () =>
    requestAnimationFrame(() =>
      menuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );

  // Ссылки вида #menu (кнопки в карусели) открывают меню
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#menu") {
        setOpen(true);
        scrollToMenu();
      }
    };
    const id = requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const toggle = () => {
    if (!open) {
      setOpen(true);
      scrollToMenu();
    } else {
      setOpen(false);
    }
  };

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeading eyebrow="Из нашей кухни" title="Популярные блюда" />

        {featured.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="mt-12 text-center text-ink-muted">
            {failed ? "Не удалось загрузить меню. Обновите страницу." : "Меню скоро обновится."}
          </p>
        )}

        <div className="mt-10 text-center">
          <Button
            size="lg"
            variant={open ? "secondary" : "primary"}
            onClick={toggle}
            aria-expanded={open}
            aria-controls="menu-panel"
          >
            {open ? "Скрыть меню" : "Всё меню"}
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </Button>
        </div>

        <div id="menu" ref={menuRef} className="scroll-mt-24">
          {open && (
            <div id="menu-panel" className="animate-fade-up pt-12">
              <SectionHeading eyebrow="Наше меню" title="Всё меню" />
              <div className="mt-8">
                <MenuBrowser products={products} categories={categories} />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}