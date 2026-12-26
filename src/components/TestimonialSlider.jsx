import { useState } from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../lib/content';
import Img from './Img';

export default function TestimonialSlider() {
  const { testimonials } = useContent();
  const [chosen, setCurrent] = useState(0);
  const current = Math.min(chosen, testimonials.length - 1);
  const active = testimonials[current];

  if (!active) return null;

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 className="text-4xl leading-[1.05] sm:text-5xl">What our advisors say</h2>
        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          <motion.figure
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            aria-live="polite"
            className="lg:col-span-8 lg:min-h-[21rem]"
          >
            <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl sm:leading-[1.25]">
              “{active.quote}”
            </blockquote>
            <figcaption className="mt-8 max-w-2xl">
              <p className="text-lg font-semibold">{active.author}</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{active.author_title}</p>
            </figcaption>
          </motion.figure>
          <ul className="grid grid-cols-4 gap-3 lg:col-span-4 lg:grid-cols-1 lg:gap-1">
            {testimonials.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-pressed={i === current}
                  aria-label={`Quote from ${item.author}`}
                  className={`flex w-full items-center gap-4 rounded-2xl p-2 text-left font-semibold transition-colors ${i === current ? 'bg-mist text-ink' : 'text-ink-soft hover:text-leaf'}`}
                >
                  <Img src={item.image} sizes="80px" className="aspect-square w-full rounded-xl object-cover object-top lg:w-16" />
                  <span className="hidden lg:block">{item.author}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
