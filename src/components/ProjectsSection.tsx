import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight, Sparkles, GitBranch } from 'lucide-react';
import { RESUME_DATA, type ProjectItem } from '../data/resume';

interface ProjectsSectionProps {
  onAskAboutProject: (prompt: string, accent: string) => void;
}

function ProjectCard3D({
  project,
  onAskAboutProject,
}: {
  project: ProjectItem;
  onAskAboutProject: (prompt: string, accent: string) => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 768) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="reveal-item glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 transition-transform duration-200 ease-out will-change-transform sm:p-9"
    >
      {/* Ambient corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />

      <div className="relative grid gap-8 lg:grid-cols-12">
        {/* Left narrative column */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono text-xs font-semibold tracking-[0.2em]"
                style={{ color: project.accent }}
              >
                {project.index}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                {project.category}
              </span>
              {project.period && (
                <span className="font-mono text-[11px] text-slate-400">{project.period}</span>
              )}
            </div>

            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-1 text-sm font-medium" style={{ color: project.accent }}>
              {project.subtitle}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.summary}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300/95">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onAskAboutProject(
                  `Explain ${project.name} architecture, stack, and measurable benchmark outcomes.`,
                  project.accent
                )
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/15"
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: project.accent }} />
              <span>Query via RAG AI</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>View GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Right telemetry & architecture column */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/[0.08] bg-black/30 p-4 backdrop-blur-sm"
              >
                <p
                  className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: project.accent }}
                >
                  {m.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Pipeline / Architecture Nodes */}
          <div className="rounded-2xl border border-white/[0.08] bg-black/25 p-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              System Architecture Flow
            </p>
            <div className="flex flex-wrap gap-2">
              {project.architectureNodes.map((node, i) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200">
                    {node}
                  </span>
                  {i < project.architectureNodes.length - 1 && (
                    <span className="font-mono text-[10px] text-slate-500">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onAskAboutProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38bdf8]">
              04 / Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Built to be{' '}
              <span className="text-slate-400">benchmarked &amp; deployed.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Hover cards for subtle 3D perspective depth, or click any project’s RAG trigger to inspect grounded retrieval details.
          </p>
        </div>

        <div className="space-y-7">
          {RESUME_DATA.projects.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              onAskAboutProject={onAskAboutProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
