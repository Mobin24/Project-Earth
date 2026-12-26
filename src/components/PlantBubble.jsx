import { useEffect, useState } from 'react';

const FIRST = 2500;
const SHOWN = 6000;
const PAUSE = 5000;

// The round edges of the cloud: left, top, and size as a share of the width
const puffs = [
  ['15%', '42%', '21%'],
  ['35%', '28%', '25%'],
  ['61%', '24%', '29%'],
  ['85%', '42%', '22%'],
  ['26%', '72%', '22%'],
  ['50%', '76%', '24%'],
  ['74%', '70%', '23%'],
];

// What the plant says while the chat is closed: each line once, then it stays quiet
export default function PlantBubble({ lines }) {
  const [turn, setTurn] = useState(-1); // even turns show a line, odd ones are the pause after it

  useEffect(() => {
    if (turn >= lines.length * 2 - 1) return undefined;
    const wait = turn < 0 ? FIRST : turn % 2 ? PAUSE : SHOWN;
    const timer = setTimeout(() => setTurn(turn + 1), wait);
    return () => clearTimeout(timer);
  }, [turn, lines.length]);

  if (turn < 0 || turn % 2 || !lines[turn / 2]) return null;
  return (
    <span key={turn} className="plant-bubble absolute bottom-full right-0 mb-7 w-max max-w-[min(17rem,calc(100vw-3rem))] px-7 py-5 text-center font-semibold leading-snug text-ink">
      {puffs.map(([left, top, size]) => (
        <span key={left + top} className="absolute -translate-x-1/2 -translate-y-1/2 aspect-square rounded-full bg-white" style={{ left, top, width: `max(2.25rem, ${size})` }} />
      ))}
      <span className="absolute inset-x-3 inset-y-2.5 rounded-full bg-white" />
      <span className="absolute -bottom-2 right-9 h-3.5 w-3.5 rounded-full bg-white" />
      <span className="absolute -bottom-5 right-8 h-2 w-2 rounded-full bg-white" />
      <span className="relative">{lines[turn / 2]}</span>
    </span>
  );
}
