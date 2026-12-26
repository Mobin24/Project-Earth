import { createClient } from '@supabase/supabase-js';
import { SUPABASE_KEY, SUPABASE_URL } from './config';

// For the admin panel only. The public pages use plain requests, so visitors do not download this library.
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { detectSessionInUrl: false }, // the site keeps its routes in the URL hash
});
