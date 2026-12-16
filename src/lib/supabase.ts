import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://kbbhblysqkxcsbxwtoif.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_Kj1n_Y3ZDJjMP_V04_LdFQ_YfIxUq1S';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
