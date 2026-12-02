// Обращаться к process.env.NEXT_PUBLIC_* нужно напрямую (не через переменную),
// иначе Next не подставит значение в клиентский бандл.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error(
    "Не заданы NEXT_PUBLIC_SUPABASE_URL и/или NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY в .env.local",
  );
}

export const supabaseUrl: string = url;
export const supabasePublishableKey: string = publishableKey;