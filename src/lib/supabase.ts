import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zwqmfhwqbjeylnitglop.supabase.co'
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cW1maHdxYmpleWxuaXRnbG9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5NTM4NjQsImV4cCI6MjA3MzUyOTg2NH0.zA3dixaohNl0G3eRcy1BffOJVF0iH0RN64-WNqFNQZw'
const supabase = createClient(supabaseUrl, supabaseKey)

export { supabase }