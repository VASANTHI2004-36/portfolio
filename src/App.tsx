import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { WebGLBackground, type WebGLBackgroundHandle } from './components/WebGLBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AiLabSection } from './components/AiLabSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useLocomotiveScroll } from './hooks/useLocomotiveScroll';
import type { SkillAccentKey } from './three/PortfolioScene';

function PortfolioApp() {
  const webglRef = useRef<WebGLBackgroundHandle | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSkillAccent, setActiveSkillAccent] = useState<SkillAccentKey>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [seedPrompt, setSeedPrompt] = useState<string | null>(null);

  const handleScroll = useCallback((progress: number, _scrollY: number, velocity: number) => {
    setScrollProgress(progress);
    webglRef.current?.setScrollProgress(progress, velocity);
  }, []);

  const { scrollTo } = useLocomotiveScroll({ onScroll: handleScroll });

  const handleHoverSkillGroup = useCallback((key: SkillAccentKey) => {
    setActiveSkillAccent(key);
    webglRef.current?.setSkillAccent(key);
  }, []);

  const handlePulse = useCallback((hexColor = '#38bdf8') => {
    webglRef.current?.triggerPulse(hexColor);
  }, []);

  const handleOpenAI = useCallback((prompt?: string, accent = '#38bdf8') => {
    if (prompt) setSeedPrompt(prompt);
    setAiOpen(true);
    webglRef.current?.triggerPulse(accent);
  }, []);

  // Global Cmd/Ctrl + K shortcut for AI assistant
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAiOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07080b] text-[#e8ecf4]">
      {/* Fixed 3D Three.js Universe */}
      <WebGLBackground ref={webglRef} />

      {/* Top Glass Navigation */}
      <Navbar
        scrollProgress={scrollProgress}
        onNavigate={scrollTo}
        onOpenAI={() => handleOpenAI()}
      />

      {/* Main Scrollable Content (Locomotive Scroll v5 smooth container) */}
      <main className="relative z-10" data-scroll-container>
        <HeroSection onNavigate={scrollTo} onOpenAI={(p) => handleOpenAI(p)} />
        <AboutSection />
        <SkillsSection
          activeAccent={activeSkillAccent}
          onHoverSkillGroup={handleHoverSkillGroup}
        />
        <ExperienceSection />
        <ProjectsSection onAskAboutProject={(prompt, accent) => handleOpenAI(prompt, accent)} />
        <AiLabSection onPulse={handlePulse} onNavigate={scrollTo} />
        <CredentialsSection />
        <ContactSection onNavigate={scrollTo} onOpenAI={() => handleOpenAI()} />
      </main>

      {/* Floating AI Assistant Orb */}
      {!aiOpen && (
        <button
          type="button"
          onClick={() => handleOpenAI()}
          aria-label="Open Vasanthi AI Assistant"
          className="group fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/45 bg-[#090d16]/85 px-4 py-3 text-xs font-medium text-[#e0f2fe] shadow-[0_12px_40px_-10px_rgba(56,189,248,0.45)] backdrop-blur-xl transition-all hover:scale-105 hover:border-[#38bdf8] hover:bg-[#0c1624]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]" />
          </span>
          <Sparkles className="h-4 w-4 text-[#38bdf8]" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      )}

      {/* Slide-over Citation-Grounded RAG Assistant */}
      <AiAssistantDrawer
        open={aiOpen}
        seedPrompt={seedPrompt}
        onClearSeed={() => setSeedPrompt(null)}
        onClose={() => setAiOpen(false)}
        onNavigate={scrollTo}
        onPulse={handlePulse}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioApp />
    </ErrorBoundary>
  );
}
