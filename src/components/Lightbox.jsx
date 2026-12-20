import { useEffect } from 'react';
import { LIGHTBOX_ITEMS } from '../data/portfolioData';

export default function Lightbox({ index, onChange, onClose }) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % LIGHTBOX_ITEMS.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, onChange, onClose]);

  if (index === null) return null;
  const item = LIGHTBOX_ITEMS[index];

  return (
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-sm">
      <button type="button" onClick={onClose} className="absolute right-5 top-5 border border-white/25 px-3 py-1 text-[11px] uppercase tracking-widest text-white hover:bg-[#ff4d00] hover:border-[#ff4d00]">
        Close [ESC]
      </button>
      <button type="button" onClick={() => onChange((index - 1 + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length)} className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 border border-white/25 px-3 py-2 text-white hover:bg-[#ff4d00] hover:border-[#ff4d00]">
        ←
      </button>
      <button type="button" onClick={() => onChange((index + 1) % LIGHTBOX_ITEMS.length)} className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 border border-white/25 px-3 py-2 text-white hover:bg-[#ff4d00] hover:border-[#ff4d00]">
        →
      </button>
      <div className="max-w-4xl w-full flex flex-col items-center">
        <img src={item.src} alt={item.title} className="max-h-[72vh] w-auto max-w-full object-contain border border-white/15" />
        <div className="mt-4 w-full flex items-baseline justify-between gap-4 text-white text-xs">
          <div>
            <span className="text-[#ff4d00] mr-2 font-bold">0{index + 1} / 0{LIGHTBOX_ITEMS.length}</span>
            <span className="font-display font-bold text-base">{item.title}</span>
          </div>
          <span className="text-neutral-400 text-[11px] text-right">{item.sub}</span>
        </div>
      </div>
    </div>
  );
}
