import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Корзина",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-center font-display text-3xl font-bold sm:text-5xl">Корзина</h1>
      <CartView />
    </Container>
  );
}