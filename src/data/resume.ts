export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  github: string;
  githubUrl: string;
  summary: string;
  graduationYear: string;
  specialization: string;
  resumePdfPath: string;
  availability: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  shortLabel: string;
  accent: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  mode: string;
  period: string;
  metrics: string[];
  bullets: string[];
  tech: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  period?: string;
  featured: boolean;
  accent: string;
  category: string;
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: Array<{ value: string; label: string }>;
  architectureNodes: string[];
  githubUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  metric: string;
}

export const RESUME_DATA = {
  profile: {
    name: 'Vasanthi Arava',
    firstName: 'Vasanthi',
    lastName: 'Arava',
    title: 'Full-Stack, Cloud & AI Engineer',
    tagline:
      'Building citation-grounded RAG systems, scalable AWS cloud architectures, and responsive React + FastAPI applications.',
    location: 'Bengaluru, India',
    phone: '+91 8367666115',
    email: 'vasuprasu06@gmail.com',
    linkedin: 'linkedin.com/in/vasanthi-arava',
    linkedinUrl: 'https://www.linkedin.com/in/vasanthi-arava',
    github: 'github.com/VASANTHI2004-36',
    githubUrl: 'https://github.com/VASANTHI2004-36',
    summary:
      'Computer Science graduate (2026, IoT Specialization) skilled in Python, JavaScript, React.js, FastAPI, SQL, and AWS. Completed 2 software engineering internships and built full-stack cloud, computer vision, and citation-grounded RAG applications with REST APIs, MongoDB Atlas, and JWT authentication.',
    graduationYear: '2026',
    specialization: 'IoT Specialization',
    resumePdfPath: `${import.meta.env.BASE_URL}Vasanthi_Arava_Resume_Updated.pdf`,
    availability: 'Open to Software Engineering, Full-Stack & AI/ML Roles',
  } satisfies ProfileData,

  stats: [
    {
      value: '100%',
      label: 'Recall@3 & Refusal',
      detail: 'SpecSense AI 12-query benchmark (1.00 MRR)',
    },
    {
      value: '1.92ms',
      label: 'Median Search',
      detail: 'Hybrid Okapi BM25 + Vector Cosine via RRF',
    },
    {
      value: '60%',
      label: 'Faster Deploys',
      detail: 'AWS Elastic Beanstalk auto-scaling (99% uptime)',
    },
    {
      value: '2',
      label: 'SWE Internships',
      detail: 'APSSDC (Full-Stack) & Technical Hub (Frontend)',
    },
  ] satisfies StatItem[],

  skills: [
    {
      id: 'ai-data',
      category: 'AI & Databases',
      shortLabel: 'AI / Data',
      accent: '#38bdf8',
      description: 'Hybrid retrieval pipelines, computer vision workflows, and relational/document persistence.',
      skills: ['RAG (Hybrid Search)', 'BM25', 'RRF', 'OpenCV', 'MySQL', 'SQLite', 'MongoDB Atlas'],
    },
    {
      id: 'web-backend',
      category: 'Web & Backend',
      shortLabel: 'Full-Stack',
      accent: '#d9a55f',
      description: 'Typed API design, authentication flows, responsive interfaces, and MVC architectures.',
      skills: ['HTML5', 'CSS3', 'React.js', 'FastAPI', 'Bootstrap', 'EJS', 'REST APIs'],
    },
    {
      id: 'cloud-tools',
      category: 'Cloud & Tools',
      shortLabel: 'Cloud / Ops',
      accent: '#2dd4bf',
      description: 'Auto-scaling cloud deployment, object storage, token security, and collaborative engineering.',
      skills: ['AWS Cloud', 'Elastic Beanstalk', 'AWS S3', 'JWT', 'Git', 'GitHub', 'VS Code'],
    },
    {
      id: 'languages',
      category: 'Languages & CS Core',
      shortLabel: 'Core CS',
      accent: '#c084fc',
      description: 'Strong algorithmic foundations backed by HackerRank ratings and academic specialization.',
      skills: ['Java', 'Python', 'JavaScript', 'SQL', 'OOP', 'Data Structures & Algorithms', 'DBMS', 'SDLC'],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      id: 'apssdc',
      company: 'APSSDC',
      role: 'Full Stack Development Trainee',
      mode: 'Remote',
      period: '04/2025 – 06/2025',
      metrics: ['30% faster deploy', '+25% throughput', '+40% accessibility'],
      bullets: [
        'Deployed a full-stack web application on AWS Elastic Beanstalk, improving scalability and reducing deployment time by 30%.',
        'Integrated RESTful APIs and MongoDB Atlas for cloud data persistence, increasing throughput by 25%.',
        'Designed a mobile-first responsive UI using Bootstrap and EJS under MVC architecture, improving cross-device accessibility by 40%.',
      ],
      tech: ['AWS Elastic Beanstalk', 'MongoDB Atlas', 'REST APIs', 'Bootstrap', 'EJS', 'MVC'],
    },
    {
      id: 'technical-hub',
      company: 'Technical Hub',
      role: 'Frontend Development Trainee',
      mode: 'Onsite',
      period: '05/2024 – 07/2024',
      metrics: ['+40% render speed', '50% faster processing'],
      bullets: [
        'Engineered HTML5, CSS3, and JavaScript UI components for live client apps, boosting rendering speed by 40% across browsers.',
        'Developed interactive, data-driven UI modules across Agile sprints, cutting client-side data processing time by 50%.',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Agile Sprints', 'UI Performance'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: 'specsense-ai',
      index: '01',
      name: 'SpecSense AI',
      subtitle: 'Citation-Grounded RAG Assistant',
      period: '12/2026',
      featured: true,
      accent: '#38bdf8',
      category: 'Applied AI / RAG',
      stack: [
        'Python',
        'FastAPI',
        'React.js',
        'SQLite',
        'REST APIs',
        'JWT',
        'Hybrid Search (BM25 + RRF)',
        'AWS S3',
      ],
      summary:
        'A full-stack citation-grounded RAG assistant for querying multi-page IoT datasheets with strict per-user isolation, SHA-256 deduplication, and deterministic refusal guardrails.',
      highlights: [
        'Engineered a full-stack RAG assistant with FastAPI (9 REST endpoints), React.js, and JWT auth for querying multi-page IoT datasheets with per-user isolation, SHA-256 deduplication, and pluggable Amazon S3 storage.',
        'Implemented hybrid search (Okapi BM25 + vector cosine via RRF) with page-level citations and a refusal guardrail, achieving 100% Recall@3, 1.00 MRR, and 100% refusal accuracy (1.92 ms median) on a 12-query benchmark (3/3 tests passing).',
      ],
      metrics: [
        { value: '100%', label: 'Recall@3' },
        { value: '1.00', label: 'MRR Score' },
        { value: '1.92ms', label: 'Median Latency' },
        { value: '9', label: 'REST Endpoints' },
      ],
      architectureNodes: [
        'JWT Auth & Per-User Isolation',
        'SHA-256 Deduplication',
        'Pluggable AWS S3 Storage',
        'Okapi BM25 + Vector Cosine',
        'Reciprocal Rank Fusion (RRF)',
        'Page Citations + Refusal Guardrail',
      ],
      githubUrl: 'https://github.com/VASANTHI2004-36',
    },
    {
      id: 'blogsphere',
      index: '02',
      name: 'BlogSphere',
      subtitle: 'Cloud Blog Application',
      period: '04/2025 – 06/2025',
      featured: true,
      accent: '#d9a55f',
      category: 'Cloud Full-Stack',
      stack: ['React.js', 'MongoDB Atlas', 'AWS Elastic Beanstalk', 'AWS S3', 'REST APIs', 'JWT'],
      summary:
        'An auto-scaling cloud publishing platform uniting JWT-secured CRUD workflows, S3 media pipelines, and MongoDB Atlas persistence across 3 core API domains.',
      highlights: [
        'Built a full-stack blog platform with JWT authentication, CRUD workflows, and Amazon S3 media uploads on AWS Elastic Beanstalk (auto-scaling), cutting deployment time by 60% with 99% uptime.',
        'Architected RESTful APIs linking the React.js frontend to MongoDB Atlas across 3 core domains (user authentication, blog posts, and media metadata).',
      ],
      metrics: [
        { value: '60%', label: 'Faster Deploy' },
        { value: '99%', label: 'Uptime' },
        { value: '3', label: 'API Domains' },
      ],
      architectureNodes: [
        'React.js Client',
        'JWT Auth Middleware',
        'RESTful API Domains (3)',
        'MongoDB Atlas',
        'AWS S3 Media Uploads',
        'Elastic Beanstalk Auto-Scale',
      ],
      githubUrl: 'https://github.com/VASANTHI2004-36',
    },
    {
      id: 'deepfake-detection',
      index: '03',
      name: 'DeepFake Detection',
      subtitle: 'Computer Vision & Cloud Pipeline',
      period: undefined,
      featured: true,
      accent: '#2dd4bf',
      category: 'Computer Vision',
      stack: ['Python', 'OpenCV', 'AWS Cloud', 'HTML5', 'CSS3'],
      summary:
        'An end-to-end computer vision web application enhanced with AWS Cloud deployment and refined OpenCV training and validation pipelines.',
      highlights: [
        'Migrated the web application to AWS Cloud infrastructure, improving accessibility and boosting user satisfaction by 20%.',
        'Directed OpenCV model training and validation pipelines, achieving a 25% improvement in deepfake detection outcomes.',
      ],
      metrics: [
        { value: '+25%', label: 'Detection Gain' },
        { value: '+20%', label: 'User Satisfaction' },
      ],
      architectureNodes: [
        'Media Upload Interface',
        'OpenCV Frame Extraction',
        'Training & Validation Pipeline',
        'AWS Cloud Hosting',
      ],
      githubUrl: 'https://github.com/VASANTHI2004-36',
    },
  ] satisfies ProjectItem[],

  education: [
    {
      degree: 'B.Tech – Computer Science & Engineering (IoT Specialization)',
      institution: 'Aditya University',
      location: 'Surampalem, Andhra Pradesh',
      period: '2022 – 2026',
    },
    {
      degree: 'Intermediate – Mathematics, Physics & Chemistry (MPC)',
      institution: 'Sri Chaitanya Junior College',
      location: 'Razole, Andhra Pradesh',
      period: '2020 – 2022',
    },
    {
      degree: 'SSC',
      institution: 'Naga Surya High School',
      location: 'Kunavaram, Andhra Pradesh',
      period: '2019 – 2020',
    },
  ] satisfies EducationItem[],

  certifications: [
    { title: 'Cloud Computing', issuer: 'NPTEL (IIT)' },
    { title: 'ReactJS', issuer: 'Infosys Springboard' },
    { title: 'CSS, Bootstrap & JavaScript', issuer: 'Udemy' },
    { title: 'Python (Basic)', issuer: 'HackerRank' },
  ] satisfies CertificationItem[],

  achievements: [
    {
      title: 'HackerRank Problem Solving',
      detail:
        'Earned 4-Star in Python, 4-Star in SQL, and 3-Star in Java across algorithmic and database problem-solving tracks.',
      metric: '4★ Python · 4★ SQL · 3★ Java',
    },
    {
      title: 'Core Member, Google Developer Group (GDG)',
      detail:
        'Led AI/ML peer study cohorts at Aditya University, driving a 100% curriculum completion rate.',
      metric: '100% Cohort Completion',
    },
  ] satisfies AchievementItem[],

  languages: [
    { name: 'Telugu', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Proficiency' },
  ],
};
