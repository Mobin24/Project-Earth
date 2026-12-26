import { useEffect, useState } from 'react';
import { Download, RefreshCw, Search } from 'lucide-react';
import { supabase } from '../lib/supabase';
import EntryDialog from './EntryDialog';
import StatusBadge from './StatusBadge';
import { downloadCsv, toCsv } from './csv';
import { capitalize, entryTypes, formatDate } from './entryTypes';

const PAGE = 50;
const EXPORT_PAGE = 1000;

function query(table, { text, status, kind }, options) {
  let request = supabase.from(table).select('*', options);
  if (status) request = request.eq('status', status);
  if (kind) request = request.eq('kind', kind);
  if (text) {
    // Take typed characters literally instead of as search symbols
    const pattern = `%${text.replace(/[\\%_]/g, '\\$&')}%`.replace(/[\\"]/g, '\\$&');
    request = request.or(entryTypes[table].search.map((column) => `${column}.ilike."${pattern}"`).join(','));
  }
  return request.order('created_at', { ascending: false }).order('id', { ascending: false });
}

function Filter({ label, value, options, onChange }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="field !w-auto !py-2.5">
      <option value="">{label}</option>
      {options.map((option) => <option key={option} value={option}>{capitalize(option)}</option>)}
    </select>
  );
}

export default function Entries({ table }) {
  const type = entryTypes[table];
  const [typed, setTyped] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const [kind, setKind] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({ rows: [], count: 0 });
  const [openRow, setOpenRow] = useState(null);
  const [problem, setProblem] = useState('');

  const request = JSON.stringify([text, status, kind, limit, version]);
  const loading = result.request !== request;
  const filtered = Boolean(text || status || kind);

  // Search a moment after typing stops
  useEffect(() => {
    const timer = setTimeout(() => { setText(typed.trim()); setLimit(PAGE); }, 300);
    return () => clearTimeout(timer);
  }, [typed]);

  useEffect(() => {
    let current = true;
    query(table, { text, status, kind }, { count: 'exact' }).range(0, limit - 1).then(({ data, count, error }) => {
      if (current) setResult((previous) => ({ request, rows: data ?? previous.rows, count: count ?? previous.count, failed: Boolean(error) }));
    });
    return () => { current = false; };
  }, [table, text, status, kind, limit, request]);

  const filterBy = (set) => (value) => { set(value); setLimit(PAGE); };
  const refresh = () => setVersion((v) => v + 1);

  const exportAll = async () => {
    setProblem('');
    const rows = [];
    for (let from = 0; ; from += EXPORT_PAGE) {
      const { data, error } = await query(table, { text, status, kind }).range(from, from + EXPORT_PAGE - 1);
      if (error) return setProblem('Could not make the file. Check your internet connection and try again.');
      rows.push(...data);
      if (data.length < EXPORT_PAGE) break;
    }
    const day = new Date().toLocaleDateString('en-CA');
    return downloadCsv(`${type.title.toLowerCase()}-${day}.csv`, toCsv(type.columns, rows));
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl">{type.title}</h1>
        <div className="flex gap-2">
          <button type="button" onClick={refresh} className="btn !px-4 !py-2.5 ring-1 ring-inset ring-ink/20 hover:bg-mist"><RefreshCw size={17} /> Refresh</button>
          <button type="button" onClick={exportAll} disabled={result.count === 0} className="btn btn-primary !px-4 !py-2.5 disabled:opacity-50"><Download size={17} /> Download CSV</button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <label className="relative min-w-[14rem] flex-1">
          <span className="sr-only">Search</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={type.fields ? 'Search name, email or text' : 'Search email'} className="field !py-2.5 !pl-11" />
        </label>
        {type.kinds && <Filter label="All types" value={kind} options={type.kinds} onChange={filterBy(setKind)} />}
        {type.statuses && <Filter label="All statuses" value={status} options={type.statuses} onChange={filterBy(setStatus)} />}
      </div>

      {(problem || result.failed) && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-red-800">{problem || 'Could not load the list. Check your internet connection, then press Refresh.'}</p>
      )}

      <p role="status" className="mt-6 text-sm text-ink-soft">
        {loading ? 'Loading…' : !result.failed && result.count > 0 && `Showing ${result.rows.length} of ${result.count}`}
      </p>
      {!loading && !result.failed && result.count === 0 && (
        <p className="mt-6 max-w-lg text-lg text-ink-soft">{filtered ? 'Nothing matches your search.' : type.empty}</p>
      )}

      <ul className={`mt-2 divide-y divide-ink/10 border-ink/10 ${result.rows.length ? 'border-y' : ''}`}>
        {result.rows.map((row) => (
          <li key={row.id}>
            <button type="button" onClick={() => setOpenRow(row)} className="flex w-full items-center gap-4 px-2 py-4 text-left transition-colors hover:bg-mist sm:px-4">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{row.name ?? row.email}</span>
                {type.summary && <span className="mt-0.5 block truncate text-ink-soft first-letter:uppercase">{type.summary(row)}</span>}
                <span className="mt-0.5 block text-sm text-ink-soft sm:hidden">{formatDate(row.created_at)}</span>
              </span>
              <span className="hidden shrink-0 text-sm text-ink-soft sm:block">{formatDate(row.created_at)}</span>
              {row.status && <span className="shrink-0 text-right sm:w-28"><StatusBadge status={row.status} /></span>}
            </button>
          </li>
        ))}
      </ul>

      {result.rows.length < result.count && (
        <button type="button" disabled={loading} onClick={() => setLimit(limit + PAGE)} className="btn mt-6 ring-1 ring-inset ring-ink/20 hover:bg-mist disabled:opacity-50">Show more</button>
      )}

      {openRow && (
        <EntryDialog
          key={openRow.id}
          table={table}
          row={openRow}
          onClose={() => setOpenRow(null)}
          onChanged={() => { setOpenRow(null); refresh(); }}
        />
      )}
    </>
  );
}
