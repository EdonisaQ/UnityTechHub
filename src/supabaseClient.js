import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://qkpzxmywpnihwuvrxlfv.supabase.co"   // URL e projektit tënd
const supabaseAnonKey = "sb_publishable_Dk_gL7YgNIXpE22wV-uITw_JMtTSu5H" // ky që e kopjove

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

