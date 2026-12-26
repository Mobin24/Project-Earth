import { useState } from 'react';
import { useContent } from '../lib/content';
import SectionHeading from './SectionHeading';
import DetailModal from './DetailModal';
import Img from './Img';

export default function AchievementsSection() {
  const [active, setActive] = useState(null);
  const { awards } = useContent();
  const lead = awards.find((item) => item.is_lead) ?? awards[0];
  const rest = awards.filter((item) => item !== lead);
  const open = (item) => setActive({ ...item, images: [item.image] });

  if (!lead) return null;

  return (
    <section id="recognition" className="on-dark bg-forest py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading dark title="Awards and recognition" />

        <button type="button" onClick={() => open(lead)} className="group grid w-full items-center gap-8 rounded-2xl text-left md:grid-cols-12 lg:gap-12">
          <span className="block overflow-hidden rounded-2xl md:col-span-5">
            <Img src={lead.image} sizes="(min-width: 768px) 490px, 100vw" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
          </span>
          <span className="block md:col-span-7">
            <span className="block font-semibold text-sprout">{lead.date_label}</span>
            <span className="mt-3 block font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white decoration-sprout/60 decoration-2 underline-offset-8 group-hover:underline lg:text-5xl">{lead.title}</span>
            <span className="mt-5 block max-w-xl text-lg leading-relaxed text-sage">{lead.description}</span>
          </span>
        </button>

        <ul className="no-scrollbar -mx-5 mt-14 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:mt-20 sm:grid sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {rest.map((item) => (
            <li key={item.id} className="w-[68vw] shrink-0 snap-start sm:w-auto">
              <button type="button" onClick={() => open(item)} className="group block w-full rounded-xl text-left">
                <span className="block overflow-hidden rounded-xl bg-forest-mid">
                  <Img src={item.image} sizes="(min-width: 1024px) 230px, (min-width: 640px) 33vw, 68vw" className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </span>
                <span className="mt-3 block font-semibold leading-snug text-white decoration-sprout/60 underline-offset-4 group-hover:underline">{item.title}</span>
                <span className="mt-1 block text-sm text-sage">{item.date_label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {active && <DetailModal item={active} onClose={() => setActive(null)} />}
    </section>
  );
}
