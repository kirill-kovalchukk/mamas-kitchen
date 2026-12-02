import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Truck, Wheat } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AccordionItem } from "@/components/ui/Accordion";
import { ProductImage } from "@/components/ui/ProductImage";
import { DeliveryInfo } from "@/components/product/DeliveryInfo";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { getCategories } from "@/lib/data/categories";
import { getProductBySlug } from "@/lib/data/products";
import { formatPricePerKg } from "@/lib/utils";
import { parseVariants } from "@/types/database";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Блюдо не найдено" };

  const description =
    product.description?.slice(0, 160) ??
    `${product.name}: домашнее блюдо от Mama's Kitchen, ${formatPricePerKg(product.price)}.`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      images: product.image_url ? [product.image_url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const categories = await getCategories();
  const category = categories.find((c) => c.id === product.category_id);
  const variants = parseVariants(product.variants);

  const extras = variants.map((v) => v.price_extra);
  const fromPrice = product.price + (extras.length ? Math.min(...extras) : 0);
  const priceVaries = extras.length > 0 && Math.max(...extras) !== Math.min(...extras);

  return (
    <Container className="py-8 sm:py-12">
      <nav aria-label="Хлебные крошки" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-ink-muted">
        <Link href="/" className="hover:text-brand">Главная</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/menu" className="hover:text-brand">Меню</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-card shadow-soft">
            <ProductImage
              src={product.image_url}
              alt={product.name}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>

        <div>
          {category && (
            <Link
              href={`/menu?category=${category.slug}`}
              className="inline-block rounded-full bg-cream-deep px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark transition-colors hover:bg-brand hover:text-white"
            >
              {category.name}
            </Link>
          )}

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg font-bold text-brand-dark">
            {priceVaries && "от "}
            {formatPricePerKg(fromPrice)}
          </p>

          {product.description && (
            <p className="mt-5 leading-relaxed text-ink-muted">{product.description}</p>
          )}

          <div className="mt-7">
            <PurchasePanel
              product={{
                id: product.id,
                name: product.name,
                image_url: product.image_url,
                price: product.price,
                is_available: product.is_available,
              }}
              variants={variants}
            />
          </div>

          <div className="mt-8">
            {product.ingredients && (
              <AccordionItem title="Состав" icon={<Wheat className="h-5 w-5 text-brand" />}>
                <p className="text-sm leading-relaxed text-ink-muted">{product.ingredients}</p>
              </AccordionItem>
            )}
            <AccordionItem title="Доставка" icon={<Truck className="h-5 w-5 text-brand" />}>
              <DeliveryInfo />
            </AccordionItem>
          </div>
        </div>
      </div>
    </Container>
  );
}