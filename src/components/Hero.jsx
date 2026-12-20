import { useEffect, useRef, useState } from 'react';
import { HERO_LINES } from '../data/portfolioData';

export default function Hero({ isDark, onOpenResume }) {
  const [idx, setIdx] = useState(0);
  const [exitIdx, setExitIdx] = useState(-1);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  const cycle = () => {
    setExitIdx(idx);
    const prev = idx;
    setTimeout(() => setExitIdx((cur) => (cur === prev ? -1 : cur)), 680);
    setIdx((cur) => (cur + 1) % HERO_LINES.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(cycle, 2600);
    return () => clearInterval(id);
  }, [idx, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, raf;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width * devicePixelRatio;
      h = canvas.height = rect.height * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const cw = w / devicePixelRatio;
      const ch = h / devicePixelRatio;
      ctx.clearRect(0, 0, cw, ch);
      const gap = 52;
      for (let x = gap / 2; x < cw; x += gap) {
        for (let y = gap / 2; y < ch; y += gap) {
          const dx = mouse.current.x - x;
          const dy = mouse.current.y - y;
          const dist = Math.hypot(dx, dy);
          const angle = dist < 240 ? Math.atan2(dy, dx) : 0;
          const len = dist < 240 ? 11 + (1 - dist / 240) * 8 : 7;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.strokeStyle = dist < 140
            ? 'rgba(255, 77, 0, 0.72)'
            : isDark ? 'rgba(242, 239, 233, 0.14)' : 'rgba(14, 14, 13, 0.14)';
          ctx.lineWidth = dist < 140 ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(-len / 2, 0);
          ctx.lineTo(len / 2, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [isDark]);

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }}
      onMouseLeave={() => { mouse.current = { x: -9999, y: -9999 }; }}
      className="relative min-h-[88vh] flex flex-col justify-between border-b rule overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-65" />

      <div className="relative z-10 grid grid-cols-12 px-4 sm:px-8 pt-6 text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--faint)' }}>
        <div className="col-span-6 sm:col-span-4">PUNE / 18.52°N, 73.85°E</div>
        <div className="hidden sm:block sm:col-span-4 text-center">MIT-WPU · B.TECH CS '26</div>
        <div className="col-span-6 sm:col-span-4 text-right">OPEN FOR 2026 ROLES</div>
      </div>

      <div className="relative z-10 px-4 sm:px-8 py-16 sm:py-20">
        <div className="flex items-center gap-3 mb-5 text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
          <span className="font-bold accent">{String(idx + 1).padStart(2, '0')} / {String(HERO_LINES.length).padStart(2, '0')}</span>
          <span className="h-px w-10 bg-current opacity-30" />
          <span>CLICK LINE TO CYCLE</span>
        </div>

        <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.9] text-[clamp(2.25rem,8.5vw,7.8rem)]">
          <span className="block">I BUILD</span>
          <span
            onClick={cycle}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            data-cursor="NEXT"
            className="rotator-stage font-serif italic font-normal lowercase tracking-[-0.02em] accent"
            title="Click to cycle"
          >
            {HERO_LINES.map((line, i) => (
              <span key={line} className={`rotator-item ${i === idx ? 'active' : i === exitIdx ? 'exit' : ''}`}>
                {line}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <p className="md:col-span-6 text-[13px] leading-[1.7] max-w-lg" style={{ color: 'var(--muted)' }}>
            Aaditya Singh Tomar — former ML &amp; Data Engineering Intern at ProWiz Analytics. I turn messy raw feeds into reliable pipelines, train PyTorch models that ship, design posters as needr.a, and daily-drive Arch Linux.
          </p>
          <div className="md:col-span-6 flex flex-wrap md:justify-end gap-3 text-[11px] uppercase tracking-[0.12em]">
            <a href="#work" className="px-5 py-3 font-bold transition-transform hover:opacity-85" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
              Explore work ↓
            </a>
            <button type="button" onClick={onOpenResume} className="px-5 py-3 border rule hover:border-[#ff4d00] hover:text-[#ff4d00] transition-colors">
              Résumé [PDF]
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t rule grid grid-cols-2 sm:grid-cols-4 text-[10.5px] uppercase tracking-[0.12em]">
        <div className="px-4 sm:px-8 py-3.5 border-r rule"><span style={{ color: 'var(--faint)' }}>EXP /</span> PROWIZ ANALYTICS</div>
        <div className="px-4 sm:px-8 py-3.5 sm:border-r rule"><span style={{ color: 'var(--faint)' }}>CGPA /</span> 8.27 OF 10.00</div>
        <div className="hidden sm:block px-4 sm:px-8 py-3.5 border-r rule"><span style={{ color: 'var(--faint)' }}>OS /</span> ARCH LINUX</div>
        <div className="hidden sm:block px-4 sm:px-8 py-3.5 text-right"><span className="accent">SCROLL</span> ↓</div>
      </div>
    </section>
  );
}
