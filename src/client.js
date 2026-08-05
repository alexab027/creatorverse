import { createClient } from "@supabase/supabase-js";

const URL = "https://duxlmxuwuwzahpszymvn.supabase.co";
const API_KEY = "sb_publishable_CozyMvvTTQiSjC269qLEEg_4pAJXPwS";

export const supabase = createClient(URL, API_KEY);
