import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Trophy } from 'lucide-react';
import Ant from './Ant';
import HeroSlider from './HeroSlider';
import { organization } from '../data/organization';
import { scrollToId } from '../lib/scroll';

export default function Hero() {
  const goTo = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    // The dark colour stops short of the bottom so the slider hangs into the next section
    <section id="hero" className="bg-[linear-gradient(to_bottom,#0D2214_calc(100%-9rem),#FBFCFA_calc(100%-9rem))] pt-[4.5rem]">
      <div className="wrap on-dark">
        <div className="grid gap-x-12 gap-y-8 pb-12 pt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <a href="#recognition" onClick={goTo('recognition')} className="inline-flex items-start gap-2.5 text-[0.9375rem] font-medium leading-snug text-sprout hover:text-white">
              <Trophy size={18} className="mt-0.5 shrink-0" />
              Winner, Green Apple Environment Award 2025, London
            </a>
            <h1 className="mt-5 text-[2.75rem] leading-[0.98] text-white sm:text-7xl xl:text-[5.5rem]">
              Think, live &amp; work <span className="text-sprout">like ants</span>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-lg leading-relaxed text-sage">
              A youth-led movement from Bangladesh, advancing climate action through education, research and innovation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/get-involved" className="btn btn-sprout">Join us <ArrowRight size={17} /></Link>
              <a href="#events" onClick={goTo('events')} className="btn btn-ghost">See our work</a>
              <a href={organization.greenfluenceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-greenfluence">GreenFluence <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Ants walking along the top edge of the slider */}
          <div aria-hidden="true" className="absolute inset-x-4 bottom-full h-11 overflow-hidden text-sage">
            <div className="absolute bottom-0 flex animate-march items-end gap-4">
              <Ant className="w-10" />
              <Ant className="w-10" leaf />
              <Ant className="ml-3 w-10" />
              <Ant className="w-10" />
            </div>
          </div>
          <HeroSlider />
        </div>
      </div>
    </section>
  );
}
