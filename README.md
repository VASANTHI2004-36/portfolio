# Vasanthi Arava — 3D Interactive Engineering Portfolio

A production-grade 3D portfolio built with **React 19**, **TypeScript**, **Three.js**, **Locomotive Scroll v5**, **Tailwind CSS v4**, and a live **citation-grounded Hybrid Search RAG AI assistant** inspired by Vasanthi's flagship project **SpecSense AI**.

## Highlights

- **Scroll-Choreographed 3D Scene (Three.js)**
  - Faceted obsidian inner core, geodesic wireframe shell, custom GLSL Fresnel atmospheric rim glow, three concentric gimbal rings, and a 96-node Fibonacci semantic vector constellation connected by dynamic filaments.
  - Reacts smoothly to **Locomotive Scroll progress & velocity**, mouse parallax, hovered skill domains, and **AI retrieval pulse waves**.
  - Respects `prefers-reduced-motion`, pauses when the tab is hidden, handles WebGL context loss gracefully, and disposes all GPU resources cleanly.
- **Smooth Editorial Motion (Locomotive Scroll v5)**
  - Lenis-powered inertia scrolling with live progress indicator, smooth section anchor jumps, and `data-scroll` / `IntersectionObserver` reveals.
- **Built-in Hybrid Search RAG AI (`src/lib/ragEngine.ts`)**
  - **Okapi BM25** lexical scoring + **character trigram cosine similarity** fused via **Reciprocal Rank Fusion (RRF, k = 60)**.
  - **Refusal Guardrail**: out-of-scope queries are refused with zero hallucination.
  - **Interactive Retrieval Trace**: inspect live BM25 scores, Cosine scores, RRF ranks, and latency (`ms`) per answer.
  - **Clickable Citations**: jump directly to the referenced section on the page via Locomotive Scroll.
  - **Recruiter JD Role-Fit Matcher**: compare any preset or pasted job description strictly against Vasanthi's resume skills and projects.
  - **Global Drawer (`⌘K` / `Ctrl+K`)** + dedicated **AI Lab** section.
- **Optional Live Gemini API Synthesis (`api/chat.ts`)**
  - Works 100% locally on any static host with zero API keys required.
  - When deployed to Vercel, set `GEMINI_API_KEY` in environment variables and toggle the optional `/api/chat` switch in the AI drawer to synthesize natural-language answers strictly grounded in the retrieved RRF chunks.
- **Downloadable Resume PDF**
  - Served from `public/Vasanthi_Arava_Resume_Updated.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run preview
```
