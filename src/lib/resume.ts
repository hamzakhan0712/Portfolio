/** Resume content. Kept in step with public/Hamza-Khan-Resume.pdf. */

export const resumePdf = "/Hamza-Khan-Resume.pdf";
export const resumeUpdated = "December 2026";

export const resume = {
  headline: "Backend Engineer. Python, Django, PostgreSQL. Billing, CRM and property systems.",
  location: "Thane, Maharashtra. Open to Mumbai, Navi Mumbai, Thane or remote.",
  summary:
    "Backend engineer with 2.5+ years building the software small businesses in India and Germany run on: GST billing, a sales CRM, bed-level property management and e-commerce analytics. Django, FastAPI and PostgreSQL, with a focus on data models that fit how the business works, role-scoped access, transactional workflows and bulk imports. I own the work end to end, from the first client call to deployment and support. Looking for a backend role in B2B or fintech SaaS.",
  experience: [
    {
      role: "Freelance Software Engineer",
      org: "Self-employed, Mumbai",
      meta: "Six businesses in India and Germany, each scoped, built, deployed and supported",
      dates: "Apr 2024 – Present",
      bullets: [
        "Built a Django and PostgreSQL call-center CRM: CSV/XLSX lead import with column mapping and duplicate checks, data scoped in the query for admins, team leaders and agents, GST invoice PDFs, and a live break monitor over WebSockets (Django Channels).",
        "Shipped a GST billing app for a trading company on Windows (Electron) and Android (Capacitor) with React, TypeScript and SQLite: quotation to proforma, tax invoice or challan in one flow, CGST/SGST/IGST from the customer's state. In daily use, now on v5.2.",
        "Built business websites on Cloudflare Workers and Vercel (Next.js, Astro) with WhatsApp lead capture, structured data and Playwright tests, including a bilingual English/German site.",
      ],
    },
    {
      role: "Full Stack Developer",
      org: "Brandenbed Living Spaces UG, Berlin, Germany",
      meta: "Remote contract",
      dates: "Sep 2025 – Nov 2025",
      bullets: [
        "Built backend modules, REST APIs and role-scoped data access for the company's internal property-management app in Django and DRF, working directly with the Berlin-based founders.",
      ],
    },
  ],
  projects: [
    {
      name: "Co-living property platform",
      href: "/work/coliving-platform",
      meta: "Client project. Python, Django, Django REST Framework, PostgreSQL",
      bullets: [
        "Property management built around the bed as the unit of rent (17 Django apps, 45+ models): contracts in atomic transactions that prevent double booking, invitation tokens that reserve a bed, 200+ permission checks, tenant and landlord portals, scheduled rent and reminders.",
      ],
    },
    {
      name: "NOVEM, e-commerce analytics engine",
      href: "/work/novem",
      meta: "Open source. Python, FastAPI, DuckDB, SQLite, pandas, Prophet",
      bullets: [
        "Local-first FastAPI engine (~170 endpoints, 23 routers) turning store exports into KPIs, RFM segments, churn and lifetime-value models and forecasts. DuckDB for analytics, SQLite for app state; CSV, Excel, Shopify and PostgreSQL imports with PII hashed on import.",
      ],
    },
    {
      name: "Octopost, multi-company marketing desktop app",
      meta: "Personal product. C#, .NET 10, Blazor Hybrid, EF Core, SQLCipher",
      bullets: [
        "Windows app running WhatsApp and email campaigns for many companies from one PC. Clean Architecture in 5 projects, 230+ tests in CI, data encrypted at rest (SQLCipher, DPAPI), and a Cloudflare Worker relay for incoming messages.",
      ],
    },
  ],
  skills: [
    { group: "Domains", items: "GST billing, sales CRM, property and rent management, e-commerce analytics" },
    { group: "Languages", items: "Python, SQL, TypeScript, JavaScript, C#" },
    { group: "Backend", items: "Django, Django REST Framework, FastAPI, Flask, Django Channels, REST APIs, WebSockets" },
    { group: "Databases & data", items: "PostgreSQL, SQLite, DuckDB, Elasticsearch, pandas, Prophet, Ollama (RAG)" },
    {
      group: "Testing & deployment",
      items: "pytest, Playwright, Ruff, GitHub Actions, Git, Cloudflare Workers, Vercel, PyInstaller",
    },
    { group: "Frontend & desktop", items: "React, Next.js, Astro, Tailwind CSS, Electron, Capacitor, .NET (Blazor Hybrid)" },
  ],
  education: [
    {
      title: "B.E. Computer Science & Engineering (Data Science)",
      org: "Saraswati College of Engineering, Mumbai",
      note: "CGPI 8.19",
      dates: "2023 – 2026",
    },
    {
      title: "Diploma in Computer Engineering",
      org: "Abdul Razzaq Kalsekar Polytechnic, MSBTE",
      note: "72.63%, First Class",
      dates: "2021 – 2023",
    },
  ],
  achievements: [
    { text: "Grand Finalist, Smart India Hackathon 2025 (Software Edition), Ministry of Education", date: "Dec 2025" },
    { text: "2nd Place, SCOE AVISHKAR 2025 project competition, Saraswati College of Engineering", date: "Apr 2025" },
  ],
};
