import { createClient } from "@supabase/supabase-js";

// Service role key — server-only, never expose to the client
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);
