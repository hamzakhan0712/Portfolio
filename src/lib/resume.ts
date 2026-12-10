/** Resume content. Kept in step with public/Hamza-Khan-Resume.pdf. */

export const resumePdf = "/Hamza-Khan-Resume.pdf";
export const resumeUpdated = "November 2026";

export const resume = {
  headline: "Python Backend Engineer. Django, FastAPI, PostgreSQL.",
  location: "Thane, Maharashtra. Open to Mumbai, Navi Mumbai, Thane or remote.",
  summary:
    "Python backend engineer with 2.5+ years shipping production software for businesses in India and Germany: Django and FastAPI services, PostgreSQL, SQLite and DuckDB data layers, bulk import pipelines, role-based access and real-time updates over WebSockets. I own the work end to end, from requirements and data modelling through testing, deployment and support. Looking for a backend or Python engineering role.",
  experience: [
    {
      role: "Freelance Software Engineer",
      org: "Self-employed, Mumbai",
      meta: "Clients in India and Germany",
      dates: "Apr 2024 – Present",
      bullets: [
        "Scoped, built, deployed and maintained software for six small businesses in India and Germany, plus two academic conference websites.",
        "Shipped a billing system for a trading company as an Electron desktop app and a Capacitor Android app (React, TypeScript, SQLite): GST tax invoices, quotations, proforma invoices and delivery challans, with versioned installers and auto-updates, now on version 5.",
        "Built a Django and PostgreSQL call-center CRM: CSV/XLSX lead import with column mapping, role-scoped views for admins, team leaders and agents, GST invoice PDFs, and a live break monitor over WebSockets (Django Channels).",
        "Built business websites on Cloudflare Workers and Vercel (Next.js, Astro) with WhatsApp lead capture, structured data for search, and Playwright tests, including a bilingual English/German site for a Germany-based trading startup.",
      ],
    },
    {
      role: "Full Stack Developer",
      org: "Brandenbed Living Spaces UG, Berlin, Germany",
      meta: "Remote contract",
      dates: "Sep 2025 – Nov 2025",
      bullets: [
        "Built backend modules and REST APIs for the company's internal property-management application in Django and Django REST Framework.",
        "Implemented data access scoped by employee role and the staff dashboards built on it.",
        "Worked directly with the Berlin-based founders, reporting progress and adjusting scope as needs changed.",
      ],
    },
  ],
  projects: [
    {
      name: "Co-living property platform",
      href: "/work/coliving-platform",
      meta: "Client project. Python, Django, Django REST Framework, PostgreSQL",
      bullets: [
        "Property management built around the bed as the unit of rent (17 Django apps, 45+ models): contracts created in atomic transactions, expiring invitation tokens that reserve a bed, per-module CRUD permissions, tenant and landlord portals, and scheduled commands for recurring rent and reminders.",
      ],
    },
    {
      name: "NOVEM, e-commerce analytics engine",
      href: "/work/novem",
      meta: "Open source. Python, FastAPI, DuckDB, SQLite, pandas, Prophet",
      bullets: [
        "Local-first FastAPI engine (~170 endpoints across 23 routers) that turns store exports into KPIs, RFM segments, churn and lifetime-value models and Prophet forecasts.",
        "DuckDB for analytics, SQLite for settings and import lineage; import pipeline for CSV, Excel, Shopify and PostgreSQL with customer PII hashed on import; local Ollama RAG assistant; CI runs Ruff and pytest.",
      ],
    },
  ],
  skills: [
    { group: "Languages", items: "Python, SQL, TypeScript, JavaScript" },
    { group: "Backend", items: "Django, Django REST Framework, FastAPI, Flask, Django Channels, REST APIs, WebSockets" },
    { group: "Databases & data", items: "PostgreSQL, SQLite, DuckDB, Elasticsearch, pandas, Prophet, Ollama (RAG)" },
    {
      group: "Testing & deployment",
      items: "pytest, Playwright, Ruff, GitHub Actions, Git, Cloudflare Workers, Vercel, PyInstaller",
    },
    { group: "Frontend", items: "React, Next.js, Astro, Tailwind CSS" },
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
