import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { loadContent } from '../lib/content';
import { supabase } from '../lib/supabase';
import Img from '../components/Img';
import EditDialog from './EditDialog';
import SectionList from './SectionList';
import { sections } from './sections';

// A small photo and one line that tell what is in a section now
function describe(section, content) {
  if (section.table) {
    const rows = content[section.key];
    const first = rows[0];
    return { image: first?.image ?? first?.images?.[0], text: `${rows.length} on the website` };
  }
  if (section.settings) return { text: content.settings.phone };
  const page = content.pages[section.page];
  return { image: page.image ?? page.items?.[0].image ?? page.light, text: page.visible === false ? 'Hidden' : section.fields.some((field) => field.type === 'image' || field.type === 'items') ? 'Photos and text' : 'Text', dark: Boolean(page.light) };
}

export default function WebUpdate({ isAdmin }) {
  const { section: id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [failed, setFailed] = useState(false);
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState(null);
  const [saved, setSaved] = useState('');

  useEffect(() => {
    let current = true;
    loadContent()
      .then((next) => { if (current) { setContent(next); setFailed(false); } })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [version]);

  const allowed = sections.filter((section) => isAdmin || !section.adminOnly);
  const open = allowed.find((section) => section.id === id);

  // Fixed parts have one row that is always there
  const save = async (values) => {
    const request = editing.settings
      ? supabase.from('site_settings').update(values).eq('id', true).select('id')
      : supabase.from('page_content').update({ content: { ...content.pages[editing.page], ...values } }).eq('key', editing.page).select('key');
    const { data, error } = await request;
    if (error || !data.length) throw new Error('Could not save. Check your internet connection and try again.');
    setSaved(`${editing.title}: saved. It is on the website now.`);
    setEditing(null);
    setVersion((v) => v + 1);
  };

  if (id && !open?.table) return <Navigate to="/admin/web-update" replace />;
  if (!content) {
    return failed ? (
      <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-800">Could not load the website content. Check your internet connection and reload the page.</p>
    ) : <p className="text-ink-soft">Loading…</p>;
  }
  if (open) return <SectionList key={open.id} section={open} content={content} onContentChanged={() => setVersion((v) => v + 1)} />;

  return (
    <>
      <h1 className="text-4xl">Web Update</h1>
      <p className="mt-4 text-ink-soft">Choose the part of the website you want to change.</p>
      <p role="status" className={saved ? 'mt-6 rounded-xl bg-mist px-4 py-3' : ''}>{saved}</p>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {allowed.map((section) => {
          const { image, text, dark } = describe(section, content);
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => { setSaved(''); if (section.table) navigate(`/admin/web-update/${section.id}`); else setEditing(section); }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-mist text-left transition-colors hover:bg-sprout"
            >
              <span className={`grid aspect-[5/2] w-full place-items-center overflow-hidden ${dark || !image ? 'bg-forest' : 'bg-white'}`}>
                {image
                  ? <Img src={image} sizes="300px" className={`h-full w-full ${dark || section.id === 'partners' ? 'object-contain p-4' : section.groups || section.id === 'testimonials' ? 'object-cover object-top' : 'object-cover'}`} />
                  : <span className="font-display text-2xl font-semibold text-sprout" aria-hidden="true">{section.id === 'numbers' ? `${content.stats[0]?.value ?? ''}${content.stats[0]?.suffix ?? ''}` : 'Aa'}</span>}
              </span>
              <span className="block p-4 sm:p-5">
                <span className="block font-display text-lg font-semibold leading-snug sm:text-xl">{section.title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{text}</span>
              </span>
            </button>
          );
        })}
      </div>
      {editing && (
        <EditDialog
          section={editing}
          title={editing.title}
          row={editing.settings ? content.settings : content.pages[editing.page]}
          content={content}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
