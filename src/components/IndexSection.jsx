import { RECOGNITION } from '../data/portfolioData';

export default function IndexSection() {
  return (
    <section id="index" className="border-b rule">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r rule p-6 sm:p-10">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] mb-10" style={{ color: 'var(--faint)' }}>
            <span>02 / Experience</span>
            <span>2020 — 2026</span>
          </div>

          <div className="space-y-10">
            <div className="pb-10 border-b rule">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">ProWiz Analytics</h3>
                <span className="text-[11px] uppercase tracking-wider accent">Jan — Mar 2026</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] mb-5" style={{ color: 'var(--faint)' }}>Machine Learning &amp; Data Engineering Intern · Remote</p>
              <ul className="space-y-3 text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                <li>01 / Built a Python factory-server monitoring system over VPN tunneling and SSH for real-time health tracking of PLCs and IP cameras.</li>
                <li>02 / Diagnosed and repaired broken GCP Cloud Run jobs — BigQuery schema mismatches, insert errors, and Cloud Logging integration.</li>
                <li>03 / Engineered 6 new data connectors (Meta Ads, TikTok Ads, Instagram Insights, etc.), each paired with automated CI/CD to Cloud Run.</li>
                <li>04 / Built a Cloud Run monitoring job tracking execution health across all deployed connectors for proactive failure detection.</li>
              </ul>
            </div>

            <div className="pb-10 border-b rule">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">Japan Immersion Program</h3>
                <span className="text-[11px] uppercase tracking-wider accent">2025</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] mb-3" style={{ color: 'var(--faint)' }}>Smart &amp; Innovative Factory Expo · MIT-WPU &amp; Wheel Of Innovations</p>
              <p className="text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                Attended the Smart &amp; Innovative Factory Expo in Japan, exploring smart manufacturing, Industry 4.0 practices, and automation-driven efficiency shaping global industry.
              </p>
            </div>

            <div className="pb-10 border-b rule">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">CSI · MIT-WPU Chapter</h3>
                <span className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--faint)' }}>Design Team</span>
              </div>
              <p className="text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                Design Team Member at the Computer Society of India — MIT-WPU Chapter, pairing engineering with visual communication and creative direction.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">Education</h3>
                <span className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--faint)' }}>2020 — 2026</span>
              </div>
              <p className="text-[12.5px] leading-[1.7]" style={{ color: 'var(--muted)' }}>
                <strong style={{ color: 'var(--ink)' }}>MIT World Peace University (MIT-WPU)</strong> — B.Tech in Computer Science (Jun 2022 – Jul 2026) · CGPA <strong style={{ color: 'var(--ink)' }}>8.27 / 10.00</strong><br />
                <strong style={{ color: 'var(--ink)' }}>Podar International School</strong> — High School Diploma (Jul 2020)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <div className="p-6 sm:p-10 border-b rule">
            <div className="text-[11px] uppercase tracking-[0.14em] mb-7" style={{ color: 'var(--faint)' }}>Recognition &amp; Certs</div>
            <div className="space-y-4">
              {RECOGNITION.map((r, i) => (
                <div key={r.name} className={`flex items-baseline justify-between gap-4 ${i < RECOGNITION.length - 1 ? 'border-b rule pb-3.5' : ''}`}>
                  <div>
                    <div className="font-display font-bold text-base">{r.name}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{r.desc}</div>
                  </div>
                  <span className={`text-[10.5px] shrink-0 ${r.accent ? 'accent' : ''}`} style={r.accent ? undefined : { color: 'var(--faint)' }}>
                    {r.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10 flex-1">
            <div className="text-[11px] uppercase tracking-[0.14em] mb-5" style={{ color: 'var(--faint)' }}>Stack</div>
            <div className="space-y-3 text-[12px] leading-relaxed">
              <div><span className="uppercase text-[10px]" style={{ color: 'var(--faint)' }}>Lang — </span>Python, C/C++, JavaScript, SQL, HTML5, CSS3</div>
              <div><span className="uppercase text-[10px]" style={{ color: 'var(--faint)' }}>ML/Web — </span>PyTorch, React, Node.js</div>
              <div><span className="uppercase text-[10px]" style={{ color: 'var(--faint)' }}>Cloud — </span>GCP (Cloud Run, BigQuery), AWS (EC2, S3)</div>
              <div><span className="uppercase text-[10px]" style={{ color: 'var(--faint)' }}>DB — </span>MySQL, MongoDB Atlas</div>
              <div><span className="uppercase text-[10px]" style={{ color: 'var(--faint)' }}>Tools — </span>Git, GitHub, Arch Linux, Tableau, Adobe CC</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
