import { DESIGN_POSTERS, GALLERY_PHOTOS } from '../data/portfolioData';

export default function PhotosSection({ onOpenLightbox }) {
  return (
    <section id="gallery" className="border-b rule">
      <div className="px-4 sm:px-8 py-6 border-b rule flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--faint)' }}>
        <div className="flex items-center gap-3">
          <span className="accent font-bold">Photos</span>
          <span className="h-px w-8 bg-current opacity-30" />
          <span>02 FRAMES</span>
        </div>
        <span>Click to expand</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {GALLERY_PHOTOS.map((photo, i) => (
          <button
            key={photo.title}
            type="button"
            onClick={() => onOpenLightbox(DESIGN_POSTERS.length + i)}
            data-cursor="VIEW"
            className={`photo-card text-left flex flex-col group overflow-hidden cursor-pointer ${i === 0 ? 'border-b md:border-b-0 md:border-r rule' : ''}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b rule" style={{ background: 'var(--surface)' }}>
              <img src={photo.src} alt={photo.title} className="photo-img w-full h-full object-cover" style={{ objectPosition: photo.objPos }} />
              <span className="absolute left-3 top-3 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-[#0e0e0d]/80 text-[#f2efe9]">0{i + 1}</span>
            </div>
            <div className="p-5 flex items-baseline justify-between gap-3">
              <div>
                <div className="font-display font-bold text-lg tracking-tight">{photo.title}</div>
                <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>{photo.sub}</div>
              </div>
              <span className="text-[10px] uppercase tracking-widest accent shrink-0">{photo.label}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
