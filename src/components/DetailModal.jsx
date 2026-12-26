import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import Img from './Img';

function Gallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const many = images.length > 1;
  const step = (by) => setIndex((i) => (i + by + images.length) % images.length);

  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (many && Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
  };

  return (
    <div className="on-dark bg-forest">
      <div
        className="relative h-[42vh] sm:h-[52vh]"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={onTouchEnd}
        onKeyDown={(e) => {
          if (many && e.key === 'ArrowRight') step(1);
          if (many && e.key === 'ArrowLeft') step(-1);
        }}
      >
        <Img src={images[index]} alt={many ? `${title}, photo ${index + 1} of ${images.length}` : title} eager className="h-full w-full object-contain" />
        {many && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink hover:bg-sprout">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink hover:bg-sprout">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      {many && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto p-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity ${i === index ? 'border-sprout' : 'border-transparent opacity-50 hover:opacity-100'}`}
            >
              <Img src={src} sizes="80px" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// item: { title, date_label, description, images, external_url }
export default function DetailModal({ item, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      el.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}
      aria-label={item.title}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-2xl bg-white p-0 text-ink"
    >
      <div>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-ink hover:bg-sprout">
          <X size={20} />
        </button>
        {item.images.length > 0 && <Gallery images={item.images} title={item.title} />}
        <div className="p-6 sm:p-10">
          {item.date_label && <p className="text-sm font-semibold text-leaf">{item.date_label}</p>}
          <h2 className="mt-2 text-2xl leading-tight sm:text-3xl">{item.title}</h2>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-soft sm:text-lg">{item.description}</p>
          {item.external_url && (
            <a href={item.external_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
              Visit website <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
