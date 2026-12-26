import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import StatusBadge from './StatusBadge';
import { entryTypes, formatDate } from './entryTypes';

const count = (table) => supabase.from(table).select('id', { count: 'exact', head: true });
const latest = (table, columns) => supabase.from(table).select(columns).order('created_at', { ascending: false }).limit(5);

async function load() {
  const results = await Promise.all([
    count('applications').eq('status', 'new'),
    count('contact_messages').eq('status', 'new'),
    count('subscribers'),
    latest('applications', 'id, name, kind, interest, affiliation, status, created_at'),
    latest('contact_messages', 'id, name, topic, message, status, created_at'),
  ]);
  if (results.some((result) => result.error)) return { failed: true };
  const [newApplications, newMessages, subscribers, applications, messages] = results;
  return {
    totals: [
      { label: 'New applications', value: newApplications.count, to: '/admin/applications' },
      { label: 'New messages', value: newMessages.count, to: '/admin/messages' },
      { label: 'Subscribers', value: subscribers.count, to: '/admin/subscribers' },
    ],
    lists: [
      { table: 'applications', title: 'Latest applications', to: '/admin/applications', rows: applications.data },
      { table: 'contact_messages', title: 'Latest messages', to: '/admin/messages', rows: messages.data },
    ],
  };
}

export default function Overview() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let current = true;
    load().then((result) => { if (current) setData(result); });
    return () => { current = false; };
  }, []);

  return (
    <>
      <h1 className="text-4xl">Overview</h1>
      {!data && <p className="mt-8 text-ink-soft">Loading…</p>}
      {data?.failed && <p role="alert" className="mt-8 rounded-xl bg-red-50 px-4 py-3 text-red-800">Could not load the numbers. Check your internet connection and reload the page.</p>}
      {data?.totals && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {data.totals.map(({ label, value, to }) => (
              <Link key={label} to={to} className="rounded-2xl bg-mist p-6 transition-colors hover:bg-sprout">
                <span className="block font-display text-5xl font-semibold">{value}</span>
                <span className="mt-2 block font-medium">{label}</span>
              </Link>
            ))}
          </div>
          <div className="mt-12 grid gap-10 xl:grid-cols-2">
            {data.lists.map(({ table, title, to, rows }) => (
              <section key={table} className="min-w-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl">{title}</h2>
                  <Link to={to} className="link">See all <ArrowRight size={16} /></Link>
                </div>
                {rows.length === 0 && <p className="mt-4 text-ink-soft">{entryTypes[table].empty}</p>}
                <ul className="mt-4 divide-y divide-ink/10">
                  {rows.map((row) => (
                    <li key={row.id} className="flex items-center justify-between gap-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{row.name}</p>
                        <p className="truncate text-sm text-ink-soft first-letter:uppercase">{entryTypes[table].summary(row)}</p>
                        <p className="text-sm text-ink-soft">{formatDate(row.created_at)}</p>
                      </div>
                      <StatusBadge status={row.status} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
    </>
  );
}
