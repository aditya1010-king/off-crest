import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/**
 * Server-only Supabase client using the service role key.
 *
 * All Supabase access in this app happens server-side (checkout POSTs to
 * a Route Handler, the owner dashboard reads/writes via Server
 * Components/Actions) - the browser never talks to Supabase directly.
 * That keeps the security model simple: one trusted server client,
 * protected by RLS as defense-in-depth, rather than juggling anon vs.
 * service-role clients across client and server code.
 *
 * The `server-only` import above makes this throw a build error if ever
 * accidentally imported into a Client Component.
 */
let cachedClient: SupabaseClient<Database> | null = null;

export function getSupabaseServerClient(): SupabaseClient<Database> {
  if (cachedClient) return cachedClient;

  const url = process.env.SUPABASE_URL;
  // Supabase has two naming generations for the server-side admin key:
  // the legacy JWT-based "service_role" key (SUPABASE_SERVICE_ROLE_KEY),
  // and the newer "secret key" format (sb_secret_..., SUPABASE_SECRET_KEY).
  // Support both so this works regardless of which a given project uses.
  const serviceRoleKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    console.error(
      "[DEBUG] Supabase env vars missing — SUPABASE_URL:",
      !!url,
      "SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY:",
      !!serviceRoleKey
    );
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY) environment variables. " +
        "Copy .env.local.example to .env.local and fill in your Supabase project credentials."
    );
  }

  // TEMP DEBUG LOGGING — remove once the 500 is resolved.
  console.log("[DEBUG] Supabase env vars loaded:", {
    url,
    serviceRoleKeyPrefix: serviceRoleKey.slice(0, 12) + "…",
    serviceRoleKeyLength: serviceRoleKey.length,
  });

  cachedClient = createClient<Database>(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cachedClient;
}
