import { Award, GraduationCap, Trophy, Globe } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

export function CredentialsSection() {
  return (
    <section id="credentials" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9a55f]">
            06 / Credentials &amp; Leadership
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Education, certifications &amp;{' '}
            <span className="text-slate-400">community impact.</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education column */}
          <div className="reveal-item glass-panel rounded-2xl p-7 lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#38bdf8]" />
              <h3 className="text-xl font-semibold text-white">Education</h3>
            </div>
            <div className="mt-6 space-y-5">
              {RESUME_DATA.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={`${idx > 0 ? 'border-t border-white/[0.07] pt-5' : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#d9a55f]">
                      {edu.period}
                    </p>
                    <p className="text-xs text-slate-400">{edu.location}</p>
                  </div>
                  <h4 className="mt-1.5 text-base font-medium text-white">{edu.degree}</h4>
                  <p className="mt-0.5 text-sm text-slate-400">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right stacked column */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Achievements & Leadership */}
            <div className="reveal-item glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-[#d9a55f]" />
                <h3 className="text-xl font-semibold text-white">Achievements &amp; Leadership</h3>
              </div>
              <div className="mt-5 space-y-4">
                {RESUME_DATA.achievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.07] bg-black/25 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      <span className="rounded-full border border-[#d9a55f]/35 bg-[#d9a55f]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#f3cb8f]">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications + Languages */}
            <div className="reveal-item glass-panel rounded-2xl p-7">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#2dd4bf]" />
                <h3 className="text-xl font-semibold text-white">Certifications</h3>
              </div>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {RESUME_DATA.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
                  >
                    <p className="text-xs font-medium text-white">{cert.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-400">{cert.issuer}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-4 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  <Globe className="h-3.5 w-3.5 text-[#38bdf8]" />
                  Languages:
                </span>
                {RESUME_DATA.languages.map((lang) => (
                  <span key={lang.name} className="rounded-full bg-white/[0.04] px-3 py-1">
                    <strong className="text-white">{lang.name}</strong>{' '}
                    <span className="text-slate-400">— {lang.proficiency}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
