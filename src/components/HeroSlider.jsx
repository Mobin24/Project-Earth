import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useContent } from '../lib/content';
import { webImage } from '../lib/images';

const INTERVAL = 5000;
const SIZES = '(min-width: 1280px) 1216px, 100vw';

const slideMotion = {
  enter: (dir) => ({ x: `${dir * 100}%` }),
  center: { x: 0 },
  exit: (dir) => ({ x: `${dir * -100}%` }),
};

function SlideLink({ url, className, children }) {
  if (!url) return <span className={className}>{children}</span>;
  return <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

function SlideImage({ slide, first }) {
  const mobile = slide.mobile_image && webImage(slide.mobile_image);
  return (
    <picture>
      {mobile && <source media="(max-width: 639px)" srcSet={mobile.srcSet ?? mobile.src} sizes={SIZES} />}
      <img
        {...webImage(slide.image)}
        sizes={SIZES}
        alt={slide.alt}
        draggable={false}
        fetchPriority={first ? 'high' : 'auto'}
        style={{ objectPosition: slide.object_position }}
        className="h-full w-full object-cover"
      />
    </picture>
  );
}

export default function HeroSlider() {
  const still = useReducedMotion();
  const [[position, dir], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false); // the pause button
  const [held, setHeld] = useState(false); // pointer or keyboard focus is on the slider
  const touchX = useRef(null);
  const { slides } = useContent();
  const count = slides.length;
  const index = position < count ? position : 0;
  const slide = slides[index];
  const nextImage = slides[(index + 1) % count].image;
  const playing = !paused && !still && count > 1;

  const go = (by) => setSlide(([i]) => [(i + by + count) % count, by]);

  useEffect(() => {
    // Fetch the next banner early so it is ready before it slides in
    const next = new Image();
    next.sizes = SIZES;
    const { src, srcSet } = webImage(nextImage);
    if (srcSet) next.srcset = srcSet;
    next.src = src;

    if (!playing || held) return undefined;
    const timer = setTimeout(() => setSlide(([i]) => [(i + 1) % count, 1]), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, playing, held, count, nextImage]);

  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
  };

  const button = 'grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-mist';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured banners"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setHeld(true); }}
      onBlur={() => setHeld(false)}
    >
      <div
        className="relative aspect-video overflow-hidden rounded-2xl bg-forest-mid sm:aspect-[5/2]"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={slide.id}
            custom={dir}
            variants={slideMotion}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: still ? 0 : 0.7, ease: [0.65, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <SlideLink url={slide.url} className="block h-full w-full">
              <SlideImage slide={slide} first={index === 0} />
            </SlideLink>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 pt-2">
        <p className="min-w-0 max-sm:w-full" aria-live={playing && !held ? 'off' : 'polite'}>
          <SlideLink url={slide.url} className={slide.url ? 'link max-w-full' : 'block font-semibold'}><span className="truncate">{slide.caption}</span> {slide.url && <ArrowUpRight size={17} className="shrink-0" />}</SlideLink>
        </p>
        {count > 1 && (
          <div className="-mr-2.5 flex items-center max-sm:-ml-2.5">
            <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={button}><ChevronLeft size={20} /></button>
            {slides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlide([i, i < index ? -1 : 1])}
                aria-label={`Slide ${i + 1}: ${item.caption}`}
                aria-current={i === index}
                className="group grid h-11 place-items-center px-1"
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? 'w-7 bg-leaf' : 'w-2 bg-ink/25 group-hover:bg-ink/50'}`} />
              </button>
            ))}
            <button type="button" onClick={() => go(1)} aria-label="Next slide" className={button}><ChevronRight size={20} /></button>
            {!still && (
              <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slides' : 'Pause slides'} className={button}>
                {paused ? <Play size={18} /> : <Pause size={18} />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
