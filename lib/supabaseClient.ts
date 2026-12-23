import { createClient } from "@supabase/supabase-js";

/** Public (read-only) Supabase client. In the browser, load it with import() only when it is needed. */
export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://dqsoseefmiwyjkgqmphh.supabase.co";
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_bF2JcJ0IPvCaVgeybXJKGw_JBtrS7sx";

export const supabase = createClient(supabaseUrl, supabaseKey);
