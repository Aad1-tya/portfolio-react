import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  ['all', 'All'],
  ['ai', 'AI / ML'],
  ['data', 'Data / Cloud'],
  ['security', 'Security'],
];

export default function WorkSection({ onOpenProject }) {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(PROJECTS[0].id);

  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const poster = visible.find((p) => p.id === activeId) || visible[0];

  return (
    <section id="work" className="border-b rule">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] border-b lg:border-b-0 lg:border-r rule p-6 sm:p-10 flex flex-col justify-between" style={{ background: 'var(--surface)' }}>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--faint)' }}>
            <span>Selected Work</span>
            <span>{poster.year}</span>
          </div>

          <div className="my-10 lg:my-0">
            <div className="font-display font-extrabold leading-none tracking-[-0.06em] text-[clamp(5rem,13vw,10.5rem)] accent">
              {poster.index}
            </div>
            <h2 className="font-serif italic text-4xl sm:text-5xl leading-[0.98] mt-1">{poster.title}</h2>
            <p className="mt-4 inline-block border rule px-3 py-1 text-[11px] uppercase tracking-[0.1em]">{poster.metric}</p>
          </div>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--muted)' }}>
            <span>{poster.stack}</span>
            <button type="button" onClick={() => onOpenProject(poster)} className="underline underline-offset-4 hover:text-[#ff4d00]">
              Inspect →
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="px-6 sm:px-10 py-6 border-b rule flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--faint)' }}>Filter /</span>
            <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.1em]">
              {FILTERS.map(([key, label]) => {
                const isActive = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className="px-3 py-1 border rule transition-colors"
                    style={{
                      background: isActive ? 'var(--ink)' : 'transparent',
                      color: isActive ? 'var(--bg)' : 'var(--muted)',
                      borderColor: isActive ? 'var(--ink)' : 'var(--line)',
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1">
            {visible.map((p) => (
              <button
                key={p.id}
                type="button"
                data-cursor="OPEN"
                onMouseEnter={() => setActiveId(p.id)}
                onClick={() => onOpenProject(p)}
                className={`project-row ${poster.id === p.id ? 'is-active' : ''} w-full px-6 sm:px-10 py-10 text-left flex flex-col gap-3 cursor-pointer`}
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em]" style={{ color: 'var(--faint)' }}>
                  <span>{p.index} / {p.period}</span>
                  <span className="row-arrow text-base transition-transform duration-200">↗</span>
                </div>
                <h3 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.98]">{p.title}</h3>
                <p className="text-[12.5px] leading-relaxed max-w-lg" style={{ color: 'var(--muted)' }}>{p.subtitle}</p>
                <div className="pt-1 text-[10.5px] uppercase tracking-[0.1em] accent">{p.metric}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
