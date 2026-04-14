import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const supabaseUrl = 'https://irqburrbdqhdfohfqtrm.supabase.co'
const supabaseKey = 'sb_publishable_g6juqCJWysFP3oUxdSBhJw_sQSH6qib'

export const supabase = createClient(supabaseUrl, supabaseKey)