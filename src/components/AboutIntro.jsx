import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../lib/content';

export default function AboutIntro() {
  const { about_lead: lead, about_note: note } = useContent().pages.home;

  return (
    <section id="about" className="pb-16 pt-14 sm:pt-20">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        <p className="font-display text-3xl font-medium leading-[1.2] tracking-tight text-ink sm:text-4xl lg:col-span-8">
          {lead}
        </p>
        <div className="lg:col-span-4">
          <p className="leading-relaxed text-ink-soft">
            {note}
          </p>
          <Link to="/about" className="link mt-6">More about us <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
