import { useEffect } from 'react';

export default function Drawer({ state, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = state ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [state, onClose]);

  const isResume = state?.type === 'resume';
  const p = state?.project;

  return (
    <div className={`fixed inset-0 z-50 pointer-events-none ${state ? 'drawer-open' : ''}`}>
      <div onClick={onClose} className="drawer-backdrop absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
      <div className="drawer-panel pointer-events-auto absolute right-0 top-0 h-full w-full max-w-xl border-l rule overflow-y-auto p-7 sm:p-10" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
        <div className="flex items-center justify-between pb-5 border-b rule mb-8">
          <span className="text-[11px] uppercase tracking-[0.14em] accent">
            {isResume ? 'Curriculum Vitae' : p ? `Project ${p.index} / ${p.year}` : ''}
          </span>
          <button type="button" onClick={onClose} className="text-[11px] uppercase tracking-widest border rule px-3 py-1 hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00] transition-colors">
            Close [ESC]
          </button>
        </div>

        {isResume && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h3 className="font-display font-bold text-3xl tracking-tight">Aaditya Singh Tomar</h3>
              <a
                href="./Aaditya_Singh_Tomar_Resume.pdf"
                download="Aaditya_Singh_Tomar_Resume.pdf"
                className="border rule px-3 py-1 text-[11px] uppercase tracking-wider hover:bg-[#ff4d00] hover:text-white hover:border-[#ff4d00]"
              >
                Download PDF ↓
              </a>
            </div>
            <div className="text-[11px] leading-relaxed mb-8" style={{ color: 'var(--faint)' }}>
              +91 8788072269 · aadityatomar14@gmail.com<br />
              github.com/Aad1-tya · linkedin.com/in/aadityasinghtomar · behance.net/aadityasingh35
            </div>
            <div className="space-y-7 text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] accent mb-2">Education</div>
                <div className="font-bold" style={{ color: 'var(--ink)' }}>MIT World Peace University (MIT-WPU)</div>
                <div>B.Tech in Computer Science · Jun 2022 – Jul 2026 · CGPA 8.27 / 10.00</div>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] accent mb-2">Internship</div>
                <div className="font-bold" style={{ color: 'var(--ink)' }}>ProWiz Analytics · Jan – Mar 2026</div>
                <div>Machine Learning &amp; Data Engineering Intern (Remote)</div>
                <ul className="mt-2 list-disc pl-5 space-y-1">
                  <li>Python factory-server monitoring over VPN tunneling and SSH for PLCs and IP cameras.</li>
                  <li>Repaired GCP Cloud Run jobs (BigQuery schema mismatches, insert errors, Cloud Logging).</li>
                  <li>Engineered 6 new data connectors (Meta Ads, TikTok Ads, Instagram Insights, etc.) with CI/CD to Cloud Run.</li>
                  <li>Built a Cloud Run monitoring job tracking connector execution health.</li>
                </ul>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] accent mb-2">Projects</div>
                <p><strong style={{ color: 'var(--ink)' }}>SatFrames</strong> (Aug – Dec 2024) — RAFT optical flow satellite interpolation; 60 FPS (+25% vs PWC-Net), −27% error vs FlowNet2; MODIS/VIIRS WMS.</p>
                <p className="mt-2"><strong style={{ color: 'var(--ink)' }}>Chain RL</strong> (Jul – Nov 2024) — DQN B2B supply chain model; −15% supply chain costs, +12% inventory turnover.</p>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.14em] accent mb-2">Awards</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>3rd Prize, HackMit Peacathon (200+ teams).</li>
                  <li>Top 50 teams, Smart India Hackathon at MIT-WPU (500+ teams).</li>
                  <li>Advent of Cyber 2024 certificate, TryHackMe.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {p && (
          <div>
            <h3 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-none">{p.title}</h3>
            <p className="mt-2 font-serif italic text-xl" style={{ color: 'var(--muted)' }}>{p.period}</p>
            <div className="mt-6 inline-block border rule px-3 py-1 text-[11px] uppercase tracking-wider accent">{p.metric}</div>
            <p className="mt-6 text-[13px] leading-[1.75]" style={{ color: 'var(--muted)' }}>{p.summary}</p>
            <div className="mt-6 pt-6 border-t rule">
              <div className="text-[10.5px] uppercase tracking-[0.14em] mb-4" style={{ color: 'var(--faint)' }}>Highlights</div>
              <ul className="space-y-3 text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                {p.details.map((d, i) => (
                  <li key={i}><span className="accent mr-2">0{i + 1}</span>{d}</li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t rule flex flex-wrap items-center justify-between gap-4">
              <div className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--faint)' }}>{p.tags.join(' · ')}</div>
              {p.github ? (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
                  GitHub ↗
                </a>
              ) : (
                <span className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--faint)' }}>Proprietary / Research</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
