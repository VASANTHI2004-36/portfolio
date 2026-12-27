import { Cpu, Layers, Cloud, Terminal } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import type { SkillAccentKey } from '../three/PortfolioScene';

interface SkillsSectionProps {
  activeAccent: SkillAccentKey;
  onHoverSkillGroup: (key: SkillAccentKey) => void;
}

const ICONS = {
  'ai-data': Cpu,
  'web-backend': Layers,
  'cloud-tools': Cloud,
  languages: Terminal,
} as const;

export function SkillsSection({ activeAccent, onHoverSkillGroup }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative px-6 py-24 sm:px-10 lg:px-16"
      onMouseLeave={() => onHoverSkillGroup(null)}
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38bdf8]">
              02 / Technical Matrix
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Full-stack craft meets{' '}
              <span className="text-slate-400">applied retrieval AI.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Hover any domain below to shift and expand the live 3D vector constellation in the background.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {RESUME_DATA.skills.map((group) => {
            const Icon = ICONS[group.id as keyof typeof ICONS] ?? Cpu;
            const isActive = activeAccent === group.id;

            return (
              <div
                key={group.id}
                onMouseEnter={() => onHoverSkillGroup(group.id as SkillAccentKey)}
                onFocus={() => onHoverSkillGroup(group.id as SkillAccentKey)}
                tabIndex={0}
                className="reveal-item glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-7 focus:outline-none focus:ring-1 focus:ring-[#38bdf8]/60"
                style={{
                  borderColor: isActive ? `${group.accent}66` : undefined,
                }}
              >
                {/* Soft top highlight bar */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${group.accent}, transparent)`,
                  }}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]"
                      style={{ color: group.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                        {group.shortLabel}
                      </p>
                      <h3 className="text-xl font-semibold text-white">{group.category}</h3>
                    </div>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full opacity-70 transition-transform group-hover:scale-125"
                    style={{ backgroundColor: group.accent }}
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">{group.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-200 transition-colors group-hover:border-white/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
