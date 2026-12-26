import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const sizes = {
  normal: 'm-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl',
  full: 'h-dvh max-h-none w-screen max-w-none',
};

// onClose runs for the close button, the Esc key and a click outside
export default function Dialog({ label, size = 'normal', onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    const el = dialog.current;
    const before = document.documentElement.style.overflow;
    el.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = before;
      el.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      onCancel={(e) => { if (e.target === dialog.current) { e.preventDefault(); onClose(); } }}
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}
      className={`overflow-y-auto bg-white p-0 text-ink ${sizes[size]}`}
    >
      {/* Stays in view while a long form scrolls */}
      <div className="sticky top-0 z-20 flex h-0 justify-end">
        <button type="button" onClick={onClose} aria-label="Close" className="mr-3 mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white hover:bg-mist"><X size={20} /></button>
      </div>
      {children}
    </dialog>
  );
}
