import { useEffect, useState } from 'react';
import { Sparkles, Download, Menu, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

interface NavbarProps {
  scrollProgress: number;
  onNavigate: (selector: string) => void;
  onOpenAI: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'Credentials', href: '#credentials' },
];

export function Navbar({ scrollProgress, onNavigate, onOpenAI }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setScrolled(scrollProgress > 0.02);
  }, [scrollProgress]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Live scroll progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-[#d9a55f] via-[#38bdf8] to-[#2dd4bf] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <nav
        aria-label="Primary"
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'mx-4 border border-white/10 bg-[#090c12]/80 shadow-[0_18px_48px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:mx-auto'
            : 'mx-4 border border-white/[0.06] bg-[#090c12]/45 backdrop-blur-md lg:mx-auto'
        }`}
      >
        <button
          type="button"
          onClick={() => onNavigate('#top')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d9a55f]/40 bg-[#d9a55f]/10 font-mono text-xs font-semibold text-[#f3cb8f] transition-transform group-hover:scale-105">
            VA
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-white sm:inline">
            Vasanthi Arava
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={RESUME_DATA.profile.resumePdfPath}
            download="Vasanthi_Arava_Resume_Updated.pdf"
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#d9a55f]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenAI}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-3.5 py-1.5 text-xs font-medium text-[#bae6fd] transition-all hover:border-[#38bdf8]/70 hover:bg-[#38bdf8]/20 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>Ask AI</span>
            <kbd className="hidden rounded border border-white/15 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 lg:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-200 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-[#090c12]/95 p-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(link.href)}
                  className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={RESUME_DATA.profile.resumePdfPath}
                download="Vasanthi_Arava_Resume_Updated.pdf"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-sm font-medium text-white"
              >
                <Download className="h-4 w-4 text-[#d9a55f]" />
                <span>Download Resume PDF</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
