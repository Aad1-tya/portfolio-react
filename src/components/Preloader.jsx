import { useEffect, useState } from 'react';

export default function Preloader() {
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    let timer;
    const step = () => {
      current += Math.floor(Math.random() * 14) + 12;
      if (current >= 100) {
        setVal(100);
        timer = setTimeout(() => setDone(true), 160);
      } else {
        setVal(current);
        timer = setTimeout(step, 55);
      }
    };
    timer = setTimeout(step, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="preloader" className={done ? 'done' : ''} aria-hidden="true">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-neutral-400">
        <span>AADITYA SINGH TOMAR</span>
        <span>PUNE / 2026</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="font-serif italic text-3xl sm:text-5xl text-neutral-200">Loading archive…</div>
        <div className="font-display font-extrabold text-[clamp(4rem,16vw,11rem)] leading-none tracking-[-0.06em] text-[#ff4d00] tabular-nums">
          {String(val).padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}
