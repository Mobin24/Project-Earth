import SectionHeading from './SectionHeading';
import Img from './Img';

const areas = [
  { title: 'Climate education', text: 'Building climate literacy and green skills among young people.', image: '/event_img_70.jpg' },
  { title: 'Research and innovation', text: 'Turning environmental challenges into evidence-based solutions.', image: '/event_img_17.jpg' },
  { title: 'Community action', text: 'Taking sustainability from awareness to action at the local level.', image: '/event_img_7.jpg', position: 'object-[70%_50%]' },
  { title: 'Global youth network', text: 'Connecting young changemakers across 16 countries for collective action.', image: '/event_img_26.jpg' },
];

export default function WhatWeDo() {
  return (
    <section id="work" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading title="What we do" text="Small, coordinated effort adds up. Our work runs along four lines." />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area) => (
            <div key={area.title}>
              <Img src={area.image} sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className={`aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5] ${area.position || ''}`} />
              <h3 className="mt-5 text-2xl">{area.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
