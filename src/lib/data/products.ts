import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { Product } from "@/types/database";

export type ProductCardData = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "description"
  | "ingredients"
  | "price"
  | "image_url"
  | "is_available"
  | "is_featured"
  | "variants"
  | "category_id"
>;

const COLUMNS =
  "id,name,slug,description,ingredients,price,image_url,is_available,is_featured,variants,category_id";

/** Всё активное меню. Только чтение, под RLS. */
async function fetchActiveProducts() {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select(COLUMNS)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[catalog] products:", error.message);
    return { products: [] as ProductCardData[], failed: true };
  }

  const rows = (data ?? []) as unknown as ProductCardData[];
  return {
    products: rows.map((p) => ({ ...p, price: Number(p.price) })),
    failed: false,
  };
}

export const getMenuProducts = fetchActiveProducts;

export async function getHomeCatalog(featuredLimit = 4) {
  const { products, failed } = await fetchActiveProducts();
  const available = products.filter((p) => p.is_available);
  const marked = available.filter((p) => p.is_featured);
  const featured = (marked.length > 0 ? marked : available).slice(0, featuredLimit);
  return { products, featured, failed };
}

// cache(): generateMetadata и страница делают один запрос на двоих
export const getProductBySlug = cache(
  async (slug: string): Promise<ProductCardData | null> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("products")
      .select(COLUMNS)
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error) {
      console.error("[catalog] product:", error.message);
      return null;
    }
    if (!data) return null;
    const row = data as unknown as ProductCardData;
    return { ...row, price: Number(row.price) };
  },
);