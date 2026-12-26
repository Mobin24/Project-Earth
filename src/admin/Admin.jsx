import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import { ExternalLink, Globe, Inbox, KeyRound, LayoutDashboard, LogOut, Mail, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Login from './Login';
import Overview from './Overview';
import Entries from './Entries';
import Account from './Account';
import WebUpdate from './WebUpdate';

const formPages = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/applications', label: 'Applications', icon: Users },
  { to: '/admin/messages', label: 'Messages', icon: Inbox },
  { to: '/admin/subscribers', label: 'Subscribers', icon: Mail },
];
const webUpdatePage = { to: '/admin/web-update', label: 'Web Update', icon: Globe };
const accountPage = { to: '/admin/account', label: 'Password', icon: KeyRound };

const signOut = () => supabase.auth.signOut({ scope: 'local' });

function Notice({ text, onRetry }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-5 text-center">
      <div>
        <p className="text-lg text-ink-soft">{text}</p>
        {onRetry && (
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={onRetry} className="btn btn-primary">Try again</button>
            <button type="button" onClick={signOut} className="btn">Sign out</button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Admin() {
  const [session, setSession] = useState(); // undefined until the saved login has been read
  const [account, setAccount] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const userId = session?.user.id;

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return undefined;
    let current = true;
    supabase.from('profiles').select('email, role').eq('id', userId).maybeSingle().then(({ data, error }) => {
      if (current) setAccount({ userId, attempt, profile: data, error });
    });
    return () => { current = false; };
  }, [userId, attempt]);

  if (session === undefined) return <Notice text="Loading…" />;
  if (!session) return <Login />;
  if (account?.userId !== userId || account.attempt !== attempt) return <Notice text="Loading…" />;
  if (!account.profile) {
    return (
      <Notice
        text={account.error ? 'Could not load your account. Check your internet connection.' : 'This account has no access to the admin panel.'}
        onRetry={() => setAttempt(attempt + 1)}
      />
    );
  }

  const isAdmin = account.profile.role === 'admin'; // the database enforces this too
  const pages = [...(isAdmin ? formPages : []), webUpdatePage, accountPage];

  return (
    <div className="min-h-dvh bg-paper lg:pl-64">
      <header className="on-dark bg-forest text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex items-center justify-between px-5 pt-4 lg:px-6 lg:pt-7">
          <img src="/img/logo-light.webp" alt="Earth's Ants" className="h-10 w-auto" />
          <button type="button" onClick={signOut} className="flex items-center gap-2 py-2 font-medium text-sage hover:text-white lg:hidden"><LogOut size={18} /> Sign out</button>
        </div>
        <nav aria-label="Admin" className="flex flex-wrap gap-1 px-3 py-3 lg:mt-6 lg:flex-col lg:px-4">
          {pages.map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 font-medium lg:px-4 lg:py-2.5 transition-colors ${isActive ? 'bg-sprout text-forest' : 'text-white hover:bg-white/10'}`}
            >
              <Icon size={18} className="hidden sm:block" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto hidden space-y-3 px-8 pb-8 lg:block">
          <Link to="/" className="flex items-center gap-3 font-medium text-sage hover:text-white"><ExternalLink size={18} /> View website</Link>
          <button type="button" onClick={signOut} className="flex items-center gap-3 font-medium text-sage hover:text-white"><LogOut size={18} /> Sign out</button>
          <p className="truncate pt-3 text-sm text-sage" title={account.profile.email}>{account.profile.email}</p>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
        <Routes>
          {isAdmin && (
            <>
              <Route index element={<Overview />} />
              <Route path="applications" element={<Entries key="applications" table="applications" />} />
              <Route path="messages" element={<Entries key="contact_messages" table="contact_messages" />} />
              <Route path="subscribers" element={<Entries key="subscribers" table="subscribers" />} />
            </>
          )}
          <Route path="web-update/:section?" element={<WebUpdate isAdmin={isAdmin} />} />
          <Route path="account" element={<Account email={account.profile.email} />} />
          <Route path="*" element={<Navigate to={isAdmin ? '/admin' : '/admin/web-update'} replace />} />
        </Routes>
      </main>
    </div>
  );
}
