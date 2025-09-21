import { createClient } from '@supabase/supabase-js';
import Config from 'react-native-config';

const supabaseUrl = Config.SUPABASE_URL;
const supabaseAnonKey = Config.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth service
export const authService = {
  signUp: async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  onAuthStateChange: (callback) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// AI service for calling Supabase Edge Functions
export const aiService = {
  generateFromImage: async (imageData, description) => {
    const { data, error } = await supabase.functions.invoke('generate-from-image', {
      body: {
        imageData,
        description,
      },
    });
    return { data, error };
  },

  generateFromKeywords: async (keywords, artType, theme, materials, colors, inspiration) => {
    const { data, error } = await supabase.functions.invoke('generate-from-keywords', {
      body: {
        keywords,
        artType,
        theme,
        materials,
        colors,
        inspiration,
      },
    });
    return { data, error };
  },
};
