import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://qkpzxmywpnihwuvrxlfv.supabase.co"
const supabaseAnonKey = "sb_publishable_Dk_gL7YgNIXpE22wV-uITw_JMtTSu5H" 

export const supabase = createClient(supabaseUrl, supabaseAnonKey)