import { useState } from 'react';
import { eventYears, useContent } from '../lib/content';
import PageHeader from '../components/PageHeader';
import EventCard from '../components/EventCard';
import DetailModal from '../components/DetailModal';

export default function Events() {
  const all = useContent().events;
  const years = [...new Set(all.flatMap(eventYears))].sort().reverse();
  const [year, setYear] = useState('All');
  const [active, setActive] = useState(null);
  const events = year === 'All' ? all : all.filter((event) => eventYears(event).includes(year));

  return (
    <>
      <PageHeader title="Events and impact" text="Community engagements, academic climate partnerships, youth assemblies and national sustainability summits." />
      <section className="py-12 sm:py-16">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {['All', ...years].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setYear(option)}
                aria-pressed={year === option}
                className={`rounded-full px-5 py-2.5 font-semibold transition-colors ${year === option ? 'bg-forest text-white' : 'bg-mist text-ink hover:text-leaf'}`}
              >
                {option}
              </button>
            ))}
            <p className="ml-2 text-ink-soft" role="status">{events.length} {events.length === 1 ? 'event' : 'events'}</p>
          </div>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => <EventCard key={event.id} event={event} onOpen={setActive} />)}
          </div>
        </div>
      </section>
      {active && <DetailModal item={active} onClose={() => setActive(null)} />}
    </>
  );
}
