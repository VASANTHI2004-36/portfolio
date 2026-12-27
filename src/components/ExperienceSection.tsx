import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9a55f]">
              03 / Experience
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Production internships with{' '}
              <span className="text-slate-400">measurable gains.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Two hands-on engineering internships spanning cloud deployments, RESTful API throughput, and browser rendering performance.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-[#d9a55f]/50 before:via-[#38bdf8]/40 before:to-transparent md:before:block">
          {RESUME_DATA.experience.map((item, idx) => (
            <article
              key={item.id}
              className="reveal-item glass-panel glass-panel-hover relative rounded-2xl p-7 md:ml-14 md:p-8"
              data-scroll
              data-scroll-speed={idx === 0 ? '0.02' : '0.04'}
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[45px] top-10 hidden h-3 w-3 rounded-full border-2 border-[#07080b] md:block"
                style={{ backgroundColor: idx === 0 ? '#d9a55f' : '#38bdf8' }}
              />

              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-200">
                      <Briefcase className="h-3 w-3 text-[#d9a55f]" />
                      {item.company}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <MapPin className="h-3 w-3" />
                      {item.mode}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <Calendar className="h-3 w-3" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#99f6e4]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-300">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9a55f]/80" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
