import { useState } from 'react';
import { Mail, Phone, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Dialog from './Dialog';
import { capitalize, entryTypes, formatDate } from './entryTypes';

export default function EntryDialog({ table, row, onClose, onChanged }) {
  const type = entryTypes[table];
  const [status, setStatus] = useState(row.status);
  const [note, setNote] = useState(row.staff_note ?? '');
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const changed = Boolean(type.statuses) && (status !== row.status || note !== row.staff_note);

  const close = () => {
    if (!changed || window.confirm('Close without saving your changes?')) onClose();
  };

  // The database answers with the changed rows. None means it was not allowed or the entry is gone.
  const run = async (action, message) => {
    setBusy(true);
    setError('');
    const { data, error: failed } = await action.eq('id', row.id).select('id');
    if (!failed && data.length) return onChanged();
    setBusy(false);
    return setError(message);
  };

  const save = () => run(supabase.from(table).update({ status, staff_note: note }), 'Could not save. Check your internet connection and try again.');
  const remove = () => run(supabase.from(table).delete(), 'Could not delete. Check your internet connection and try again.');

  return (
    <Dialog label={row.name ?? row.email} onClose={close}>
      <div className="p-6 sm:p-10">
        <p className="pr-10 text-sm font-semibold text-leaf">{formatDate(row.created_at)}</p>
        <h2 className="mt-1 break-words pr-10 text-2xl sm:text-3xl">{row.name ?? row.email}</h2>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${encodeURIComponent(row.email)}`} className="link break-all"><Mail size={17} className="shrink-0" /> {row.email}</a>
          {row.phone && <a href={`tel:${row.phone.replace(/[^\d+]/g, '')}`} className="link"><Phone size={17} /> {row.phone}</a>}
        </div>

        {type.fields && (
          <dl className="mt-8 space-y-5">
            {type.fields.filter(([name]) => row[name] && name !== 'phone').map(([name, label]) => (
              <div key={name}>
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-1 whitespace-pre-line break-words leading-relaxed text-ink-soft first-letter:uppercase">{row[name]}</dd>
              </div>
            ))}
          </dl>
        )}

        {type.statuses && (
          <div className="mt-8 border-t border-ink/10 pt-8">
            <fieldset>
              <legend className="label">Status</legend>
              <div className="flex flex-wrap gap-2">
                {type.statuses.map((option) => (
                  <label key={option} className={`cursor-pointer rounded-full px-4 py-2 font-semibold transition-colors focus-within:ring-2 focus-within:ring-leaf focus-within:ring-offset-2 ${option === status ? 'bg-forest text-white' : 'bg-mist hover:bg-sprout'}`}>
                    <input type="radio" name="status" value={option} checked={option === status} onChange={() => setStatus(option)} className="sr-only" />
                    {capitalize(option)}
                  </label>
                ))}
              </div>
            </fieldset>
            <label htmlFor="entry-note" className="label mt-6">Private note</label>
            <textarea id="entry-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Only admins can see this" className="field" />
          </div>
        )}

        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-red-800">{error}</p>}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {confirming ? (
            <>
              <p className="w-full">Delete this for good? It cannot be brought back.</p>
              <button type="button" disabled={busy} onClick={remove} className="btn bg-red-700 text-white hover:bg-red-800 disabled:opacity-60">Yes, delete</button>
              <button type="button" disabled={busy} onClick={() => setConfirming(false)} className="btn ring-1 ring-inset ring-ink/20 hover:bg-mist">Keep it</button>
            </>
          ) : (
            <>
              {type.statuses && <button type="button" disabled={!changed || busy} onClick={save} className="btn btn-primary disabled:opacity-50">{busy ? 'Saving…' : 'Save changes'}</button>}
              <button type="button" disabled={busy} onClick={() => setConfirming(true)} className="btn text-red-700 hover:bg-red-50"><Trash2 size={17} /> Delete</button>
            </>
          )}
        </div>
      </div>
    </Dialog>
  );
}
