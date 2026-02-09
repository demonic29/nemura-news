import { createClient, SupabaseClient } from "@supabase/supabase-js";

let supabaseInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
    // Return existing instance if already created
    if (supabaseInstance) {
        return supabaseInstance;
    }

    // Only run on client side
    if (typeof window === "undefined") {
        return null;
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        console.error("❌ Supabase environment variables are missing!");
        console.error("Expected: NEXT_PUBLIC_SUPABASE_URL");
        console.error("Expected: NEXT_PUBLIC_SUPABASE_ANON_KEY");
        return null;
    }

    try {
        supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
        console.log("✓ Supabase client initialized");
        return supabaseInstance;
    } catch (error) {
        console.error("❌ Failed to initialize Supabase:", error);
        return null;
    }
};

export const supabase = getSupabaseClient();
