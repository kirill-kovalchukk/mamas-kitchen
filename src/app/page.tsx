import { Hero } from "@/components/home/Hero";
import { HomeCatalog } from "@/components/home/HomeCatalog";
import { getCategories } from "@/lib/data/categories";
import { getHomeCatalog } from "@/lib/data/products";

export const revalidate = 60;

export default async function HomePage() {
  const [categories, catalog] = await Promise.all([getCategories(), getHomeCatalog(4)]);

  return (
    <>
      <Hero />
      <HomeCatalog
        featured={catalog.featured}
        products={catalog.products}
        categories={categories}
        failed={catalog.failed}
      />
    </>
  );
}