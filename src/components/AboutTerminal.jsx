import { useRef, useState } from 'react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';

const QUICK = ['help', 'ls', 'cat dotfiles.txt', 'pacman -Syu', 'coffee', 'sudo rm -rf /'];

export default function AboutTerminal({ orangeOn, onToggleOrange, onToggleCrt, onToast }) {
  const [btwCount, setBtwCount] = useState(0);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { cmd: 'neofetch', out: TERMINAL_COMMANDS.neofetch },
  ]);
  const outRef = useRef(null);

  const runCmd = (raw) => {
    const cmd = (raw || '').trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    if (lower === 'clear') {
      setHistory([]);
      return;
    }
    if (lower === 'crt') {
      const on = onToggleCrt();
      setHistory((h) => [...h, { cmd, out: on ? 'CRT scanlines: ON' : 'CRT scanlines: OFF' }]);
      return;
    }
    if (lower === 'orange') {
      const on = onToggleOrange();
      setHistory((h) => [...h, { cmd, out: on ? 'International orange wash: ON' : 'International orange wash: OFF' }]);
      return;
    }
    setHistory((h) => [...h, { cmd, out: TERMINAL_COMMANDS[lower] || `command not found: ${cmd} (try "help")` }]);
    setTimeout(() => {
      if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight;
    }, 10);
  };

  return (
    <section id="about" className="px-4 sm:px-8 py-20 sm:py-24" style={{ background: '#0e0e0d', color: '#f2efe9' }}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 text-[11px] uppercase tracking-[0.14em] text-neutral-400">
        <span>04 / About · Off the Clock</span>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => {
              const next = btwCount + 1;
              setBtwCount(next);
              onToast(['BTW I USE ARCH', 'WIKI TAB OPEN', 'STABLE TODAY', 'DOTFILES TUNED'][(next - 1) % 4]);
            }}
            className="border border-white/20 px-3 py-1 hover:border-[#ff4d00] hover:text-[#ff4d00] transition-colors"
          >
            BTW I USE ARCH ({btwCount})
          </button>
          <button type="button" onClick={() => runCmd('crt')} className="border border-white/20 px-3 py-1 hover:border-[#ff4d00] hover:text-[#ff4d00] transition-colors">
            CRT
          </button>
          <button
            type="button"
            onClick={() => runCmd('orange')}
            className="border px-3 py-1 transition-colors"
            style={{
              borderColor: orangeOn ? '#ff4d00' : 'rgba(255,255,255,0.2)',
              color: orangeOn ? '#ff4d00' : undefined,
            }}
          >
            {orangeOn ? 'ORANGE: ON' : 'ORANGE'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-serif italic text-4xl sm:text-5xl leading-[1.05]">
            Daily-driving <span className="text-[#ff4d00]">Arch Linux</span> &amp; obsessing over dotfiles.
          </h2>
          <p className="mt-6 text-[13px] leading-[1.75] text-neutral-300">
            Outside ML models and GCP jobs, my favorite ritual is tuning config files, shell workflows, and keybinds until the whole machine feels like an extension of my brain. Yes, sometimes it breaks at 2 AM — yes, I still refuse to switch back.
          </p>
          <p className="mt-4 text-[11px] text-neutral-500 uppercase tracking-widest">
            Triple-click AADITYA. in the header for a surprise.
          </p>
        </div>

        <div className="lg:col-span-7 border border-white/20 bg-[#080807]">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/15 text-[11px] text-neutral-400">
            <span>aaditya@archlinux ~</span>
            <button type="button" onClick={() => runCmd('clear')} className="hover:text-[#ff4d00]">CLEAR</button>
          </div>

          <div ref={outRef} className="term-out min-h-[210px] max-h-[270px] overflow-y-auto p-4 text-[12px] leading-relaxed space-y-2.5">
            {history.length === 0 ? (
              <div className="text-neutral-500">Cleared. Type <span className="text-white">help</span>.</div>
            ) : (
              history.map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-[#ff4d00]">$ {item.cmd}</div>
                  <pre className="whitespace-pre-wrap text-neutral-200 text-[11.5px]">{item.out}</pre>
                </div>
              ))
            )}
          </div>

          <div className="px-4 py-2 border-t border-white/15 flex flex-wrap gap-3 text-[10.5px] text-neutral-400">
            {QUICK.map((c) => (
              <button key={c} type="button" onClick={() => runCmd(c)} className={c.startsWith('sudo') ? 'hover:text-rose-400' : 'hover:text-[#ff4d00]'}>
                {c}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCmd(input);
              setInput('');
            }}
            className="flex items-center gap-2 px-4 py-3 border-t border-white/15"
          >
            <span className="text-[#ff4d00]">❯</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="text"
              autoComplete="off"
              spellCheck={false}
              placeholder="type command..."
              className="w-full bg-transparent text-[12px] text-white placeholder-neutral-600 outline-none"
            />
          </form>
        </div>
      </div>

      <footer className="mt-20 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.12em] text-neutral-500">
        <span>Aaditya Singh Tomar · 2026</span>
        <span>Built with React + Vite</span>
      </footer>
    </section>
  );
}
