import { assets } from '../data/assets';
import Img from './Img';

export default function SponsorTicker() {
  const logos = assets.logos.sponsors;

  return (
    <section aria-label="Partners and supporters" className="overflow-hidden bg-white py-14">
      <h2 className="wrap text-center text-xl">Supported and trusted by</h2>
      {/* The list is shown twice so the loop has no gap */}
      <div className="mt-8 flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((src, i) => (
          <div key={i} aria-hidden={i >= logos.length} className="mr-12 flex h-20 w-32 items-center justify-center">
            <Img src={src} eager sizes="128px" alt={i < logos.length ? `Partner logo ${i + 1}` : ''} className="max-h-full max-w-full object-contain" />
          </div>
        ))}
      </div>
    </section>
  );
}
