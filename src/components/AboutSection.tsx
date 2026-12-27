import { GraduationCap, ShieldCheck, Cpu, Code2 } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

export function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9a55f]">
              01 / Profile
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Engineering systems that stay{' '}
              <span className="bg-gradient-to-r from-[#d9a55f] to-[#7dd3fc] bg-clip-text text-transparent">
                fast, verifiable, and cloud-ready.
              </span>
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="glass-panel rounded-2xl p-7 sm:p-8">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {RESUME_DATA.profile.summary}
              </p>

              <div className="mt-7 grid gap-4 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                  <div>
                    <h3 className="text-sm font-medium text-white">Citation-Grounded AI</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Hybrid Okapi BM25 + vector cosine retrieval with deterministic refusal guardrails.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d9a55f]" />
                  <div>
                    <h3 className="text-sm font-medium text-white">Full-Stack Execution</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      React.js, FastAPI, RESTful APIs, JWT auth, SQLite, MySQL, and MongoDB Atlas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#2dd4bf]" />
                  <div>
                    <h3 className="text-sm font-medium text-white">IoT Specialization</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Domain focus connecting multi-page hardware datasheets with intelligent retrieval tools.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#c084fc]" />
                  <div>
                    <h3 className="text-sm font-medium text-white">GDG AI/ML Leadership</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Core Member driving a 100% peer cohort completion rate at Aditya University.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
