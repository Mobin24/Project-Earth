import { Images } from 'lucide-react';
import Img from './Img';

export default function EventCard({ event, onOpen, large = false }) {
  return (
    <button type="button" onClick={() => onOpen(event)} className="group block w-full self-start rounded-2xl text-left">
      <span className="relative block overflow-hidden rounded-2xl bg-mist">
        <Img
          src={event.images[0]}
          sizes={large ? '(min-width: 1024px) 800px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'}
          className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${large ? 'aspect-[16/10]' : 'aspect-[3/2]'}`}
        />
        {event.images.length > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-sm font-medium text-white">
            <Images size={14} /> {event.images.length} photos
          </span>
        )}
      </span>
      <span className="mt-4 block text-sm font-semibold text-leaf">{event.date_label}</span>
      <span className={`mt-1 block font-display font-semibold tracking-tight text-ink decoration-leaf/50 decoration-2 underline-offset-4 group-hover:underline ${large ? 'text-2xl leading-tight sm:text-3xl' : 'text-xl leading-snug'}`}>
        {event.title}
      </span>
      {large && <span className="mt-3 line-clamp-3 block max-w-2xl leading-relaxed text-ink-soft">{event.description}</span>}
    </button>
  );
}
