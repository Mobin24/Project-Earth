import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    const { error: failed } = await supabase.auth.signInWithPassword({ email: data.get('email').trim(), password: data.get('password') });
    if (!failed) return; // the page switches to the panel by itself
    setBusy(false);
    if (failed.code === 'invalid_credentials') setError('That email and password do not match. Check both and try again.');
    else if (failed.status === 429) setError('Too many tries. Wait a few minutes, then try again.');
    else setError('Could not reach the server. Check your internet connection and try again.');
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-5 py-10">
      <div className="w-full max-w-md">
        <img src="/img/logo-light.webp" alt="Earth's Ants" className="h-12 w-auto" />
        <form onSubmit={handleSubmit} className="mt-8 rounded-2xl bg-white p-6 sm:p-10">
          <h1 className="text-3xl">Admin sign in</h1>
          <div className="mt-8">
            <label htmlFor="login-email" className="label">Email</label>
            <input id="login-email" name="email" type="email" autoComplete="username" required className="field" />
          </div>
          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <label htmlFor="login-password" className="label">Password</label>
              <button type="button" onClick={() => setShow(!show)} className="link text-sm">{show ? 'Hide' : 'Show'} password</button>
            </div>
            <input id="login-password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required className="field" />
          </div>
          {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          <button type="submit" disabled={busy} className="btn btn-primary mt-8 w-full !py-3.5 disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <Link to="/" className="on-dark mt-6 inline-flex items-center gap-2 font-medium text-sage hover:text-white"><ArrowLeft size={18} /> Back to the website</Link>
      </div>
    </main>
  );
}
