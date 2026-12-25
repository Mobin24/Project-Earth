import { ArrowUpRight } from 'lucide-react';
import { organization } from '../data/organization';
import Img from './Img';

export default function GreenFluence() {
  return (
    <section id="greenfluence" className="pb-20 sm:pb-28">
      <div className="wrap">
        <div className="on-dark grid overflow-hidden rounded-2xl bg-forest text-white lg:grid-cols-2">
          <Img src="/Greenfluence.png" alt="GreenFluence 2026: Where Sustainable Ideas Represent Powerful Brands" sizes="(min-width: 1024px) 610px, 100vw" className="h-full w-full object-cover" />
          <div className="p-8 sm:p-12 lg:py-16">
            <h2 className="text-4xl sm:text-5xl">GreenFluence 2026</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-sage">
              A national platform where students tackle real-world UN SDG challenges through
              90-second video reels, connecting creative pitches with brand partnerships.
            </p>
            <a href={organization.greenfluenceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sprout mt-8">
              Go to GreenFluence <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
