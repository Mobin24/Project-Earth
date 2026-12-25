import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { eventsData, featuredEvents } from '../data/eventsData';
import SectionHeading from './SectionHeading';
import EventCard from './EventCard';
import DetailModal from './DetailModal';

export default function EventsSection() {
  const [active, setActive] = useState(null);
  const [lead, ...rest] = featuredEvents;

  return (
    <section id="events" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading
          title="Events and impact"
          text="Campus programs, policy roundtables, study circles and national campaigns."
          action={<Link to="/events" className="btn btn-primary">All {eventsData.length} events <ArrowRight size={17} /></Link>}
        />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:row-span-2">
            <EventCard event={lead} onOpen={setActive} large />
          </div>
          {rest.map((event) => <EventCard key={event.id} event={event} onOpen={setActive} />)}
        </div>
      </div>
      {active && <DetailModal item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
