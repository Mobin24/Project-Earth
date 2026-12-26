import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useContent } from '../lib/content';

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || still) return undefined;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => setCount(Math.round(n)),
    });
    return () => controls.stop();
  }, [inView, still, value]);

  return <span ref={ref}>{(still ? value : count).toLocaleString('en-US')}</span>;
}

export default function ImpactStats() {
  const { stats } = useContent();

  return (
    <div className="wrap pb-10">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col-reverse border-t border-ink/20 pt-5">
            <dt className="mt-2 text-ink-soft">{stat.label}</dt>
            <dd className="font-display text-5xl font-semibold tabular-nums tracking-tight text-leaf sm:text-6xl">
              <CountUp value={stat.value} />{stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
