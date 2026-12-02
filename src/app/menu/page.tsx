import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { getCategories } from "@/lib/data/categories";
import { getMenuProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Меню",
  description:
    "Пельмени, вареники, налистники, картофельники, домашние блюда, выпечка и торты. Домашняя еда от Mama's Kitchen.",
};

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export default async function MenuPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const [categories, { products, failed }] = await Promise.all([
    getCategories(),
    getMenuProducts(),
  ]);

  const initialCategory = categories.find((c) => c.slug === category)?.id ?? "all";

  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand">
          Из нашей кухни
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">Меню</h1>
      </div>

      <div className="mt-10">
        {failed ? (
          <p className="text-center text-ink-muted">
            Не удалось загрузить меню. Обновите страницу.
          </p>
        ) : (
                   <MenuBrowser
            products={products}
            categories={categories}
            initialCategory={initialCategory}
            syncUrl
          />
        )}
      </div>
    </Container>
  );
}