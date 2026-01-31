import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// These will be filled with your keys
const SUPABASE_URL = 'https://fnbecvoefzajlreigcct.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZuYmVjdm9lZnphamxyZWlnY2N0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4NjMzNjgsImV4cCI6MjA4NTQzOTM2OH0.QNgpZFysnb6ie-tfLj93bkLU1S4YrrGzDlP9xuKBA44';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
