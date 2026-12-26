import { useState } from 'react';
import { ArrowLeft, ArrowRight, ImagePlus, X } from 'lucide-react';
import Img from '../components/Img';
import { preparePhoto } from './upload';

const positions = [['50% 50%', 'Middle'], ['50% 0%', 'Top'], ['50% 100%', 'Bottom'], ['0% 50%', 'Left'], ['100% 50%', 'Right']];

// A box that takes photos by click or by dropping them on it
function PhotoPicker({ id, multiple = false, onPick, className, children }) {
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');

  const pick = async (list) => {
    const files = [...list].slice(0, multiple ? undefined : 1);
    if (!files.length) return;
    setBusy(true);
    setError('');
    // One after the other, so many large photos do not fill up a phone's memory
    for (const file of files) {
      try {
        onPick(await preparePhoto(file));
      } catch (problem) {
        setError(problem.message);
      }
    }
    setBusy(false);
  };

  return (
    <div>
      <label
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!busy) pick(e.dataTransfer.files); }}
        className={`relative grid cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-dashed text-center transition-colors focus-within:ring-2 focus-within:ring-leaf ${over ? 'border-leaf bg-sprout' : 'border-ink/20 bg-mist hover:border-leaf'} ${className}`}
      >
        <input
          id={id}
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={busy}
          onChange={(e) => { pick(e.target.files); e.target.value = ''; }}
          className="sr-only"
        />
        {busy ? <span className="p-4 font-semibold">Preparing photo…</span> : children}
      </label>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

function PhotoPrompt({ text }) {
  return <span className="p-4 font-semibold text-leaf"><ImagePlus size={24} className="mx-auto mb-2" />{text}</span>;
}

function ImageField({ field, id, value, onChange, focus }) {
  return (
    <>
      <PhotoPicker id={id} onPick={onChange} className={`${field.shape} w-full ${field.shape === 'aspect-[5/2]' ? '' : 'max-w-xs'} ${field.dark ? '!bg-forest' : ''}`}>
        {value ? (
          <Img src={value} alt="" sizes="600px" position={focus ?? field.position} className={`absolute inset-0 h-full w-full ${field.contain ? 'object-contain p-3' : 'object-cover'}`} />
        ) : <PhotoPrompt text="Choose a photo or drop it here" />}
      </PhotoPicker>
      {value && (
        <div className="mt-2 flex gap-5">
          <label htmlFor={id} className="link cursor-pointer text-sm">Change photo</label>
          {!field.required && <button type="button" onClick={() => onChange('')} className="link text-sm">Remove photo</button>}
        </div>
      )}
    </>
  );
}

function ImagesField({ id, value, onChange }) {
  const move = (from, to) => {
    const next = [...value];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };
  const button = 'grid h-9 w-9 place-items-center rounded-full bg-white hover:bg-sprout disabled:opacity-40';

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {value.map((src, i) => (
        <div key={src} className="relative aspect-[3/2] overflow-hidden rounded-xl bg-mist">
          <Img src={src} alt={`Photo ${i + 1}`} sizes="220px" className="h-full w-full object-cover" />
          {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-forest px-2.5 py-1 text-xs font-semibold text-white">Cover</span>}
          <button type="button" onClick={() => onChange(value.filter((item) => item !== src))} aria-label={`Remove photo ${i + 1}`} className={`absolute right-1.5 top-1.5 ${button}`}><X size={16} /></button>
          <div className="absolute bottom-1.5 right-1.5 flex gap-1.5">
            <button type="button" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move photo ${i + 1} forward`} className={button}><ArrowLeft size={16} /></button>
            <button type="button" disabled={i === value.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move photo ${i + 1} back`} className={button}><ArrowRight size={16} /></button>
          </div>
        </div>
      ))}
      {/* Several photos arrive one by one, so each is added to the newest list */}
      <PhotoPicker id={id} multiple onPick={(photo) => onChange((photos) => [...photos, photo])} className="aspect-[3/2]"><PhotoPrompt text="Add photos" /></PhotoPicker>
    </div>
  );
}

function SelectField({ field, id, value, onChange }) {
  const options = field.type === 'position' ? positions : field.options;
  const known = options.some(([option]) => option === String(value));
  return (
    <select id={id} value={value} required={field.required} onChange={(e) => onChange(e.target.value)} className="field">
      {!known && <option value={value}>{field.type === 'position' ? 'As it is now' : 'Choose'}</option>}
      {options.map(([option, label]) => <option key={option} value={option}>{label}</option>)}
    </select>
  );
}

function Field({ field, id, value, values, onChange }) {
  if (field.type === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-3 font-semibold">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-leaf" /> {field.label}
      </label>
    );
  }
  if (field.type === 'items') {
    const setItem = (i) => (name, next) => onChange((items) => items.map((item, j) => (j === i ? { ...item, [name]: apply(next, item[name]) } : item)));
    return value.map((item, i) => (
      <fieldset key={i} className="mt-8 border-t border-ink/10 pt-6 first:mt-0">
        <legend className="float-left mb-5 w-full font-display text-xl font-semibold">{field.itemLabel} {i + 1}</legend>
        <div className="clear-both"><Fields fields={field.fields} values={item} onChange={setItem(i)} prefix={`${id}-${i}-`} /></div>
      </fieldset>
    ));
  }

  const hintId = field.hint && `${id}-hint`;
  const common = { id, value, required: field.required, maxLength: field.max, 'aria-describedby': hintId, onChange: (e) => onChange(e.target.value), className: 'field' };
  return (
    <div>
      <label htmlFor={id} className="label">{field.label}</label>
      {field.type === 'image' && <ImageField field={field} id={id} value={value} onChange={onChange} focus={values.object_position} />}
      {field.type === 'images' && <ImagesField id={id} value={value} onChange={onChange} />}
      {['select', 'position'].includes(field.type) && <SelectField field={field} id={id} value={value} onChange={onChange} />}
      {field.type === 'textarea' && <textarea rows={field.rows ?? 3} {...common} className="field resize-y" />}
      {field.type === 'number' && <input type="number" min={0} step={1} {...common} maxLength={undefined} />}
      {field.type === 'url' && <input type="url" pattern="https?://.+" title="A link that starts with https://" placeholder="https://" {...common} />}
      {['email', 'tel', undefined].includes(field.type) && <input type={field.type ?? 'text'} {...common} />}
      {field.hint && <p id={hintId} className="mt-2 text-sm text-ink-soft">{field.hint}</p>}
    </div>
  );
}

const apply = (next, current) => (typeof next === 'function' ? next(current) : next);

// onChange(name, value), where value can also be a function of the current value
export default function Fields({ fields, values, onChange, prefix = 'field-' }) {
  return (
    <div className="space-y-6">
      {fields.map((field) => (
        <Field key={field.name} field={field} id={prefix + field.name} value={values[field.name]} values={values} onChange={(next) => onChange(field.name, next)} />
      ))}
    </div>
  );
}
