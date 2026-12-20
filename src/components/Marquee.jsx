import { MARQUEE_ITEMS } from '../data/portfolioData';

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-wrap border-b rule py-4 overflow-hidden select-none" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
      <div className="marquee-track font-display font-bold uppercase text-xl sm:text-3xl tracking-tight">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6">{item}</span>
            <span className="accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
