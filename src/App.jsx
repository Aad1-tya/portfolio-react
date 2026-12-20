import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WorkSection from './components/WorkSection';
import IndexSection from './components/IndexSection';
import ContactSection from './components/ContactSection';
import DesignSection from './components/DesignSection';
import PhotosSection from './components/PhotosSection';
import AboutTerminal from './components/AboutTerminal';
import Drawer from './components/Drawer';
import Lightbox from './components/Lightbox';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark'; } catch { return false; }
  });
  const [orangeOn, setOrangeOn] = useState(false);
  const [drawer, setDrawer] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [toast, setToast] = useState('');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch {}
  }, [isDark]);

  useEffect(() => {
    document.body.classList.toggle('orange-wash', orangeOn);
  }, [orangeOn]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = (doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollPct(Math.min(100, Math.max(0, pct)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => setToast(''), 2200);
  };

  const toggleTheme = () => {
    if (orangeOn) setOrangeOn(false);
    setIsDark((d) => {
      showToast(!d ? 'DARK MODE' : 'LIGHT MODE');
      return !d;
    });
  };

  const toggleOrange = () => {
    let next;
    setOrangeOn((prev) => {
      next = !prev;
      showToast(next ? 'ORANGE MODE' : 'NORMAL MODE');
      return next;
    });
    return next;
  };

  const toggleCrt = () => {
    const on = document.body.classList.toggle('crt-active');
    showToast(on ? 'CRT ON' : 'CRT OFF');
    return on;
  };

  const copyEmail = () => {
    const email = 'aadityatomar14@gmail.com';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast('EMAIL COPIED')).catch(() => showToast(email));
    } else {
      showToast(email);
    }
  };

  return (
    <>
      <div id="scrollProgress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <Preloader />
      <Cursor />
      <div className="crt-overlay" aria-hidden="true" />

      <Header isDark={isDark} onToggleTheme={toggleTheme} onTripleLogo={toggleOrange} />
      <Hero isDark={isDark} onOpenResume={() => setDrawer({ type: 'resume' })} />
      <Marquee />
      <WorkSection onOpenProject={(project) => setDrawer({ type: 'project', project })} />
      <IndexSection />
      <ContactSection onCopyEmail={copyEmail} />
      <DesignSection onOpenLightbox={setLightboxIdx} />
      <PhotosSection onOpenLightbox={setLightboxIdx} />
      <AboutTerminal orangeOn={orangeOn} onToggleOrange={toggleOrange} onToggleCrt={toggleCrt} onToast={showToast} />

      <Drawer state={drawer} onClose={() => setDrawer(null)} />
      <Lightbox index={lightboxIdx} onChange={setLightboxIdx} onClose={() => setLightboxIdx(null)} />

      {toast && (
        <div className="fixed bottom-6 right-6 z-[95] px-4 py-2.5 text-[11px] uppercase tracking-wider font-bold border rule" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
          {toast}
        </div>
      )}
    </>
  );
}
