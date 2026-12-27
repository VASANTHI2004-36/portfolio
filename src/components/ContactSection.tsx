import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Download, Copy, Check, ArrowUp, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

interface ContactSectionProps {
  onNavigate: (selector: string) => void;
  onOpenAI: () => void;
}

export function ContactSection({ onNavigate, onOpenAI }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const { profile } = RESUME_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored cleanly
    }
  };

  return (
    <footer id="contact" className="relative px-6 pb-16 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-[#38bdf8]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#d9a55f]/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2dd4bf]">
                07 / Let’s Build Together
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                Ready for your next{' '}
                <span className="bg-gradient-to-r from-[#f8e3be] via-[#d9a55f] to-[#38bdf8] bg-clip-text text-transparent">
                  engineering hire.
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                {profile.availability}. Reach out directly for Full-Stack, Backend, Cloud, or Applied AI/RAG roles in Bengaluru or remote teams.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f1f5f9] px-6 py-3 text-sm font-medium text-[#07080b] transition-colors hover:bg-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2dd4bf]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#d9a55f]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenAI}
                  className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-5 py-3 text-sm font-medium text-[#bae6fd] transition-colors hover:bg-[#38bdf8]/20"
                >
                  <Sparkles className="h-4 w-4 text-[#38bdf8]" />
                  <span>Ask AI</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#d9a55f]" />
                <span className="font-mono text-xs">{profile.phone}</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-[#38bdf8]" />
                <span className="font-mono text-xs">{profile.linkedin}</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-200" />
                <span className="font-mono text-xs">{profile.github}</span>
              </a>
              <a
                href={profile.resumePdfPath}
                download="Vasanthi_Arava_Resume_Updated.pdf"
                className="inline-flex items-center gap-2.5 text-[#f3cb8f] transition-colors hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span className="font-mono text-xs">Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {profile.name} · Engineered with Three.js, Locomotive Scroll &amp; Hybrid Search RAG.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('#top')}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
