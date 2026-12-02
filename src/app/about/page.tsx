import type { Metadata } from "next";
import Link from "next/link";
import { ChefHat, Heart, Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCategories } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "О нас",
  description:
    "Mama's Kitchen: домашняя еда, приготовленная с заботой из качественных ингредиентов.",
};

export const revalidate = 60;

const values = [
  { icon: ChefHat, title: "Домашнее приготовление", text: "Готовим так, как для своей семьи." },
  { icon: Leaf, title: "Качественные ингредиенты", text: "Внимательно относимся к выбору продуктов." },
  { icon: Heart, title: "Забота о каждом заказе", text: "Каждый заказ готовим с вниманием и душой." },
];

export default async function AboutPage() {
  const categories = await getCategories();

  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        eyebrow="О нас"
        title="Домашняя еда, приготовленная с заботой"
        description={`${siteConfig.name} — небольшой домашний бизнес. Мы готовим блюда из качественных ингредиентов, с вниманием к каждой детали и со вкусом настоящей домашней кухни.`}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-card border border-line bg-white p-6 shadow-soft">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white">
              <Icon className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <h2 className="font-display text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
          </div>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="mt-12 rounded-card border border-line bg-cream-soft p-8 text-center">
          <h2 className="font-display text-2xl font-bold">Что мы готовим</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/menu?category=${c.slug}`}
                  className="inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 text-center">
        <Button href="/menu" size="lg">
          Посмотреть меню
        </Button>
      </div>
    </Container>
  );
}