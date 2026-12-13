export const site = {
  name: "Hamza Khan",
  role: "Python backend engineer",
  location: "Thane, Mumbai",
  url: "https://www.hamza.social",
  description:
    "Hamza Khan is a Python backend engineer in Thane, Mumbai. He builds the backend of business software for clients in India and Germany: GST billing, sales CRM, property management and analytics in Django, FastAPI and PostgreSQL.",
  availability: "Open to backend roles in B2B and fintech SaaS, in Mumbai or remote",
  email: "hamza81khan81@gmail.com",
  phone: "+91 91379 66960",
  phoneHref: "tel:+919137966960",
  whatsapp: "https://wa.me/919137966960",
  github: "https://github.com/hamzakhan0712",
  githubHandle: "hamzakhan0712",
  linkedin: "https://www.linkedin.com/in/hamza-khan-3a2b0024a/",
  source: "https://github.com/hamzakhan0712/Portfolio",
} as const;

/** What I'm working on right now. Update it when it changes; set to null to hide it. */
export const now: { text: string; href: string; updated: string } | null = {
  text: "Improving NOVEM, my open-source analytics engine for online stores",
  href: "/work/novem",
  updated: "December 2026",
};

/** Sections of the home page shown in the main navigation. Resume and email are separate actions. */
export const nav = [
  { id: "work", href: "/#work", label: "Work" },
  { id: "experience", href: "/#experience", label: "Experience" },
  { id: "contact", href: "/#contact", label: "Contact" },
] as const;

export type Role = {
  period: string;
  /** Shown beside the period: "Current" for an ongoing role, otherwise its length. */
  status: string;
  current?: boolean;
  title: string;
  org: string;
  type: string;
  place: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Case studies built in this role, by slug. */
  projects?: string[];
};

export const experience: Role[] = [
  {
    period: "Apr 2024 – now",
    status: "Current",
    current: true,
    title: "Freelance software engineer",
    org: "InitCore",
    type: "Self-employed",
    place: "Mumbai, with clients in India and Germany",
    summary:
      "Six small businesses and two academic conference websites, each scoped, built, deployed and supported end to end.",
    points: [
      "Built a Django and PostgreSQL call-center CRM: lead import from CSV and Excel with column mapping, views scoped to admins, team leaders and agents, GST invoice PDFs and a live break monitor over WebSockets.",
      "Shipped a GST billing system for a trading company as a Windows desktop app and an Android app, with versioned installers and auto-updates, now on version 5.2.",
      "Built business websites on Cloudflare Workers and Vercel with WhatsApp lead capture, structured data for search and Playwright tests, including a bilingual English and German site.",
      "Owned delivery end to end: requirements with the client, data modelling, testing with pytest and Playwright, deployment and support.",
    ],
    stack: ["Django", "PostgreSQL", "Django Channels", "pytest", "Playwright", "Electron", "Next.js"],
    projects: ["coliving-platform", "call-center-crm", "sk-trading-billing", "sk-trading-web", "taj-metals", "logxivia"],
  },
  {
    period: "Sep – Nov 2025",
    status: "3 months",
    title: "Full stack developer",
    org: "Brandenbed Living Spaces UG",
    type: "Remote contract",
    place: "Berlin, Germany",
    summary: "Backend work on the company's internal property-management application, alongside freelance projects.",
    points: [
      "Built backend modules and REST APIs in Django and Django REST Framework.",
      "Implemented data access scoped by employee role, and the staff dashboards built on it.",
      "Worked directly with the founders, reporting progress and adjusting scope across time zones.",
    ],
    stack: ["Django", "Django REST Framework"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript", "C#"] },
  {
    group: "Backend",
    items: ["Django", "Django REST Framework", "FastAPI", "Flask", "Django Channels", "WebSockets"],
  },
  { group: "Data stores", items: ["PostgreSQL", "SQLite", "DuckDB", "Elasticsearch"] },
  { group: "Data", items: ["pandas", "Prophet", "lifetimes", "RAG with Ollama"] },
  { group: "Quality", items: ["pytest", "Playwright", "Ruff", "GitHub Actions"] },
  {
    group: "Shipping",
    items: ["Gunicorn", "Cloudflare Workers", "D1 and R2", "Vercel", "PyInstaller", "Electron", "Tauri", ".NET and Blazor Hybrid"],
  },
  { group: "Frontend", items: ["React", "Next.js", "Astro", "Tailwind CSS"] },
];

/**
 * The skills to lead with. Case studies using each one are found from the projects' stacks;
 * `via` lists stack entries that also count (Python is used through Django, FastAPI and pandas).
 */
export const coreSkills: { name: string; note: string; via?: string[] }[] = [
  { name: "Python", note: "Main language for every backend", via: ["Django", "FastAPI", "pandas", "Flask"] },
  { name: "Django", note: "Data models, admin, permissions, Channels" },
  { name: "Django REST Framework", note: "REST APIs for web and staff apps" },
  { name: "FastAPI", note: "Typed APIs, around 170 endpoints in NOVEM" },
  { name: "PostgreSQL", note: "Constraints, transactions, scoped queries" },
  { name: "pandas", note: "Imports, cleaning and analytics" },
];

export const education = [
  {
    period: "2023 – 2026",
    title: "B.E. Computer Science and Engineering (Data Science)",
    org: "Saraswati College of Engineering, University of Mumbai",
    grade: "CGPI 8.19",
  },
  {
    period: "2021 – 2023",
    title: "Diploma in Computer Engineering",
    org: "Abdul Razzaq Kalsekar Polytechnic, MSBTE",
    grade: "72.63%, first class",
  },
];

export const achievements = [
  {
    date: "Dec 2025",
    title: "Grand finalist, Smart India Hackathon 2025",
    org: "Software edition, Ministry of Education",
  },
  {
    date: "Apr 2025",
    title: "2nd place, SCOE AVISHKAR 2025",
    org: "Project competition, Saraswati College of Engineering",
  },
];
