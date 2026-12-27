import { RESUME_DATA } from '../data/resume';

export interface KnowledgeChunk {
  id: string;
  section: string;
  sectionId: string;
  title: string;
  text: string;
  keywords: string[];
}

export interface RetrievalHit {
  chunk: KnowledgeChunk;
  bm25Score: number;
  cosineScore: number;
  bm25Rank: number | null;
  cosineRank: number | null;
  rrfScore: number;
}

export interface RagResponse {
  query: string;
  answer: string;
  mode: 'local-rag' | 'gemini-rag';
  refused: boolean;
  confidence: number;
  latencyMs: number;
  hits: RetrievalHit[];
  suggestions: string[];
}

export interface RoleFitResult {
  roleLabel: string;
  score: number;
  matchedSkills: string[];
  relevantProjects: Array<{ name: string; reason: string }>;
  missingOrUnlisted: string[];
  summary: string;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'into',
  'about', 'and', 'or', 'but', 'if', 'then', 'than', 'that', 'this', 'these',
  'those', 'it', 'its', 'she', 'her', 'hers', 'he', 'him', 'his', 'they',
  'their', 'you', 'your', 'me', 'my', 'i', 'we', 'our', 'do', 'does', 'did',
  'has', 'have', 'had', 'can', 'could', 'will', 'would', 'should', 'what',
  'which', 'who', 'whom', 'where', 'when', 'why', 'how', 'tell', 'show',
  'give', 'list', 'please', 'explain', 'describe', 'any', 'some', 'more',
  'most', 'also', 'very', 'just', 'like', 'know', 'done', 'made', 'using',
  'use', 'used', 'does', 'did', 'vasanthi', 'arava',
]);

function normalizeToken(token: string): string {
  const lower = token.toLowerCase();
  const aliases: Record<string, string> = {
    rag: 'rag',
    llm: 'rag',
    ai: 'ai',
    ml: 'ml',
    js: 'javascript',
    reactjs: 'react',
    'react.js': 'react',
    frontend: 'frontend',
    'front-end': 'frontend',
    backend: 'backend',
    'back-end': 'backend',
    fullstack: 'fullstack',
    'full-stack': 'fullstack',
    apis: 'api',
    restful: 'rest',
    databases: 'database',
    db: 'database',
    dbs: 'database',
    aws: 'aws',
    s3: 's3',
    elastic: 'elastic',
    beanstalk: 'beanstalk',
    cv: 'opencv',
    vision: 'vision',
    deepfakes: 'deepfake',
    projects: 'project',
    internships: 'internship',
    intern: 'internship',
    experiences: 'experience',
    skills: 'skill',
    certifications: 'certification',
    certificates: 'certification',
    certified: 'certification',
    achievements: 'achievement',
    awards: 'achievement',
    stars: 'star',
    graduated: 'graduate',
    graduation: 'graduate',
    degree: 'education',
    college: 'education',
    university: 'education',
    study: 'education',
    email: 'contact',
    phone: 'contact',
    number: 'contact',
    reach: 'contact',
    hire: 'hire',
    hiring: 'hire',
    recruiter: 'hire',
    languages: 'language',
    speak: 'language',
    speaks: 'language',
    telugu: 'telugu',
    english: 'english',
    deployed: 'deploy',
    deployment: 'deploy',
    deployments: 'deploy',
    benchmarks: 'benchmark',
    metrics: 'metric',
    latency: 'latency',
    speed: 'performance',
    fast: 'performance',
    leader: 'leadership',
    led: 'leadership',
  };
  return aliases[lower] ?? lower;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#@-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
    .map(normalizeToken);
}

function buildCharTrigrams(text: string): Map<string, number> {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const map = new Map<string, number>();
  if (cleaned.length < 3) return map;
  for (let i = 0; i <= cleaned.length - 3; i++) {
    const tri = cleaned.slice(i, i + 3);
    map.set(tri, (map.get(tri) ?? 0) + 1);
  }
  return map;
}

// Build citation-grounded chunks strictly from Vasanthi_Arava_Resume_Updated.pdf
export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'summary',
    section: 'Overview',
    sectionId: 'about',
    title: 'Professional Summary',
    text: RESUME_DATA.profile.summary,
    keywords: ['summary', 'profile', 'overview', 'about', 'background', 'iot', '2026', 'graduate', 'bengaluru', 'hire', 'role', 'engineer'],
  },
  {
    id: 'contact',
    section: 'Contact',
    sectionId: 'contact',
    title: 'Contact & Profiles',
    text: `Location: ${RESUME_DATA.profile.location}. Phone: ${RESUME_DATA.profile.phone}. Email: ${RESUME_DATA.profile.email}. LinkedIn: ${RESUME_DATA.profile.linkedin}. GitHub: ${RESUME_DATA.profile.github}.`,
    keywords: ['contact', 'email', 'phone', 'linkedin', 'github', 'location', 'bengaluru', 'india', 'hire', 'reach', 'call', 'mail', 'social'],
  },
  {
    id: 'skills-languages',
    section: 'Technical Skills',
    sectionId: 'skills',
    title: 'Languages & Core CS',
    text: 'Languages: Java, Python, JavaScript, SQL. Core Concepts: OOP, Data Structures & Algorithms, DBMS, SDLC.',
    keywords: ['skill', 'language', 'java', 'python', 'javascript', 'sql', 'oop', 'dsa', 'algorithms', 'dbms', 'sdlc', 'programming', 'coding'],
  },
  {
    id: 'skills-web',
    section: 'Technical Skills',
    sectionId: 'skills',
    title: 'Web & Backend',
    text: 'Web & Backend technologies: HTML5, CSS3, React.js, FastAPI, Bootstrap, EJS, REST APIs.',
    keywords: ['skill', 'web', 'backend', 'frontend', 'html', 'css', 'react', 'fastapi', 'bootstrap', 'ejs', 'rest', 'api', 'fullstack', 'stack'],
  },
  {
    id: 'skills-ai-db',
    section: 'Technical Skills',
    sectionId: 'skills',
    title: 'AI & Databases',
    text: 'AI & Databases: RAG (Hybrid Search, BM25, RRF), OpenCV, MySQL, SQLite, MongoDB Atlas.',
    keywords: ['skill', 'ai', 'rag', 'bm25', 'rrf', 'hybrid', 'search', 'opencv', 'computer', 'vision', 'mysql', 'sqlite', 'mongodb', 'atlas', 'database', 'vector'],
  },
  {
    id: 'skills-cloud',
    section: 'Technical Skills',
    sectionId: 'skills',
    title: 'Cloud & Tools',
    text: 'Cloud & Tools: AWS Cloud, AWS Elastic Beanstalk, AWS S3, JWT authentication, Git, GitHub, VS Code.',
    keywords: ['skill', 'cloud', 'aws', 's3', 'elastic', 'beanstalk', 'jwt', 'auth', 'authentication', 'git', 'github', 'vscode', 'tools', 'deploy'],
  },
  {
    id: 'exp-apssdc',
    section: 'Experience',
    sectionId: 'experience',
    title: 'APSSDC — Full Stack Development Trainee',
    text: 'APSSDC (04/2025 – 06/2025, Remote) Full Stack Development Trainee: Deployed a full-stack web application on AWS Elastic Beanstalk, improving scalability and reducing deployment time by 30%. Integrated RESTful APIs and MongoDB Atlas for cloud data persistence, increasing throughput by 25%. Designed a mobile-first responsive UI using Bootstrap and EJS under MVC architecture, improving cross-device accessibility by 40%.',
    keywords: ['experience', 'internship', 'apssdc', 'fullstack', 'aws', 'elastic', 'beanstalk', 'mongodb', 'atlas', 'rest', 'api', 'bootstrap', 'ejs', 'mvc', 'throughput', 'deploy', 'remote', 'accessibility'],
  },
  {
    id: 'exp-thub',
    section: 'Experience',
    sectionId: 'experience',
    title: 'Technical Hub — Frontend Development Trainee',
    text: 'Technical Hub (05/2024 – 07/2024, Onsite) Frontend Development Trainee: Engineered HTML5, CSS3, and JavaScript UI components for live client apps, boosting rendering speed by 40% across browsers. Developed interactive, data-driven UI modules across Agile sprints, cutting client-side data processing time by 50%.',
    keywords: ['experience', 'internship', 'technical', 'hub', 'frontend', 'html', 'css', 'javascript', 'ui', 'rendering', 'speed', 'performance', 'agile', 'onsite', 'client'],
  },
  {
    id: 'proj-specsense',
    section: 'Projects',
    sectionId: 'projects',
    title: 'SpecSense AI – Citation-Grounded RAG Assistant',
    text: 'SpecSense AI (12/2026) — Python, FastAPI, React.js, SQLite, REST APIs, JWT, Hybrid Search (BM25 + RRF), AWS S3. Engineered a full-stack RAG assistant with FastAPI (9 REST endpoints), React.js, and JWT auth for querying multi-page IoT datasheets with per-user isolation, SHA-256 deduplication, and pluggable Amazon S3 storage. Implemented hybrid search (Okapi BM25 + vector cosine via RRF) with page-level citations and a refusal guardrail, achieving 100% Recall@3, 1.00 MRR, and 100% refusal accuracy (1.92 ms median) on a 12-query benchmark (3/3 tests passing).',
    keywords: ['project', 'specsense', 'ai', 'rag', 'hybrid', 'search', 'bm25', 'okapi', 'rrf', 'vector', 'cosine', 'citation', 'refusal', 'guardrail', 'benchmark', 'recall', 'mrr', 'latency', '1.92ms', 'fastapi', 'sqlite', 'jwt', 'sha-256', 'deduplication', 'iot', 'datasheet', 's3', 'endpoints', 'react', 'python', 'hire'],
  },
  {
    id: 'proj-blogsphere',
    section: 'Projects',
    sectionId: 'projects',
    title: 'BlogSphere – Cloud Blog Application',
    text: 'BlogSphere (04/2025 – 06/2025) — React.js, MongoDB Atlas, AWS Elastic Beanstalk, AWS S3, REST APIs. Built a full-stack blog platform with JWT authentication, CRUD workflows, and Amazon S3 media uploads on AWS Elastic Beanstalk (auto-scaling), cutting deployment time by 60% with 99% uptime. Architected RESTful APIs linking the React.js frontend to MongoDB Atlas across 3 core domains (user authentication, blog posts, and media metadata).',
    keywords: ['project', 'blogsphere', 'blog', 'cloud', 'react', 'mongodb', 'atlas', 'aws', 'elastic', 'beanstalk', 's3', 'rest', 'api', 'jwt', 'crud', 'uptime', '99%', '60%', 'deploy', 'auto-scaling', 'media', 'fullstack'],
  },
  {
    id: 'proj-deepfake',
    section: 'Projects',
    sectionId: 'projects',
    title: 'DeepFake Detection',
    text: 'DeepFake Detection — Python, OpenCV, AWS Cloud, HTML5, CSS3. Migrated the web application to AWS Cloud infrastructure, improving accessibility and boosting user satisfaction by 20%. Directed OpenCV model training and validation pipelines, achieving a 25% improvement in deepfake detection outcomes.',
    keywords: ['project', 'deepfake', 'detection', 'opencv', 'computer', 'vision', 'python', 'aws', 'cloud', 'training', 'validation', 'model', 'ml', 'ai', '25%', '20%', 'html', 'css'],
  },
  {
    id: 'education',
    section: 'Education',
    sectionId: 'credentials',
    title: 'Academic Background',
    text: 'B.Tech – Computer Science & Engineering (IoT Specialization), Aditya University, Surampalem, Andhra Pradesh (2022–2026). Intermediate – MPC, Sri Chaitanya Junior College, Razole, Andhra Pradesh (2020–2022). SSC, Naga Surya High School, Kunavaram, Andhra Pradesh (2019–2020).',
    keywords: ['education', 'degree', 'btech', 'b.tech', 'university', 'aditya', 'surampalem', 'iot', 'cse', 'computer', 'science', 'intermediate', 'mpc', 'ssc', 'school', 'graduate', '2026', 'andhra'],
  },
  {
    id: 'certifications',
    section: 'Certifications',
    sectionId: 'credentials',
    title: 'Verified Certifications',
    text: 'Certifications: Cloud Computing – NPTEL (IIT); ReactJS – Infosys Springboard; CSS, Bootstrap & JavaScript – Udemy; Python (Basic) – HackerRank.',
    keywords: ['certification', 'certificate', 'nptel', 'iit', 'cloud', 'infosys', 'springboard', 'react', 'udemy', 'css', 'bootstrap', 'javascript', 'hackerrank', 'python'],
  },
  {
    id: 'achievements',
    section: 'Achievements & Leadership',
    sectionId: 'credentials',
    title: 'HackerRank Ratings & GDG Leadership',
    text: 'Earned 4-Star in Python, 4-Star in SQL, and 3-Star in Java on HackerRank across algorithmic and database problem-solving tracks. Led AI/ML peer study cohorts as Core Member, Google Developer Group (GDG), Aditya University, driving a 100% curriculum completion rate.',
    keywords: ['achievement', 'hackerrank', 'star', 'python', 'sql', 'java', 'algorithm', 'leadership', 'gdg', 'google', 'developer', 'group', 'cohort', 'mentor', 'ai', 'ml', '100%', 'community'],
  },
  {
    id: 'languages',
    section: 'Languages',
    sectionId: 'credentials',
    title: 'Spoken Languages',
    text: 'Spoken Languages: Telugu (Native), English (Professional Proficiency).',
    keywords: ['language', 'telugu', 'english', 'speak', 'native', 'proficiency', 'communication'],
  },
];

// Precompute BM25 & vector indices once
const DOC_TOKENS = KNOWLEDGE_CHUNKS.map((c) => {
  const weightedText = `${c.title} ${c.title} ${c.section} ${c.keywords.join(' ')} ${c.text}`;
  return tokenize(weightedText);
});

const DOC_TRIGRAMS = KNOWLEDGE_CHUNKS.map((c) =>
  buildCharTrigrams(`${c.title} ${c.keywords.join(' ')} ${c.text}`)
);

const DOC_LENGTHS = DOC_TOKENS.map((t) => t.length);
const AVG_DOC_LEN = DOC_LENGTHS.reduce((a, b) => a + b, 0) / DOC_LENGTHS.length;

const DOC_FREQ = new Map<string, number>();
for (const tokens of DOC_TOKENS) {
  const unique = new Set(tokens);
  for (const term of unique) {
    DOC_FREQ.set(term, (DOC_FREQ.get(term) ?? 0) + 1);
  }
}

const N_DOCS = KNOWLEDGE_CHUNKS.length;
const BM25_K1 = 1.5;
const BM25_B = 0.75;
const RRF_K = 60;

function computeBm25(queryTokens: string[], docIdx: number): number {
  const tokens = DOC_TOKENS[docIdx];
  const dl = DOC_LENGTHS[docIdx];
  const tfMap = new Map<string, number>();
  for (const t of tokens) tfMap.set(t, (tfMap.get(t) ?? 0) + 1);

  let score = 0;
  for (const q of queryTokens) {
    const tf = tfMap.get(q) ?? 0;
    if (tf === 0) continue;
    const df = DOC_FREQ.get(q) ?? 0;
    const idf = Math.log(1 + (N_DOCS - df + 0.5) / (df + 0.5));
    const denom = tf + BM25_K1 * (1 - BM25_B + BM25_B * (dl / AVG_DOC_LEN));
    score += idf * ((tf * (BM25_K1 + 1)) / denom);
  }
  return score;
}

function computeCosine(queryMap: Map<string, number>, docMap: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [k, v] of queryMap) {
    normA += v * v;
    const dv = docMap.get(k);
    if (dv) dot += v * dv;
  }
  for (const v of docMap.values()) {
    normB += v * v;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function retrieveHybrid(query: string, topK = 3): { hits: RetrievalHit[]; latencyMs: number } {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const queryTokens = tokenize(query);
  const queryTrigrams = buildCharTrigrams(query);

  const scored = KNOWLEDGE_CHUNKS.map((chunk, idx) => ({
    idx,
    chunk,
    bm25Score: computeBm25(queryTokens, idx),
    cosineScore: computeCosine(queryTrigrams, DOC_TRIGRAMS[idx]),
  }));

  const bm25Ranked = [...scored]
    .filter((s) => s.bm25Score > 0)
    .sort((a, b) => b.bm25Score - a.bm25Score);

  const cosineRanked = [...scored]
    .filter((s) => s.cosineScore > 0.04)
    .sort((a, b) => b.cosineScore - a.cosineScore);

  const bm25RankMap = new Map<number, number>();
  bm25Ranked.forEach((item, rank) => bm25RankMap.set(item.idx, rank + 1));

  const cosineRankMap = new Map<number, number>();
  cosineRanked.forEach((item, rank) => cosineRankMap.set(item.idx, rank + 1));

  const hits: RetrievalHit[] = scored
    .map((item) => {
      const bm25Rank = bm25RankMap.get(item.idx) ?? null;
      const cosineRank = cosineRankMap.get(item.idx) ?? null;
      let rrfScore = 0;
      if (bm25Rank !== null) rrfScore += 1 / (RRF_K + bm25Rank);
      if (cosineRank !== null) rrfScore += 1 / (RRF_K + cosineRank);

      return {
        chunk: item.chunk,
        bm25Score: Number(item.bm25Score.toFixed(3)),
        cosineScore: Number(item.cosineScore.toFixed(3)),
        bm25Rank,
        cosineRank,
        rrfScore: Number(rrfScore.toFixed(5)),
      };
    })
    .filter((h) => h.rrfScore > 0)
    .sort((a, b) => b.rrfScore - a.rrfScore || b.bm25Score - a.bm25Score)
    .slice(0, topK);

  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const latencyMs = Math.max(0.12, Number((t1 - t0).toFixed(2)));

  return { hits, latencyMs };
}

function buildSuggestions(topSection?: string): string[] {
  const pool = [
    'Explain SpecSense AI benchmark results',
    'What is Vasanthi’s AWS & cloud experience?',
    'Summarize her internships and measurable impact',
    'Why hire Vasanthi for AI or Full-Stack roles?',
    'List certifications and HackerRank ratings',
    'How can I contact Vasanthi?',
  ];
  if (topSection === 'Projects') {
    return [
      'Compare BlogSphere and SpecSense AI',
      'What is her AWS & cloud experience?',
      'List certifications and HackerRank ratings',
    ];
  }
  if (topSection === 'Experience') {
    return [
      'Explain SpecSense AI benchmark results',
      'What tech stack does she use?',
      'How can I contact Vasanthi?',
    ];
  }
  return pool.slice(0, 3);
}

function synthesizeLocalAnswer(query: string, hits: RetrievalHit[]): string {
  const q = query.toLowerCase();

  if (/\b(why\s+hire|fit|strength|stand\s*out|recommend)\b/.test(q)) {
    return [
      'Based strictly on her resume, Vasanthi combines applied AI engineering, full-stack execution, and cloud deployment experience:',
      '• **RAG & AI depth**: Built **SpecSense AI** with FastAPI (9 REST endpoints), JWT auth, SHA-256 deduplication, hybrid search (Okapi BM25 + vector cosine via RRF), and **100% Recall@3 / 1.00 MRR / 100% refusal accuracy** (1.92 ms median) [1].',
      '• **Cloud & full-stack delivery**: Deployed auto-scaling AWS Elastic Beanstalk + S3 apps (**BlogSphere**: 60% faster deploys, 99% uptime) and completed **2 software engineering internships** at APSSDC and Technical Hub.',
      '• **Fundamentals & leadership**: Earned **4★ Python, 4★ SQL, and 3★ Java** on HackerRank and led GDG AI/ML cohorts with a **100% completion rate**.',
    ].join('\n');
  }

  if (/\b(specsense|benchmark|recall|mrr|refusal|bm25|rrf|latency)\b/.test(q)) {
    return [
      '**SpecSense AI** (12/2026) is Vasanthi’s citation-grounded RAG assistant for querying multi-page IoT datasheets [1]:',
      '• **Architecture**: Python, FastAPI (**9 REST endpoints**), React.js, SQLite, JWT auth, per-user isolation, SHA-256 deduplication, and pluggable Amazon S3 storage [1].',
      '• **Hybrid Retrieval**: Okapi BM25 + vector cosine fused via Reciprocal Rank Fusion (RRF), with page-level citations and a refusal guardrail [1].',
      '• **Benchmark**: **100% Recall@3**, **1.00 MRR**, and **100% refusal accuracy** (**1.92 ms median latency**) on a 12-query benchmark (3/3 tests passing) [1].',
    ].join('\n');
  }

  if (/\b(contact|email|phone|reach|github|linkedin|where|location)\b/.test(q)) {
    return `You can reach **Vasanthi Arava** in **Bengaluru** via:\n• Email: **vasuprasu06@gmail.com** [1]\n• Phone: **+91 8367666115** [1]\n• LinkedIn: **linkedin.com/in/vasanthi-arava** [1]\n• GitHub: **github.com/VASANTHI2004-36** [1]`;
  }

  if (/\b(compare|blogsphere|deepfake)\b/.test(q) && hits.length >= 2) {
    return hits
      .map((h, i) => `• **${h.chunk.title}** [${i + 1}]: ${h.chunk.text}`)
      .join('\n');
  }

  if (hits.length === 1) {
    return `**${hits[0].chunk.title}** [1]\n${hits[0].chunk.text}`;
  }

  return [
    'Here is what I retrieved from Vasanthi’s resume:',
    ...hits.map((h, idx) => `• **${h.chunk.title}** [${idx + 1}]: ${h.chunk.text}`),
  ].join('\n');
}

export async function askPortfolioAI(
  rawQuery: string,
  options?: { preferLiveApi?: boolean }
): Promise<RagResponse> {
  const query = rawQuery.trim();
  const { hits, latencyMs } = retrieveHybrid(query, 3);

  // Refusal guardrail — inspired by SpecSense AI's strict citation-grounded refusal policy
  const topHit = hits[0];
  const queryTokens = tokenize(query);
  const nonNumericQueryTokens = queryTokens.filter((t) => !/^\d{2,4}$/.test(t));

  // Verify at least one real non-numeric lexical term actually exists in the top retrieved chunk
  const topDocIdx = topHit ? KNOWLEDGE_CHUNKS.findIndex((c) => c.id === topHit.chunk.id) : -1;
  const topDocTokenSet = topDocIdx >= 0 ? new Set(DOC_TOKENS[topDocIdx]) : new Set<string>();
  const matchedNonNumeric = nonNumericQueryTokens.filter((t) => topDocTokenSet.has(t));
  const termCoverage =
    nonNumericQueryTokens.length > 0 ? matchedNonNumeric.length / nonNumericQueryTokens.length : 0;

  const hasMeaningfulBm25 = topHit && topHit.bm25Score >= 1.1;
  const hasStrongCosine = topHit && topHit.cosineScore >= 0.22;

  const explicitlyOutOfScope =
    queryTokens.length > 0 &&
    (matchedNonNumeric.length === 0 ||
      (!hasMeaningfulBm25 && !hasStrongCosine) ||
      (nonNumericQueryTokens.length >= 4 && termCoverage < 0.25));

  if (!query || hits.length === 0 || explicitlyOutOfScope) {
    return {
      query,
      answer:
        'Refusal guardrail triggered — I am grounded strictly in Vasanthi Arava’s resume and cannot answer out-of-scope questions or invent details outside her documented profile. Try asking about her projects (SpecSense AI, BlogSphere, DeepFake Detection), AWS & full-stack internships, technical skills, education, or contact info.',
      mode: 'local-rag',
      refused: true,
      confidence: 0,
      latencyMs,
      hits: [],
      suggestions: buildSuggestions(),
    };
  }

  const maxPossibleRrf = 2 / (RRF_K + 1);
  const confidence = Math.min(
    0.99,
    Number(((topHit.rrfScore / maxPossibleRrf) * 0.65 + Math.min(topHit.bm25Score / 6, 0.34)).toFixed(2))
  );

  // Optionally try live serverless Gemini synthesis if enabled
  if (options?.preferLiveApi) {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          chunks: hits.map((h) => ({
            id: h.chunk.id,
            section: h.chunk.section,
            title: h.chunk.title,
            text: h.chunk.text,
            rrfScore: h.rrfScore,
          })),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer?: string; mode?: 'gemini-rag' };
        if (data.answer) {
          return {
            query,
            answer: data.answer,
            mode: 'gemini-rag',
            refused: false,
            confidence,
            latencyMs,
            hits,
            suggestions: buildSuggestions(topHit.chunk.section),
          };
        }
      }
    } catch {
      // Gracefully fall back to local citation-grounded RAG synthesizer
    }
  }

  return {
    query,
    answer: synthesizeLocalAnswer(query, hits),
    mode: 'local-rag',
    refused: false,
    confidence,
    latencyMs,
    hits,
    suggestions: buildSuggestions(topHit.chunk.section),
  };
}

export const ROLE_PRESETS: Array<{ label: string; description: string }> = [
  {
    label: 'AI / RAG Engineer',
    description:
      'Seeking an engineer experienced with Python, FastAPI, RAG, hybrid search, BM25, RRF, vector retrieval, REST APIs, SQLite, evaluation metrics, and AWS S3.',
  },
  {
    label: 'Full-Stack Developer',
    description:
      'Full-stack developer skilled in React.js, JavaScript, HTML5, CSS3, REST APIs, Python or FastAPI, MongoDB Atlas, SQL, JWT authentication, Git, and Agile.',
  },
  {
    label: 'Cloud & Backend Trainee',
    description:
      'Software engineer with AWS Cloud, Elastic Beanstalk, S3, REST APIs, database modeling (MySQL, SQLite, MongoDB), Java, Python, OOP, DSA, and Linux/Git fundamentals.',
  },
];

const KNOWN_SKILLS_CATALOG: Array<{ label: string; matchers: string[] }> = [
  { label: 'Python', matchers: ['python'] },
  { label: 'Java', matchers: ['java'] },
  { label: 'JavaScript', matchers: ['javascript', 'js'] },
  { label: 'SQL', matchers: ['sql', 'mysql', 'sqlite'] },
  { label: 'React.js', matchers: ['react', 'reactjs', 'react.js'] },
  { label: 'FastAPI', matchers: ['fastapi'] },
  { label: 'HTML5 / CSS3', matchers: ['html', 'html5', 'css', 'css3'] },
  { label: 'Bootstrap / EJS', matchers: ['bootstrap', 'ejs'] },
  { label: 'REST APIs', matchers: ['rest', 'restful', 'api', 'apis'] },
  { label: 'RAG / Hybrid Search', matchers: ['rag', 'hybrid', 'bm25', 'rrf', 'retrieval', 'vector'] },
  { label: 'OpenCV / Computer Vision', matchers: ['opencv', 'computer vision', 'deepfake'] },
  { label: 'MongoDB Atlas', matchers: ['mongodb', 'mongo', 'atlas'] },
  { label: 'AWS Cloud / S3 / Beanstalk', matchers: ['aws', 's3', 'beanstalk', 'cloud'] },
  { label: 'JWT Auth', matchers: ['jwt', 'auth', 'authentication'] },
  { label: 'Git / GitHub', matchers: ['git', 'github'] },
  { label: 'OOP / DSA / DBMS', matchers: ['oop', 'dsa', 'algorithm', 'algorithms', 'dbms', 'sdlc'] },
  { label: 'Agile', matchers: ['agile', 'sprint'] },
];

const COMMON_UNLISTED_SKILLS: Array<{ label: string; matchers: string[] }> = [
  { label: 'Kubernetes', matchers: ['kubernetes', 'k8s'] },
  { label: 'Docker', matchers: ['docker', 'container'] },
  { label: 'Terraform', matchers: ['terraform'] },
  { label: 'GraphQL', matchers: ['graphql'] },
  { label: 'Redis', matchers: ['redis'] },
  { label: 'PostgreSQL', matchers: ['postgres', 'postgresql'] },
  { label: 'TypeScript', matchers: ['typescript'] },
  { label: 'Next.js', matchers: ['next.js', 'nextjs'] },
  { label: 'Node.js', matchers: ['node.js', 'nodejs'] },
  { label: 'PyTorch / TensorFlow', matchers: ['pytorch', 'tensorflow'] },
];

export function analyzeRoleFit(jobDescription: string, roleLabel = 'Custom Job Description'): RoleFitResult {
  const lower = jobDescription.toLowerCase();

  const matchedSkills: string[] = [];
  for (const item of KNOWN_SKILLS_CATALOG) {
    if (item.matchers.some((m) => new RegExp(`\\b${m.replace('.', '\\.')}\\b`, 'i').test(lower))) {
      matchedSkills.push(item.label);
    }
  }

  const missingOrUnlisted: string[] = [];
  for (const item of COMMON_UNLISTED_SKILLS) {
    if (item.matchers.some((m) => new RegExp(`\\b${m.replace('.', '\\.')}\\b`, 'i').test(lower))) {
      missingOrUnlisted.push(item.label);
    }
  }

  const { hits } = retrieveHybrid(jobDescription, 5);
  const relevantProjects: Array<{ name: string; reason: string }> = [];

  for (const hit of hits) {
    if (hit.chunk.section === 'Projects') {
      const proj = RESUME_DATA.projects.find((p) => hit.chunk.title.startsWith(p.name));
      if (proj) {
        relevantProjects.push({
          name: `${proj.name} (${proj.category})`,
          reason: proj.metrics.map((m) => `${m.value} ${m.label}`).join(' · '),
        });
      }
    }
  }

  if (relevantProjects.length === 0) {
    relevantProjects.push({
      name: 'SpecSense AI (Applied AI / RAG)',
      reason: '100% Recall@3 · 1.00 MRR · 1.92ms Median Latency',
    });
  }

  const denominator = Math.max(1, matchedSkills.length + missingOrUnlisted.length);
  const rawRatio = matchedSkills.length / denominator;
  const score =
    matchedSkills.length === 0
      ? 24
      : Math.min(97, Math.max(38, Math.round(rawRatio * 88 + Math.min(matchedSkills.length, 6) * 2)));

  const summary =
    missingOrUnlisted.length > 0
      ? `Strong verified match on ${matchedSkills.length} resume-backed skill areas. Note: ${missingOrUnlisted.join(', ')} are not explicitly listed on Vasanthi’s current resume.`
      : matchedSkills.length > 0
        ? `High verified alignment across ${matchedSkills.length} core resume skill areas with measurable internship and project outcomes.`
        : 'Paste a more specific engineering job description (e.g., Python, React, AWS, RAG, SQL) for accurate skill-to-resume matching.';

  return {
    roleLabel,
    score,
    matchedSkills,
    relevantProjects: relevantProjects.slice(0, 3),
    missingOrUnlisted,
    summary,
  };
}
