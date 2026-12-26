import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2, Undo2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Img from '../components/Img';
import EditDialog from './EditDialog';
import { removePhotos } from './upload';

const PROBLEM = 'That did not work. Check your internet connection and try again.';
const iconButton = 'grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-mist hover:text-ink disabled:opacity-30';

// Sorts the group anew with two rows swapped. Returns only the rows whose place changes.
function swapped(group, from, to) {
  const next = [...group];
  [next[from], next[to]] = [next[to], next[from]];
  const places = group.map((row) => row.sort_order);
  const usable = new Set(places).size === places.length;
  return next
    .map((row, i) => ({ ...row, sort_order: usable ? places[i] : i + 1 }))
    .filter((row) => group.find((old) => old.id === row.id).sort_order !== row.sort_order);
}

export default function SectionList({ section, content, onContentChanged }) {
  const { table, item, groups } = section;
  const [rows, setRows] = useState(null);
  const [version, setVersion] = useState(0);
  const [trash, setTrash] = useState(false);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // a row, or {} for a new one
  const [message, setMessage] = useState(null); // { text, error, undo }
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let current = true;
    supabase.from(table).select('*').order('sort_order').order('id').then(({ data, error }) => {
      if (!current) return;
      if (error) setMessage({ error: true, text: 'Could not load the list. Check your internet connection and reload the page.' });
      else setRows(data);
    });
    return () => { current = false; };
  }, [table, version]);

  const nameOf = (row) => row[section.name] || `Untitled ${item}`;
  const reload = () => { setVersion((v) => v + 1); onContentChanged(); };

  // Runs a change, then loads the list again so it always shows what is really saved
  const run = async (requests, done) => {
    setBusy(true);
    setMessage(null);
    const results = await Promise.all(requests);
    const failed = results.some(({ data, error }) => error || !data.length);
    setMessage(failed ? { error: true, text: PROBLEM } : done ?? null);
    setBusy(false);
    reload();
    return !failed;
  };
  const update = (row, values) => supabase.from(table).update(values).eq('id', row.id).select('id');

  const save = async (values) => {
    const isNew = !editing.id;
    const orders = rows.map((row) => row.sort_order);
    const place = section.addToTop ? Math.min(1, ...orders) - 1 : Math.max(0, ...orders) + 1;
    const { data, error } = await (isNew ? supabase.from(table).insert({ ...values, sort_order: place }).select('id') : update(editing, values));
    if (error || !data.length) throw new Error('Could not save. Check your internet connection and try again.');
    setEditing(null);
    setMessage({ text: values.published ? 'Saved. It is on the website now.' : 'Saved. It is hidden on the website.' });
    reload();
  };

  const toTrash = (row) => run([update(row, { deleted_at: new Date().toISOString() })], { text: `“${nameOf(row)}” is in the trash.`, undo: () => restore(row) });
  const restore = (row) => run([update(row, { deleted_at: null })], { text: `“${nameOf(row)}” is back.` });
  const remove = async (row) => {
    if (!window.confirm(`Delete “${nameOf(row)}” for good? It cannot be brought back.`)) return;
    if (await run([supabase.from(table).delete().eq('id', row.id).select('id')], { text: 'Deleted.' })) removePhotos(row);
  };
  const move = (group, from, to) => {
    const changes = swapped(group, from, to);
    setRows(rows.map((row) => changes.find((change) => change.id === row.id) ?? row).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id));
    run(changes.map((row) => update(row, { sort_order: row.sort_order })));
  };

  const inTrash = rows?.filter((row) => row.deleted_at) ?? [];
  const shown = trash ? inTrash : rows?.filter((row) => !row.deleted_at) ?? [];
  const words = search.trim().toLowerCase();
  const found = words ? shown.filter((row) => `${row[section.name]} ${row[section.detail] ?? ''}`.toLowerCase().includes(words)) : shown;
  const lists = groups
    ? Object.entries(groups.names).map(([id, title]) => ({ title, rows: found.filter((row) => row[groups.field] === id) })).filter((list) => list.rows.length)
    : [{ rows: found }];

  return (
    <>
      <Link to="/admin/web-update" className="link"><ArrowLeft size={17} /> Web Update</Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl">{trash ? `${section.title}: trash` : section.title}</h1>
        <div className="flex gap-2">
          {(trash || inTrash.length > 0) && (
            <button type="button" onClick={() => { setTrash(!trash); setMessage(null); }} className="btn !px-4 !py-2.5 ring-1 ring-inset ring-ink/20 hover:bg-mist">
              {trash ? 'Back to the list' : <><Trash2 size={17} /> Trash ({inTrash.length})</>}
            </button>
          )}
          {!trash && <button type="button" disabled={!rows} onClick={() => setEditing({})} className="btn btn-primary !px-4 !py-2.5 disabled:opacity-50"><Plus size={18} /> Add {item}</button>}
        </div>
      </div>
      {section.note && !trash && <p className="mt-4 max-w-2xl text-ink-soft">{section.note}</p>}

      <div role="status">
        {message && !message.error && (
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl bg-mist px-4 py-3">
            {message.text}
            {message.undo && <button type="button" onClick={message.undo} className="link"><Undo2 size={16} /> Undo</button>}
          </p>
        )}
      </div>
      {message?.error && <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-red-800">{message.text}</p>}

      {shown.length > 10 && <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search" placeholder="Search" className="field mt-6 max-w-md !py-2.5" />}
      {!rows && !message && <p className="mt-8 text-ink-soft">Loading…</p>}
      {rows && found.length === 0 && <p className="mt-8 text-lg text-ink-soft">{words ? 'Nothing matches your search.' : trash ? 'The trash is empty.' : `Nothing here yet. Press “Add ${item}” to start.`}</p>}

      {lists.map((list) => (
        <section key={list.title ?? 'all'} className="mt-8">
          {list.title && <h2 className="mb-3 text-2xl">{list.title}</h2>}
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {list.rows.map((row, i) => (
              <li key={row.id} className="flex flex-wrap items-center gap-x-2 py-3 sm:flex-nowrap">
                <button type="button" disabled={trash} onClick={() => setEditing(row)} className="flex min-w-0 flex-1 basis-full items-center gap-4 rounded-xl p-1 text-left enabled:hover:bg-mist sm:basis-auto">
                  {(row.image || row.images?.[0]) && <Img src={row.image || row.images[0]} sizes="96px" className={`h-14 w-20 shrink-0 rounded-lg bg-mist ${section.id === 'partners' ? 'object-contain p-1' : section.groups ? 'object-cover object-top' : 'object-cover'} ${row.published ? '' : 'opacity-50'}`} />}
                  <span className="min-w-0">
                    <span className="line-clamp-2 font-semibold leading-snug">{section.id === 'numbers' && `${row.value.toLocaleString('en-US')}${row.suffix} `}{nameOf(row)}</span>
                    {row[section.detail] && <span className="block truncate text-sm text-ink-soft">{row[section.detail]}</span>}
                    {!row.published && <span className="mt-1 inline-block rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold">Hidden</span>}
                    {row.featured_order && <span className="mt-1 inline-block rounded-full bg-sprout px-2.5 py-0.5 text-xs font-semibold text-forest">Home page, place {row.featured_order}</span>}
                    {row.is_lead && <span className="mt-1 inline-block rounded-full bg-sprout px-2.5 py-0.5 text-xs font-semibold text-forest">Shown large</span>}
                  </span>
                </button>
                <div className="ml-auto flex shrink-0">
                  {trash ? (
                    <>
                      <button type="button" disabled={busy} onClick={() => restore(row)} className="btn !px-4 !py-2 hover:bg-mist"><Undo2 size={16} /> Put back</button>
                      <button type="button" disabled={busy} onClick={() => remove(row)} className="btn !px-4 !py-2 text-red-700 hover:bg-red-50">Delete for good</button>
                    </>
                  ) : (
                    <>
                      <button type="button" disabled={busy || i === 0 || Boolean(words)} onClick={() => move(list.rows, i, i - 1)} aria-label={`Move ${nameOf(row)} up`} title="Move up" className={iconButton}><ArrowUp size={18} /></button>
                      <button type="button" disabled={busy || i === list.rows.length - 1 || Boolean(words)} onClick={() => move(list.rows, i, i + 1)} aria-label={`Move ${nameOf(row)} down`} title="Move down" className={iconButton}><ArrowDown size={18} /></button>
                      <button type="button" disabled={busy} onClick={() => run([update(row, { published: !row.published })])} aria-label={`${row.published ? 'Hide' : 'Show'} ${nameOf(row)}`} title={row.published ? 'Hide on the website' : 'Show on the website'} className={iconButton}>{row.published ? <Eye size={18} /> : <EyeOff size={18} />}</button>
                      <button type="button" disabled={busy} onClick={() => setEditing(row)} aria-label={`Edit ${nameOf(row)}`} title="Edit" className={iconButton}><Pencil size={17} /></button>
                      <button type="button" disabled={busy} onClick={() => toTrash(row)} aria-label={`Delete ${nameOf(row)}`} title="Delete" className={iconButton}><Trash2 size={18} /></button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {editing && (
        <EditDialog
          key={editing.id ?? 'new'}
          section={section}
          title={editing.id ? `Edit ${item}` : `Add ${item}`}
          row={editing.id ? editing : null}
          content={content}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
