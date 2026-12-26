import { useContent } from '../lib/content';
import SectionHeading from './SectionHeading';
import Img from './Img';

export default function WhatWeDo() {
  const { text, items } = useContent().pages.work;

  return (
    <section id="work" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading title="What we do" text={text} />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((area, i) => (
            <div key={i}>
              <Img src={area.image} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" position={area.object_position} className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]" />
              <h3 className="mt-5 text-2xl">{area.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
