import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://urpdpxncxaqqhfpvwwgl.supabase.co" ;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_0_Q8NsV8F6L6Ms1P9wIiQw_ism5seEf";

export const supabase = createClient(supabaseUrl, supabaseKey);