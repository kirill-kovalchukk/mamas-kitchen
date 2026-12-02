import { ChefHat, Heart, Leaf, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const benefits = [
  { icon: ChefHat, title: "Домашнее приготовление", text: "Готовим дома, как для своей семьи." },
  { icon: Leaf, title: "Качественные ингредиенты", text: "Внимательно выбираем продукты для каждого блюда." },
  { icon: UtensilsCrossed, title: "Разнообразное меню", text: "От пельменей и вареников до выпечки и тортов." },
  { icon: Heart, title: "Забота о каждом заказе", text: "Каждый заказ готовим с вниманием и душой." },
];

export function Benefits() {
  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Почему мы" title="Вкус, которому доверяют дома" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-card border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}