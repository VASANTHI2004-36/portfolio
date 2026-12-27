import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  X,
  Sparkles,
  Send,
  ShieldCheck,
  ShieldAlert,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { askPortfolioAI, type RagResponse } from '../lib/ragEngine';
import { RichText } from './RichText';

interface AiAssistantDrawerProps {
  open: boolean;
  seedPrompt: string | null;
  onClearSeed: () => void;
  onClose: () => void;
  onNavigate: (selector: string) => void;
  onPulse: (hexColor?: string) => void;
}

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  meta?: RagResponse;
}

const STARTER_PROMPTS = [
  'Why hire Vasanthi for AI or Full-Stack roles?',
  'Explain SpecSense AI benchmark results',
  'What is her AWS & cloud experience?',
  'List certifications and HackerRank ratings',
  'How can I contact Vasanthi?',
];

export function AiAssistantDrawer({
  open,
  seedPrompt,
  onClearSeed,
  onClose,
  onNavigate,
  onPulse,
}: AiAssistantDrawerProps) {
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [useLiveApi, setUseLiveApi] = useState(false);
  const [expandedTraceId, setExpandedTraceId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi — I’m **Vasanthi’s citation-grounded AI assistant**, powered by a live Hybrid Search RAG engine (**Okapi BM25 + cosine via RRF**) strictly grounded in her resume. Ask about her projects, internships, stack, metrics, or try an off-topic question to test the refusal guardrail.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const sendMessage = async (raw: string) => {
    const query = raw.trim();
    if (!query || busy) return;

    const userMsg: ChatTurn = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setBusy(true);

    const rag = await askPortfolioAI(query, { preferLiveApi: useLiveApi });
    const botMsg: ChatTurn = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: rag.answer,
      meta: rag,
    };

    setMessages((prev) => [...prev, botMsg]);
    setBusy(false);
    onPulse(rag.refused ? '#f59e0b' : '#38bdf8');
  };

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    if (open && seedPrompt) {
      void sendMessage(seedPrompt);
      onClearSeed();
    }
  }, [open, seedPrompt]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([messages[0]]);
    setExpandedTraceId(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Ask Vasanthi AI Assistant"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#080b11]/95 shadow-2xl backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#38bdf8]/40 bg-[#38bdf8]/12">
              <Sparkles className="h-4 w-4 text-[#38bdf8]" />
            </span>
            <div>
              <h2 className="font-display text-base font-semibold text-white">Ask Vasanthi AI</h2>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                BM25 + RRF Hybrid RAG · {useLiveApi ? 'API + Fallback' : 'Local Zero-Latency'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:bg-white/[0.06] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Assistant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-[#d9a55f]/30 bg-[#d9a55f]/12 px-4 py-2.5 text-sm text-white">
                    {msg.text}
                  </div>
                </div>
              );
            }

            const traceOpen = expandedTraceId === msg.id;

            return (
              <div key={msg.id} className="space-y-2">
                <div className="rounded-2xl rounded-bl-sm border border-white/[0.08] bg-white/[0.03] px-4 py-3.5">
                  {msg.meta && (
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
                      {msg.meta.refused ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                          <ShieldAlert className="h-3 w-3" />
                          Refusal Guardrail
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#99f6e4]">
                          <ShieldCheck className="h-3 w-3" />
                          {msg.meta.mode === 'gemini-rag' ? 'Gemini RAG' : 'Local RAG'} ·{' '}
                          {Math.round(msg.meta.confidence * 100)}%
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-slate-400">
                        {msg.meta.latencyMs} ms
                      </span>
                    </div>
                  )}

                  <RichText
                    text={msg.text}
                    onCitationClick={(idx) => {
                      const target = msg.meta?.hits[idx]?.chunk.sectionId;
                      if (target) {
                        onClose();
                        onNavigate(`#${target}`);
                      }
                    }}
                  />

                  {msg.meta && msg.meta.hits.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {msg.meta.hits.map((hit, idx) => (
                          <button
                            key={hit.chunk.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onNavigate(`#${hit.chunk.sectionId}`);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300 hover:border-[#38bdf8]/40 hover:text-white"
                          >
                            <span className="font-mono text-[#7dd3fc]">[{idx + 1}]</span>
                            <span>{hit.chunk.section}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedTraceId(traceOpen ? null : msg.id)}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#7dd3fc] hover:text-white"
                      >
                        <span>Trace</span>
                        {traceOpen ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  )}

                  {traceOpen && msg.meta && (
                    <div className="mt-2.5 space-y-1.5 rounded-xl border border-white/[0.06] bg-black/35 p-3 font-mono text-[10px] text-slate-400">
                      {msg.meta.hits.map((h) => (
                        <div key={h.chunk.id} className="flex items-center justify-between gap-2">
                          <span className="truncate text-slate-200">{h.chunk.title}</span>
                          <span className="shrink-0 text-[#7dd3fc]">
                            BM25 {h.bm25Score} · Cos {h.cosineScore} · RRF {h.rrfScore.toFixed(4)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {busy && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-slate-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#38bdf8]" />
              <span>Running Okapi BM25 + Cosine RRF retrieval...</span>
            </div>
          )}

          {/* Starter suggestions */}
          {messages.length <= 1 && (
            <div className="space-y-2 pt-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Suggested Queries
              </p>
              <div className="flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => void sendMessage(p)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-slate-300 transition-colors hover:border-[#38bdf8]/40 hover:bg-[#38bdf8]/10 hover:text-white"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer input */}
        <div className="border-t border-white/[0.08] bg-black/30 p-4">
          <div className="mb-2.5 flex items-center justify-between text-[11px] text-slate-400">
            <label className="inline-flex cursor-pointer items-center gap-2 select-none">
              <input
                type="checkbox"
                checked={useLiveApi}
                onChange={(e) => setUseLiveApi(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#38bdf8]"
              />
              <span>Try live /api/chat LLM synthesis when deployed</span>
            </label>
            <span className="font-mono text-[10px] text-slate-500">Esc to close</span>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, AWS, or test guardrails..."
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#38bdf8]/70"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5f9] text-[#07080b] transition-colors hover:bg-white disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
