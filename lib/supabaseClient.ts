import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "./supabaseConfig";

/** Public (read-only) Supabase client. In the browser, load it with import() only when it is needed. */
export const supabase = createClient(supabaseUrl, supabaseKey);
