import { SUPABASE_KEY, SUPABASE_URL } from './config';

// kind: member, volunteer, sponsor, message or subscriber. Returns an error message, or null when it was saved.
export async function submitForm(kind, entry) {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_form`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, entry }),
    });
    if (response.ok) return null;
    if (response.status === 400) return 'Something in the form is missing or too long. Please check it and send again.';
    if (response.status === 429) return 'Too many entries were sent just now. Please wait ten minutes and send again.';
  } catch {
    // No connection: same message as a server problem
  }
  return 'It could not be sent. Please check your internet connection and send again.';
}
