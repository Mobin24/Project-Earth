// A seedling in a pot, the face of the help assistant. The leaves sway, faster while it thinks.
export default function Plant({ thinking = false, className = '' }) {
  return (
    <svg viewBox="8 2 80 104" className={`${thinking ? 'plant--thinking' : ''} ${className}`} aria-hidden="true">
      <g className="plant-leaves">
        <path d="M48 64 C48 54 46.5 46 48 34" fill="none" stroke="#5E8F3E" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 48 C33 48 19 39 14 22 C31 20 46 29 48 48 Z" fill="#8FC15A" />
        <path d="M20 26 C31 29 40 36 47 46" fill="none" stroke="#5E8F3E" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M47.5 40 C48 21 62 8 82 7 C83 26 69 42 47.5 40 Z" fill="#B4DB78" />
        <path d="M75 13 C65 18 56 27 49.5 38" fill="none" stroke="#5E8F3E" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d="M26 70 H70 L65.5 99 Q64.7 104 59.7 104 H36.3 Q31.3 104 30.5 99 Z" fill="#D9895B" />
      <rect x="21" y="60" width="54" height="12" rx="5" fill="#EDA173" />
      <g className="plant-eyes" fill="#0D2214">
        <circle cx="40" cy="84" r="2.8" />
        <circle cx="56" cy="84" r="2.8" />
      </g>
      <path d="M43.5 90 Q48 95 52.5 90" fill="none" stroke="#0D2214" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
