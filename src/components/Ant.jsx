// Side view of a walking ant, facing right. Drawn in currentColor.
export function AntShape({ leaf = false }) {
  return (
    <g>
      <g className="ant-legs ant-legs--far" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
        <path d="M21 13 L18.5 16.5 L16.5 21.5 M23 13.5 L24 17 L24.5 21.5 M25 13 L29 15.5 L33 21.5" />
      </g>
      <g className="ant-legs" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.5 13 L16 15.5 L12 21.5 M22.5 13.5 L21.5 17.5 L20.5 21.5 M25 13 L27.5 16.5 L29 21.5" />
      </g>
      <g fill="currentColor">
        <ellipse cx="9" cy="10" rx="8" ry="5.2" transform="rotate(-8 9 10)" />
        <circle cx="17.6" cy="11.8" r="1.5" />
        <ellipse cx="22.5" cy="11.2" rx="4.4" ry="2.9" />
        <ellipse cx="30.5" cy="9.4" rx="4.3" ry="3.6" />
      </g>
      <path d="M32.5 6.6 Q33.5 2.8 37 3 M33.8 7.6 Q36.5 5 39.5 6.6" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {leaf && <path d="M34 9 C28 6 24 -1 27 -11 C36 -9 39 0 34 9 Z M34 9 L28.5 -7" fill="#7FA35C" stroke="#CDE59A" strokeWidth="0.8" />}
    </g>
  );
}

export default function Ant({ leaf = false, className = '' }) {
  return (
    <svg viewBox="0 -12 40 34" className={className} aria-hidden="true">
      <AntShape leaf={leaf} />
    </svg>
  );
}
