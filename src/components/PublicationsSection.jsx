import { ArrowUpRight } from 'lucide-react';
import { publicationsData } from '../data/publicationsData';
import SectionHeading from './SectionHeading';
import Img from './Img';

export default function PublicationsSection() {
  const [lead, ...rest] = publicationsData;

  return (
    <section id="publications" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading title="Publications" text="Articles by our Research & Publications department, published on LinkedIn." />
        <div className="grid gap-12 lg:grid-cols-12">
          <a href={lead.externalUrl} target="_blank" rel="noopener noreferrer" className="group self-start rounded-2xl lg:sticky lg:top-28 lg:col-span-6">
            <span className="block overflow-hidden rounded-2xl">
              <Img src={lead.imagePlaceholder} sizes="(min-width: 1024px) 590px, 100vw" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            </span>
            <span className="mt-5 block font-display text-3xl font-semibold leading-tight tracking-tight text-ink decoration-leaf/50 decoration-2 underline-offset-4 group-hover:underline sm:text-4xl">{lead.title}</span>
            {lead.description && <span className="mt-3 block leading-relaxed text-ink-soft">{lead.description}</span>}
            <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-leaf">Read on LinkedIn <ArrowUpRight size={17} /></span>
          </a>
          <ul className="border-t border-ink/15 lg:col-span-6">
            {rest.map((pub) => (
              <li key={pub.id} className="border-b border-ink/15">
                <a href={pub.externalUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-4">
                  <Img src={pub.imagePlaceholder} sizes="112px" className="h-20 w-28 shrink-0 rounded-lg object-cover" />
                  <span className="flex-1 font-display text-lg font-semibold leading-snug text-ink group-hover:text-leaf">{pub.title}</span>
                  <ArrowUpRight size={20} className="shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-leaf" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
