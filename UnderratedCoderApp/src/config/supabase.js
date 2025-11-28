import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace these with your actual Supabase credentials
const SUPABASE_URL = 'https://kebmkwudjlpsvsenwcem.supabase.co'; // e.g., 'https://xxxxx.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlYm1rd3Vkamxwc3ZzZW53Y2VtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MjAzNDYsImV4cCI6MjA3OTQ5NjM0Nn0.-KGSqx3rTxZGYX4WAcJXV6wG2qyIZB2ZG7CzQh-R7Jg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
