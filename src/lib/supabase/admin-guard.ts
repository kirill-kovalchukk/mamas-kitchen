import "server-only";
import { createClient } from "./server";

/**
 * Вызывать в начале КАЖДОЙ админской Server Action / Route Handler / страницы.
 * getUser() проверяет токен на сервере Supabase, а не только подпись в cookie.
 * Запись в admin_users ищем под RLS: политика пропустит только админа.
 */
export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) throw new Error("UNAUTHENTICATED");

  const { data, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !data) throw new Error("FORBIDDEN");

  return { supabase, user };
}