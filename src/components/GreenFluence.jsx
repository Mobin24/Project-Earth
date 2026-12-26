import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../lib/content';
import Img from './Img';

export default function GreenFluence() {
  const { settings, pages } = useContent();
  const { visible, image, title, text, button } = pages.greenfluence;

  if (!visible) return null;
  return (
    <section id="greenfluence" className="pb-20 sm:pb-28">
      <div className="wrap">
        <div className="on-dark grid overflow-hidden rounded-2xl bg-forest text-white lg:grid-cols-2">
          <Img src={image} alt={`${title} banner`} sizes="(min-width: 1024px) 610px, 100vw" className="h-full w-full object-cover" />
          <div className="p-8 sm:p-12 lg:py-16">
            <h2 className="text-4xl sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-sage">{text}</p>
            <a href={settings.greenfluence_url} target="_blank" rel="noopener noreferrer" className="btn btn-sprout mt-8">
              {button} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
