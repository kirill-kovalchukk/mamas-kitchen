export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type ProductVariant = {
  name: string;
  price_extra: number;
};

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  ingredients: string | null;
  price: number;
  unit: string | null;
  image_url: string | null;
  images: unknown;
  is_available: boolean;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  variants: unknown; // в БД jsonb, разбираем через parseVariants
  created_at: string;
  updated_at: string;
};

/** Безопасно приводит jsonb к списку вариантов (мусор отбрасывается). */
export function parseVariants(raw: unknown): ProductVariant[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    if (
      item &&
      typeof item === "object" &&
      typeof (item as { name?: unknown }).name === "string"
    ) {
      const extra = Number((item as { price_extra?: unknown }).price_extra ?? 0);
      return [
        {
          name: (item as { name: string }).name,
          price_extra: Number.isFinite(extra) ? extra : 0,
        },
      ];
    }
    return [];
  });
}