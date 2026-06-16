import { isSupabaseConfigured, supabase } from './supabase';

export type ContactFormPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export async function submitContactForm(payload: ContactFormPayload): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error(
      'Contact form is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to a .env file — see .env.example.',
    );
  }

  const { data, error } = await supabase.functions.invoke('submit-contact', {
    body: payload,
  });

  if (error) {
    throw new Error(error.message || 'Unable to send your message. Please try again.');
  }

  if (data && typeof data === 'object' && 'error' in data && data.error) {
    throw new Error(String(data.error));
  }
}
