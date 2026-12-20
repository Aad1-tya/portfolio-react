import { useEffect, useRef, useState } from 'react';

export default function Header({ isDark, onToggleTheme, onTripleLogo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState('00:00 IST');
  const clicks = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    const update = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(`${str} IST`);
      } catch {}
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  const handleLogoClick = () => {
    clicks.current += 1;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { clicks.current = 0; }, 700);
    if (clicks.current >= 3) {
      clicks.current = 0;
      onTripleLogo();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b rule" style={{ background: 'color-mix(in srgb, var(--bg) 90%, transparent)', backdropFilter: 'blur(8px)' }}>
      <div className="grid grid-cols-12 items-center px-4 sm:px-8 h-14 text-[11px] uppercase tracking-[0.12em]">
        <a href="#top" onClick={handleLogoClick} className="col-span-6 sm:col-span-4 font-display font-bold text-sm tracking-tight flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 bg-accent" />
          <span>AADITYA.</span>
        </a>

        <nav className="hidden sm:flex sm:col-span-5 items-center justify-center gap-7" style={{ color: 'var(--muted)' }}>
          <a href="#work" className="hover:text-[#ff4d00] transition-colors">Work</a>
          <a href="#index" className="hover:text-[#ff4d00] transition-colors">Index</a>
          <a href="#design" className="hover:text-[#ff4d00] transition-colors">Design</a>
          <a href="#connect" className="hover:text-[#ff4d00] transition-colors">Contact</a>
          <a href="#about" className="hover:text-[#ff4d00] transition-colors">About</a>
        </nav>

        <div className="col-span-6 sm:col-span-3 flex items-center justify-end gap-4">
          <span className="hidden md:inline tabular-nums" style={{ color: 'var(--faint)' }}>{clock}</span>
          <button type="button" onClick={onToggleTheme} className="border rule px-2.5 py-1 hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00] transition-colors">
            {isDark ? 'LIGHT' : 'DARK'}
          </button>
          <button type="button" onClick={() => setMenuOpen((v) => !v)} className="sm:hidden border rule px-2 py-1" aria-label="Menu">
            MENU
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden border-t rule px-4 py-4 flex flex-col gap-3 text-xs uppercase tracking-widest" style={{ background: 'var(--bg)' }}>
          {[['#work', '01 / Work'], ['#index', '02 / Index'], ['#design', '03 / Design'], ['#connect', '04 / Contact'], ['#about', '05 / About']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
