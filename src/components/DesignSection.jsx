import { DESIGN_POSTERS } from '../data/portfolioData';

export default function DesignSection({ onOpenLightbox }) {
  return (
    <section id="design" className="border-b rule px-4 sm:px-8 py-20 sm:py-24" style={{ background: 'var(--surface)' }}>
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--faint)' }}>
        <span>Graphic Design · <span className="accent font-bold">needr.a</span></span>
        <div className="flex flex-wrap items-center gap-5">
          <a href="https://www.instagram.com/needr.a" target="_blank" rel="noopener noreferrer" data-cursor="OPEN" className="underline underline-offset-4 hover:text-[#ff4d00] transition-colors">
            instagram.com/needr.a ↗
          </a>
          <a href="https://www.behance.net/aadityasingh35" target="_blank" rel="noopener noreferrer" data-cursor="OPEN" className="underline underline-offset-4 hover:text-[#ff4d00] transition-colors">
            behance.net/aadityasingh35 ↗
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-7">
          <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.2rem,5.5vw,4.6rem)]">
            Visual design as <span className="font-serif italic font-normal lowercase accent">needr.a.</span>
          </h2>
        </div>
        <div className="lg:col-span-5 text-[12.5px] leading-[1.75]" style={{ color: 'var(--muted)' }}>
          Graphic design is my creative outlet outside ML and data engineering — former Design Team Member at CSI MIT-WPU Chapter. Selected poster works below; click any piece to inspect full-screen.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l rule">
        {DESIGN_POSTERS.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => onOpenLightbox(i)}
            data-cursor="VIEW"
            className="border-r border-b rule flex flex-col text-left group overflow-hidden cursor-pointer"
            style={{ background: 'var(--bg)' }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border-b rule" style={{ background: p.bg }}>
              <img src={p.src} alt={`${p.title} poster by needr.a`} className={`w-full h-full object-cover ${p.top ? 'object-top' : ''} transition-transform duration-500 group-hover:scale-105`} />
              <span className="absolute left-3 top-3 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-[#0e0e0d]/80 text-[#f2efe9]">0{i + 1}</span>
            </div>
            <div className="p-4 flex items-baseline justify-between gap-2">
              <div className="font-display font-bold text-base tracking-tight">{p.title}</div>
              <span className="text-[10px] uppercase tracking-widest accent shrink-0">{p.label}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em]">
        <span style={{ color: 'var(--faint)' }}>More posters &amp; experiments under @needr.a</span>
        <div className="flex flex-wrap gap-3">
          <a href="https://www.instagram.com/needr.a" target="_blank" rel="noopener noreferrer" className="border rule px-4 py-2 hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00] transition-colors">
            Instagram @needr.a ↗
          </a>
          <a href="https://www.behance.net/aadityasingh35" target="_blank" rel="noopener noreferrer" className="border rule px-4 py-2 hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00] transition-colors">
            Behance ↗
          </a>
        </div>
      </div>
    </section>
  );
}
