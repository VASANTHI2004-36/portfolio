import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { PortfolioScene, type SkillAccentKey } from '../three/PortfolioScene';

export interface WebGLBackgroundHandle {
  setScrollProgress: (progress: number, velocity?: number) => void;
  setSkillAccent: (key: SkillAccentKey) => void;
  triggerPulse: (hexColor?: string) => void;
}

export const WebGLBackground = forwardRef<WebGLBackgroundHandle>(function WebGLBackground(_, ref) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<PortfolioScene | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    try {
      const scene = new PortfolioScene(el);
      sceneRef.current = scene;
      return () => {
        scene.dispose();
        sceneRef.current = null;
      };
    } catch {
      setFallbackMode(true);
    }
  }, []);

  useImperativeHandle(ref, () => ({
    setScrollProgress: (progress: number, velocity = 0) => {
      sceneRef.current?.setScrollProgress(progress, velocity);
    },
    setSkillAccent: (key: SkillAccentKey) => {
      sceneRef.current?.setSkillAccent(key);
    },
    triggerPulse: (hexColor = '#38bdf8') => {
      sceneRef.current?.triggerPulse(hexColor);
    },
  }));

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid & ambient depth gradient */}
      <div className="grid-overlay absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.09),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(217,165,95,0.08),transparent_45%)]" />

      {/* Three.js Canvas Mount */}
      {!fallbackMode ? (
        <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      ) : (
        <div className="absolute right-[12%] top-[22%] h-72 w-72 rounded-full bg-gradient-to-br from-[#d9a55f]/20 via-[#38bdf8]/15 to-transparent blur-3xl animate-pulse-slow" />
      )}

      {/* Vignette to preserve crisp text legibility everywhere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(7,8,11,0.52)_85%,rgba(7,8,11,0.82)_100%)]" />
    </div>
  );
});
