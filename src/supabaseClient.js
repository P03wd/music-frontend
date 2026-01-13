import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase project URL and anon key
const supabaseUrl = 'https://jjyolujzcwozwnfyytfg.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqeW9sdWp6Y3dvenduZnl5dGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0MTM4NzYsImV4cCI6MjA4MTk4OTg3Nn0.GNML2BtSGu-rOfg20lCCr6XiDy2e0_dqmBIGoDCSZG0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});
