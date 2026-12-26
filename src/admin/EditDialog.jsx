import { useState } from 'react';
import { Eye } from 'lucide-react';
import { ContentContext } from '../lib/content';
import Dialog from './Dialog';
import Fields from './fields';
import { withDraft } from './sections';
import { uploadPhotos } from './upload';
import { fromForm, missingPhoto, toForm } from './values';

function Preview({ section, content, onClose }) {
  return (
    <Dialog label="Preview" size="full" onClose={onClose}>
      <p className="sticky top-0 z-10 bg-sprout px-5 py-4 pr-16 font-semibold text-forest">Preview. This is not on the website yet.</p>
      <ContentContext value={content}>
        {/* Links are switched off here, so a click cannot lose the changes */}
        <div inert className="bg-paper">{section.preview.map((Part, i) => <Part key={i} />)}</div>
      </ContentContext>
    </Dialog>
  );
}

// onSave gets the finished values and throws an Error with a readable message when it fails
export default function EditDialog({ section, title, row, content, onSave, onClose }) {
  const fields = section.table
    ? [...section.fields, { name: 'published', type: 'checkbox', label: 'Show on the website', initial: true }]
    : section.fields;
  const [initial] = useState(() => toForm(fields, row));
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false);
  const changed = JSON.stringify(values) !== JSON.stringify(initial);

  const change = (name, next) => {
    setError('');
    setValues((current) => ({ ...current, [name]: typeof next === 'function' ? next(current[name]) : next }));
  };
  const close = () => {
    if (!busy && (!changed || window.confirm('Close without saving your changes?'))) onClose();
  };

  const checkPhotos = () => {
    const missing = missingPhoto(fields, values);
    setError(missing ? `Add a photo first. (${missing})` : '');
    return !missing;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!checkPhotos()) return;
    setBusy(true);
    try {
      await onSave(await uploadPhotos(fromForm(fields, values), section.id));
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  };

  return (
    <Dialog label={title} onClose={close}>
      <form onSubmit={handleSubmit}>
        <div className="p-6 pb-8 sm:p-10 sm:pb-8">
          <h2 className="pr-10 text-2xl sm:text-3xl">{title}</h2>
          <div className="mt-8"><Fields fields={fields} values={values} onChange={change} /></div>
        </div>
        <div className="sticky bottom-0 z-10 border-t border-ink/10 bg-white px-6 py-4 sm:px-10">
          {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={busy || !changed} className="btn btn-primary disabled:opacity-50">{busy ? 'Saving…' : 'Save'}</button>
            <button type="button" disabled={busy} onClick={() => { if (checkPhotos()) setPreview(true); }} className="btn ring-1 ring-inset ring-ink/20 hover:bg-mist"><Eye size={17} /> Preview</button>
          </div>
        </div>
      </form>
      {preview && (
        <Preview
          section={section}
          content={withDraft(section, content, row, { ...fromForm(fields, values), ...section.previewWith })}
          onClose={() => setPreview(false)}
        />
      )}
    </Dialog>
  );
}
