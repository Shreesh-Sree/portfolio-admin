import { createClient } from "@supabase/supabase-js";

// Client for static data fetching (ISR/SSG) where no cookies/auth are needed.
export function createStaticSupabaseClient() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}
