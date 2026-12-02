import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { parseVariants, type Product } from "@/types/database";

export const dynamic = "force-dynamic";

type Row = Pick<Product, "id" | "name" | "price" | "is_available" | "variants">;

export default async function TestSupabase() {
  const server = await createClient();
  const pub = createPublicClient();

  const [productsRes, categoriesRes] = await Promise.all([
    server
      .from("products")
      .select("id,name,price,is_available,variants")
      .order("sort_order")
      .limit(50),
    pub.from("categories").select("name,slug").order("sort_order"),
  ]);

  const products = (productsRes.data ?? []) as Row[];
  const categories = categoriesRes.data ?? [];

  return (
    <main className="mx-auto max-w-3xl p-8 text-sm">
      <h1 className="mb-4 text-xl font-bold">Проверка Supabase</h1>

      <p>
        Server client (товары):{" "}
        {productsRes.error
          ? `ОШИБКА: ${productsRes.error.message}`
          : `${products.length} шт.`}
      </p>
      <p>
        Public client (категории):{" "}
        {categoriesRes.error
          ? `ОШИБКА: ${categoriesRes.error.message}`
          : `${categories.length} шт.`}
      </p>

      {categories.length > 0 && (
        <p className="mt-2 text-ink-muted">
          {categories.map((c) => c.name).join(" · ")}
        </p>
      )}

      <ul className="mt-4 space-y-1">
        {products.map((p) => {
          const variants = parseVariants(p.variants);
          return (
            <li key={p.id}>
              {p.name}: {p.price} ₴/кг
              {!p.is_available && " (нет в наличии)"}
              {variants.length > 0 &&
                ` [${variants
                  .map((v) => `${v.name}${v.price_extra ? ` +${v.price_extra}` : ""}`)
                  .join(", ")}]`}
            </li>
          );
        })}
      </ul>
    </main>
  );
}