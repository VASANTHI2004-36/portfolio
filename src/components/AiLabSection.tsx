import { useState, type FormEvent } from 'react';
import {
  Sparkles,
  Send,
  ShieldAlert,
  ShieldCheck,
  Database,
  Gauge,
  Target,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import {
  askPortfolioAI,
  analyzeRoleFit,
  ROLE_PRESETS,
  type RagResponse,
  type RoleFitResult,
} from '../lib/ragEngine';
import { RichText } from './RichText';

interface AiLabSectionProps {
  onPulse: (hexColor?: string) => void;
  onNavigate: (selector: string) => void;
}

const SAMPLE_QUERIES = [
  'Explain SpecSense AI benchmark results',
  'What is her AWS & cloud experience?',
  'Summarize her internships and measurable impact',
  'What is the weather in Tokyo right now?', // Demonstrates refusal guardrail!
];

export function AiLabSection({ onPulse, onNavigate }: AiLabSectionProps) {
  const [activeTab, setActiveTab] = useState<'rag' | 'fit'>('rag');

  // RAG Q&A State
  const [query, setQuery] = useState('Explain SpecSense AI benchmark results');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RagResponse | null>(null);
  const [showTrace, setShowTrace] = useState(true);

  // Role-Fit Analyzer State
  const [jdText, setJdText] = useState(ROLE_PRESETS[0].description);
  const [selectedPreset, setSelectedPreset] = useState(ROLE_PRESETS[0].label);
  const [fitResult, setFitResult] = useState<RoleFitResult>(() =>
    analyzeRoleFit(ROLE_PRESETS[0].description, ROLE_PRESETS[0].label)
  );

  const runRagQuery = async (inputQuery: string) => {
    const trimmed = inputQuery.trim();
    if (!trimmed) return;
    setLoading(true);
    setQuery(trimmed);
    const res = await askPortfolioAI(trimmed, { preferLiveApi: false });
    setResult(res);
    setLoading(false);
    onPulse(res.refused ? '#f59e0b' : '#38bdf8');
  };

  const handleRagSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runRagQuery(query);
  };

  const handlePresetSelect = (label: string, desc: string) => {
    setSelectedPreset(label);
    setJdText(desc);
    setFitResult(analyzeRoleFit(desc, label));
    onPulse('#d9a55f');
  };

  const handleFitAnalyze = () => {
    const analyzed = analyzeRoleFit(jdText, selectedPreset);
    setFitResult(analyzed);
    onPulse('#2dd4bf');
  };

  return (
    <section id="ai-lab" className="relative px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-item mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#2dd4bf]">
              05 / Live AI Lab · SpecSense Engine
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Try her{' '}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#2dd4bf] to-[#d9a55f] bg-clip-text text-transparent">
                Hybrid Search RAG
              </span>{' '}
              live.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Modeled directly after <strong className="text-slate-200">SpecSense AI</strong>: Okapi BM25 lexical scoring fused with character n-gram vector cosine similarity via Reciprocal Rank Fusion (RRF), strict source citations, and an out-of-scope refusal guardrail running right in your browser.
            </p>
          </div>

          {/* Mode switcher */}
          <div className="inline-flex rounded-full border border-white/10 bg-[#0b0e15]/80 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setActiveTab('rag')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                activeTab === 'rag'
                  ? 'bg-[#38bdf8]/20 text-white shadow-inner ring-1 ring-[#38bdf8]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span>Hybrid RAG Q&amp;A</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fit')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                activeTab === 'fit'
                  ? 'bg-[#d9a55f]/20 text-white shadow-inner ring-1 ring-[#d9a55f]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Target className="h-3.5 w-3.5 text-[#d9a55f]" />
              <span>JD Role-Fit Matcher</span>
            </button>
          </div>
        </div>

        <div className="reveal-item glass-panel overflow-hidden rounded-3xl">
          {/* Terminal-style header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-black/30 px-6 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
                {activeTab === 'rag'
                  ? 'engine: okapi-bm25 + cosine-rrf (k=60) · local static index (15 chunks)'
                  : 'analyzer: resume-grounded skill & project matcher'}
              </span>
            </div>
            {activeTab === 'rag' && (
              <button
                type="button"
                onClick={() => setShowTrace((p) => !p)}
                className="font-mono text-[11px] text-[#7dd3fc] hover:text-white"
              >
                {showTrace ? 'Hide Retrieval Trace' : 'Show Retrieval Trace'}
              </button>
            )}
          </div>

          {activeTab === 'rag' ? (
            <div className="grid gap-0 lg:grid-cols-12">
              {/* Query & Synthesized Answer */}
              <div className="p-6 sm:p-8 lg:col-span-7">
                <form onSubmit={handleRagSubmit} className="relative flex gap-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask anything about Vasanthi’s resume — or test an off-topic question..."
                    aria-label="Ask the portfolio RAG AI"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38bdf8]/70"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#f1f5f9] px-4 py-3 text-xs font-semibold text-[#07080b] transition-colors hover:bg-white disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Run Query</span>
                  </button>
                </form>

                {/* Quick sample prompts */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {SAMPLE_QUERIES.map((prompt) => {
                    const isRefusalTest = prompt.includes('weather');
                    return (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void runRagQuery(prompt)}
                        className={`rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
                          isRefusalTest
                            ? 'border-amber-400/25 bg-amber-400/5 text-amber-200 hover:border-amber-400/50 hover:bg-amber-400/15'
                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#38bdf8]/40 hover:text-white'
                        }`}
                      >
                        {isRefusalTest ? 'Guardrail test: ' : ''}
                        {prompt}
                      </button>
                    );
                  })}
                </div>

                {/* Output panel */}
                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-black/35 p-5 sm:p-6">
                  {!result ? (
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-sm font-medium text-white">Ready to run hybrid retrieval</p>
                        <p className="mt-1 text-xs text-slate-400">
                          Click “Run Query” or try a prompt pill above — including the amber guardrail test to watch out-of-scope refusal in action.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void runRagQuery(query)}
                        className="shrink-0 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-4 py-2 text-xs font-medium text-[#bae6fd] hover:bg-[#38bdf8]/25"
                      >
                        Run Benchmark Query
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                        <div className="flex items-center gap-2">
                          {result.refused ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-300">
                              <ShieldAlert className="h-3 w-3" />
                              Refusal Guardrail
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/40 bg-[#2dd4bf]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#99f6e4]">
                              <ShieldCheck className="h-3 w-3" />
                              Grounded Answer · {Math.round(result.confidence * 100)}% conf.
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          <Gauge className="h-3.5 w-3.5 text-[#38bdf8]" />
                          {result.latencyMs} ms
                        </span>
                      </div>

                      <RichText
                        text={result.answer}
                        onCitationClick={(idx) => {
                          const target = result.hits[idx]?.chunk.sectionId;
                          if (target) onNavigate(`#${target}`);
                        }}
                      />

                      {!result.refused && result.hits.length > 0 && (
                        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            Citations:
                          </span>
                          {result.hits.map((hit, i) => (
                            <button
                              key={hit.chunk.id}
                              type="button"
                              onClick={() => onNavigate(`#${hit.chunk.sectionId}`)}
                              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200 transition-colors hover:border-[#38bdf8]/50 hover:text-white"
                            >
                              <span className="font-mono text-[#7dd3fc]">[{i + 1}]</span>
                              <span>{hit.chunk.section}</span>
                              <ArrowUpRight className="h-3 w-3 text-slate-400" />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Right Retrieval Trace Inspector */}
              <div className="border-t border-white/[0.08] bg-black/20 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-[#38bdf8]" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-slate-200">
                    Hybrid Retrieval Trace
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Live score breakdown showing how Okapi BM25 lexical ranks and trigram cosine similarity combine via Reciprocal Rank Fusion.
                </p>

                {!showTrace ? (
                  <p className="mt-6 rounded-xl border border-dashed border-white/10 p-4 text-xs text-slate-500">
                    Retrieval trace hidden. Toggle “Show Retrieval Trace” in the bar above to inspect scores.
                  </p>
                ) : !result ? (
                  <div className="mt-6 space-y-3">
                    {['BM25 Lexical Scoring', 'Trigram Vector Cosine', 'RRF Rank Fusion (k=60)'].map((step, i) => (
                      <div key={step} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                        <p className="font-mono text-[10px] text-[#38bdf8]">STAGE 0{i + 1}</p>
                        <p className="mt-0.5 text-xs font-medium text-slate-200">{step}</p>
                      </div>
                    ))}
                  </div>
                ) : result.hits.length === 0 ? (
                  <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4 text-xs leading-relaxed text-amber-200">
                    Zero chunks passed the confidence threshold for this query. Per SpecSense AI’s refusal guardrail, the assistant refused to hallucinate.
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {result.hits.map((hit, i) => (
                      <div
                        key={hit.chunk.id}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-colors hover:border-[#38bdf8]/40"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] text-[#7dd3fc]">
                              [{i + 1}] {hit.chunk.section}
                            </span>
                            <p className="text-xs font-medium text-white">{hit.chunk.title}</p>
                          </div>
                          <span className="rounded bg-[#38bdf8]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#bae6fd]">
                            RRF {hit.rrfScore.toFixed(4)}
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono text-[10px] text-slate-400">
                          <div className="rounded bg-black/35 px-2 py-1">
                            BM25: <span className="text-slate-200">{hit.bm25Score}</span>{' '}
                            {hit.bm25Rank && <span className="text-[#d9a55f]">#{hit.bm25Rank}</span>}
                          </div>
                          <div className="rounded bg-black/35 px-2 py-1">
                            Cosine: <span className="text-slate-200">{hit.cosineScore}</span>{' '}
                            {hit.cosineRank && <span className="text-[#2dd4bf]">#{hit.cosineRank}</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Recruiter JD Role-Fit Matcher Tab */
            <div className="grid gap-0 lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9a55f]">
                  Pick a role or paste a Job Description
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ROLE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handlePresetSelect(preset.label, preset.description)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                        selectedPreset === preset.label
                          ? 'border-[#d9a55f]/70 bg-[#d9a55f]/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <textarea
                  value={jdText}
                  onChange={(e) => {
                    setSelectedPreset('Custom Job Description');
                    setJdText(e.target.value);
                  }}
                  rows={6}
                  aria-label="Paste a job description to compare against Vasanthi's resume"
                  className="mt-4 w-full rounded-xl border border-white/15 bg-black/40 p-4 text-sm leading-relaxed text-slate-100 placeholder-slate-500 outline-none focus:border-[#d9a55f]/70"
                  placeholder="Paste requirements such as Python, FastAPI, React, AWS S3, Docker, RAG..."
                />

                <button
                  type="button"
                  onClick={handleFitAnalyze}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#d9a55f] px-5 py-2.5 text-xs font-semibold text-[#07080b] transition-colors hover:bg-[#e5b879]"
                >
                  <Target className="h-3.5 w-3.5" />
                  <span>Analyze Role Fit</span>
                </button>
              </div>

              <div className="border-t border-white/[0.08] bg-black/25 p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Estimated Resume Alignment
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{fitResult.roleLabel}</h3>
                  </div>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#2dd4bf]/40 bg-[#2dd4bf]/10 font-display text-2xl font-bold text-[#99f6e4]">
                    {fitResult.score}%
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{fitResult.summary}</p>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#2dd4bf]">
                    Verified Matching Skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {fitResult.matchedSkills.length > 0 ? (
                      fitResult.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-2.5 py-1 text-[11px] text-[#ccfbf1]"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500">No cataloged skills detected yet.</span>
                    )}
                  </div>
                </div>

                {fitResult.missingOrUnlisted.length > 0 && (
                  <div className="mt-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                      Not Explicitly Listed on Resume (Honest Check)
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {fitResult.missingOrUnlisted.map((gap) => (
                        <span
                          key={gap}
                          className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] text-amber-200"
                        >
                          <AlertCircle className="h-3 w-3" />
                          {gap}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Top Evidence Projects
                  </p>
                  <div className="mt-2 space-y-2">
                    {fitResult.relevantProjects.map((proj) => (
                      <div
                        key={proj.name}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
                      >
                        <p className="text-xs font-medium text-white">{proj.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-[#7dd3fc]">{proj.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
