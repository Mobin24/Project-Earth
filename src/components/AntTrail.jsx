import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';
import { AntShape } from './Ant';

const PATH = 'M-60 70 C 160 20, 300 110, 520 74 S 860 24, 1040 66 S 1200 92, 1270 60';
const ANTS = [0, 52, 118, 166, 240];

// A line of ants that walks across the page as the reader scrolls.
export default function AntTrail() {
  const box = useRef(null);
  const path = useRef(null);
  const ants = useRef([]);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end start'] });

  useEffect(() => {
    const total = path.current.getTotalLength();
    const place = (progress) => {
      const lead = 200 + progress * (total - 100);
      ants.current.forEach((ant, i) => {
        const at = Math.max(0, Math.min(total - 1, lead - ANTS[i]));
        const p = path.current.getPointAtLength(at);
        const q = path.current.getPointAtLength(at + 1);
        const angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        ant.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle}) translate(-20 -21.5)`);
      });
    };
    place(still ? 0.45 : scrollYProgress.get());
    return still ? undefined : scrollYProgress.on('change', place);
  }, [scrollYProgress, still]);

  return (
    <div ref={box} aria-hidden="true" className="h-28 overflow-hidden text-forest">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <path ref={path} d={PATH} fill="none" stroke="#446838" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
        {ANTS.map((gap, i) => (
          <g key={gap} ref={(el) => { ants.current[i] = el; }}>
            <AntShape leaf={i === 1 || i === 4} />
          </g>
        ))}
      </svg>
    </div>
  );
}
