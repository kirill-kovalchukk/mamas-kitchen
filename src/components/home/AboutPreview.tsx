import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories = [
  "Пельмени",
  "Вареники",
  "Налисники",
  "Картофельники",
  "Домашние блюда",
  "Выпечка и торты",
];

export function AboutPreview() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="О нас"
            title="Кухня, где всё делают с заботой"
            description="Mama's Kitchen: небольшой семейный бизнес, который готовит домашнюю еду так, как готовят для самых близких: из качественных ингредиентов, с вниманием к каждой детали и со вкусом настоящей домашней кухни."
          />
          <Button href="/about" variant="secondary" className="mt-8">
            Узнать больше
          </Button>
        </div>
        <div className="rounded-card border border-line bg-white p-8 shadow-soft">
          <p className="mb-5 font-display text-xl font-bold">Что мы готовим</p>
          <ul className="flex flex-wrap gap-2.5">
            {categories.map((c) => (
              <li
                key={c}
                className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-brand-dark"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}