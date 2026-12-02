import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBanner() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-white shadow-warm sm:px-12">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Готовы заказать?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85 sm:text-lg">
            Выберите любимые блюда в меню и оформите заказ. Мы приготовим его с заботой.
          </p>
          <Button href="/menu" variant="light" size="lg" className="mt-8">
            Посмотреть меню
          </Button>
        </div>
      </Container>
    </section>
  );
}