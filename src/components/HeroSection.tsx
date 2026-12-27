import { ArrowDownRight, Download, Github, Linkedin, Sparkles, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

interface HeroSectionProps {
  onNavigate: (selector: string) => void;
  onOpenAI: (seedPrompt?: string) => void;
}

export function HeroSection({ onNavigate, onOpenAI }: HeroSectionProps) {
  const { profile, stats } = RESUME_DATA;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between px-6 pb-14 pt-32 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <div className="max-w-2xl" data-scroll data-scroll-speed="0.06">
          {/* Status badge */}
          <div className="mb-7 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-[#0d111a]/70 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2dd4bf] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2dd4bf]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200">
              B.Tech CSE · IoT ’{profile.graduationYear.slice(2)}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3 w-3 text-[#d9a55f]" />
              {profile.location}
            </span>
          </div>

          {/* Editorial Title */}
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[5.2rem]">
            {profile.firstName}{' '}
            <span className="bg-gradient-to-r from-[#f8e3be] via-[#d9a55f] to-[#7dd3fc] bg-clip-text text-transparent">
              {profile.lastName}
            </span>
          </h1>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-[#93c5fd] sm:text-sm">
            {profile.title}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-lg">
            {profile.tagline}
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('#projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#f1f5f9] px-6 py-3 text-sm font-medium text-[#07080b] transition-all hover:bg-white hover:shadow-[0_0_32px_rgba(217,165,95,0.32)]"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenAI('Why hire Vasanthi for AI or Full-Stack roles?')}
              className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-6 py-3 text-sm font-medium text-[#e0f2fe] backdrop-blur-md transition-all hover:border-[#38bdf8]/75 hover:bg-[#38bdf8]/20"
            >
              <Sparkles className="h-4 w-4 text-[#38bdf8]" />
              <span>Ask Vasanthi AI</span>
            </button>

            <a
              href={profile.resumePdfPath}
              download="Vasanthi_Arava_Resume_Updated.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4 text-[#d9a55f]" />
              <span>CV PDF</span>
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-5 text-xs text-slate-400">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span className="font-mono">VASANTHI2004-36</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span className="font-mono">in/vasanthi-arava</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom KPI Strip */}
      <div
        className="mx-auto mt-14 w-full max-w-6xl"
        data-scroll
        data-scroll-speed="0.03"
      >
        <div className="glass-panel grid grid-cols-2 divide-x divide-y divide-white/[0.07] overflow-hidden rounded-2xl lg:grid-cols-4 lg:divide-y-0">
          {stats.map((item) => (
            <div key={item.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d9a55f]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
