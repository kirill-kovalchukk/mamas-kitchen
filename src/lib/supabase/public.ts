import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { supabaseUrl, supabasePublishableKey } from "./env";

export function createPublicClient() {
  return createSupabaseClient(supabaseUrl, supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}