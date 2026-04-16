import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabaseInstance = null

try {
    if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Supabase URL or Key is missing in environment variables.')
    }
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey)
} catch (error) {
    console.error('Supabase Initialization Error:', error)
    // Re-throw so global error handler in index.html catches it
    throw error
}

export const supabase = supabaseInstance
