export default function ContactSection({ onCopyEmail }) {
  return (
    <section id="connect" className="border-b rule px-4 sm:px-8 py-20 sm:py-28">
      <div className="text-[11px] uppercase tracking-[0.14em] mb-6" style={{ color: 'var(--faint)' }}>03 / Contact</div>
      <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.4rem,7vw,6rem)]">
        LET'S BUILD <span className="font-serif italic font-normal lowercase accent">something</span><br />WORTH SHIPPING.
      </h2>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l rule text-[12px]">
        <button type="button" onClick={onCopyEmail} data-cursor="COPY"
          className="p-6 text-left border-r border-b rule hover:bg-[#ff4d00] hover:text-white transition-colors">
          <div className="text-[10px] uppercase tracking-widest opacity-60 mb-3">Email</div>
          <div className="break-all font-bold">aadityatomar14@gmail.com</div>
        </button>

        <a href="tel:+918788072269" data-cursor="CALL"
          className="p-6 border-r border-b rule hover:bg-[#ff4d00] hover:text-white transition-colors">
          <div className="text-[10px] uppercase tracking-widest opacity-60 mb-3">Phone</div>
          <div className="font-bold">+91 8788072269</div>
        </a>

        <a href="https://github.com/Aad1-tya" target="_blank" rel="noopener noreferrer" data-cursor="OPEN"
          className="p-6 border-r border-b rule hover:bg-[#ff4d00] hover:text-white transition-colors">
          <div className="text-[10px] uppercase tracking-widest opacity-60 mb-3">GitHub</div>
          <div className="font-bold">@Aad1-tya ↗</div>
        </a>

        <a href="https://linkedin.com/in/aadityasinghtomar" target="_blank" rel="noopener noreferrer" data-cursor="OPEN"
          className="p-6 border-r border-b rule hover:bg-[#ff4d00] hover:text-white transition-colors">
          <div className="text-[10px] uppercase tracking-widest opacity-60 mb-3">LinkedIn</div>
          <div className="font-bold">/in/aadityasinghtomar ↗</div>
        </a>

        <a href="https://www.behance.net/aadityasingh35" target="_blank" rel="noopener noreferrer" data-cursor="OPEN"
          className="p-6 border-r border-b rule hover:bg-[#ff4d00] hover:text-white transition-colors">
          <div className="text-[10px] uppercase tracking-widest opacity-60 mb-3">Design · needr.a</div>
          <div className="font-bold">Behance ↗</div>
        </a>
      </div>
    </section>
  );
}
