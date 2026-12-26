import { useState } from 'react';
import { supabase } from '../lib/supabase';

const MIN_LENGTH = 12;

export default function Account({ email }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { current, password, repeat } = Object.fromEntries(new FormData(form));
    if (password !== repeat) return setMessage({ error: true, text: 'The two new passwords are not the same.' });
    if (password === current) return setMessage({ error: true, text: 'The new password must be different from the current one.' });

    setBusy(true);
    setMessage(null);
    // Signing in again proves that the person at the screen knows the current password
    const check = await supabase.auth.signInWithPassword({ email, password: current });
    const { error } = check.error ? check : await supabase.auth.updateUser({ password });
    if (!error) await supabase.auth.signOut({ scope: 'others' });
    setBusy(false);
    if (check.error?.code === 'invalid_credentials') return setMessage({ error: true, text: 'The current password is wrong.' });
    if (error?.code === 'weak_password') return setMessage({ error: true, text: 'That password is too easy to guess. Try a longer one.' });
    if (error) return setMessage({ error: true, text: 'Could not change the password. Check your internet connection and try again.' });
    form.reset();
    return setMessage({ text: 'Password changed. Other devices have been signed out.' });
  };

  return (
    <>
      <h1 className="text-4xl">Change password</h1>
      <form onSubmit={handleSubmit} className="mt-8 max-w-md space-y-5">
        <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />
        <div>
          <label htmlFor="account-current" className="label">Current password</label>
          <input id="account-current" name="current" type="password" autoComplete="current-password" required className="field" />
        </div>
        <div>
          <label htmlFor="account-password" className="label">New password</label>
          <input id="account-password" name="password" type="password" autoComplete="new-password" minLength={MIN_LENGTH} maxLength={72} required aria-describedby="account-hint" className="field" />
          <p id="account-hint" className="mt-2 text-sm text-ink-soft">At least {MIN_LENGTH} characters.</p>
        </div>
        <div>
          <label htmlFor="account-repeat" className="label">New password again</label>
          <input id="account-repeat" name="repeat" type="password" autoComplete="new-password" required className="field" />
        </div>
        {message && <p role={message.error ? 'alert' : 'status'} className={`rounded-xl px-4 py-3 ${message.error ? 'bg-red-50 text-red-800' : 'bg-mist'}`}>{message.text}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary !py-3.5 disabled:opacity-60">{busy ? 'Saving…' : 'Change password'}</button>
      </form>
    </>
  );
}
