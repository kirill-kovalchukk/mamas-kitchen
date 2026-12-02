import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { Category } from "@/types/database";

export type CategoryItem = Pick<
  Category,
  "id" | "name" | "slug" | "description" | "image_url"
>;

// cache() убирает повторный запрос, если категории нужны и в layout, и на странице
export const getCategories = cache(async (): Promise<CategoryItem[]> => {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id,name,slug,description,image_url")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
  console.error("[catalog] categories:", error.message);
    return [];
  }
  return data ?? [];
});