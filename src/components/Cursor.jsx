import { useEffect, useRef } from 'react';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    let cx = -100, cy = -100, tx = -100, ty = -100, raf;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const el = ref.current;
      if (!el) return;
      const target = e.target.closest('[data-cursor]');
      if (target) {
        el.classList.add('is-label');
        el.textContent = target.dataset.cursor;
      } else {
        el.classList.remove('is-label');
        el.textContent = '';
      }
    };
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      if (ref.current) {
        ref.current.style.left = `${cx}px`;
        ref.current.style.top = `${cy}px`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="custom-cursor" aria-hidden="true" />;
}
