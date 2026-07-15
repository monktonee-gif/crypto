export const hasSupabaseConfig = Boolean(window.__SUPABASE_URL__ && window.__SUPABASE_ANON_KEY__);
export const supabase = {
  auth: { signInWithPassword: async () => ({ data: null }), signUp: async () => ({ data: null }) },
  from: (table) => ({ select: async () => ({ data: [], table }) })
};
