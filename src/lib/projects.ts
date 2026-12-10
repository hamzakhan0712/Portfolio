export type Shot = { src: string; alt: string };

/** Filters for the work grid. A project can sit in more than one. */
export const categories = [
  { id: "backend", label: "Backend systems" },
  { id: "apps", label: "Product apps" },
  { id: "web", label: "Websites" },
] as const;
export type Category = (typeof categories)[number]["id"];
export type Clip = { name: string; title: string };

export type Project = {
  slug: string;
  title: string;
  /** Shorter name for tight spaces such as the bento tiles and pager. */
  short: string;
  kind: string;
  tags: Category[];
  /** One line for compact tiles. */
  tagline: string;
  summary: string;
  role: string;
  /** The role in a few words, for tile footers. */
  roleShort: string;
  product: string;
  code: { label: string; href?: string };
  live?: string;
  /**
   * Measured results from the client's own use, such as invoices issued or hours saved.
   * Leave empty until the numbers are known; the section only shows when there are some.
   */
  outcomes?: { value: string; label: string }[];
  /** A quote from the client, used only with their permission. */
  testimonial?: { quote: string; name: string; role: string };
  stack: string[];
  highlights: string[];
  facts: { value: string; label: string }[];
  gallery: Shot[];
  clips: Clip[];
  /** Still image for tiles and the video poster, when the default poster is not representative. */
  cover?: string;
  /** Portrait clips (9:16) render narrower in the clip grid. */
  portraitClips?: string[];
};

const g = (slug: string, file: string, alt: string): Shot => ({
  src: `/work/${slug}/gallery/${file}.jpg`,
  alt,
});

export const projects: Project[] = [
  {
    slug: "novem",
    title: "NOVEM, an analytics engine for online stores",
    short: "NOVEM",
    kind: "Personal product, open source",
    tags: ["backend", "apps"],
    tagline: "Local-first analytics: KPIs, segments and forecasts, all offline",
    summary:
      "A local-first analytics engine for small online stores. It turns sales exports into KPIs, customer segments, forecasts and plain-language findings, with nothing leaving the owner's laptop.",
    role: "Sole developer, design to release",
    roleShort: "Sole developer",
    product: "Windows desktop app with a Python engine",
    code: {
      label: "Source on GitHub",
      href: "https://github.com/hamzakhan0712/Novem---E-Commerce-Intelligence-Platform",
    },
    stack: ["FastAPI", "DuckDB", "SQLite", "pandas", "Prophet", "Ollama", "pytest", "Tauri"],
    highlights: [
      "FastAPI engine with about 170 endpoints across 23 routers",
      "DuckDB for analytics, SQLite for app state, split by workload",
      "Customer names and emails hashed on import, never stored raw",
    ],
    facts: [
      { value: "~170", label: "API endpoints" },
      { value: "23", label: "FastAPI routers" },
      { value: "95k", label: "rows load in seconds" },
    ],
    gallery: [
      g("novem", "01-dashboard", "Dashboard with revenue, orders, customers and order value against the previous 30 days"),
      g("novem", "02-data-viewer", "Data viewer showing the imported orders table"),
      g("novem", "03-customer-segments", "Customer segments from champions to lost, built from buying history"),
      g("novem", "04-customers-at-risk", "At-risk customers, each scored for their chance of buying again"),
      g("novem", "05-wasted-ad-spend", "Ad campaigns still spending on out-of-stock products"),
      g("novem", "06-recommended-actions", "Recommended actions with what each one could be worth"),
      g("novem", "07-what-if-simulator", "What-if simulator projecting revenue from price and customer changes"),
      g("novem", "08-revenue-forecast", "30-day revenue forecast with a shaded confidence band"),
      g("novem", "09-ask-your-data", "Assistant answering a plain-English question from the store's own data"),
    ],
    clips: [
      { name: "dashboard-at-a-glance", title: "Dashboard at a glance" },
      { name: "customers-at-risk", title: "Customers at risk" },
      { name: "wasted-ad-spend", title: "Wasted ad spend" },
      { name: "recommended-actions", title: "Recommended actions" },
      { name: "what-if-simulator", title: "What-if simulator" },
      { name: "revenue-forecast", title: "Revenue forecast" },
    ],
  },
  {
    slug: "coliving-platform",
    title: "Co-living property platform",
    short: "Co-living platform",
    kind: "Client project, Django web app",
    tags: ["backend"],
    tagline: "Bed-level rent, contracts and portals for a co-living operator",
    summary:
      "Property management for an operator that rents beds, not flats. Every bed has its own rent, deposit, status and contract, and tenants and landlords get their own portals.",
    role: "Planning, data model and full development",
    roleShort: "Data model and full build",
    product: "Web app with staff, tenant and landlord portals",
    code: { label: "Private client code" },
    stack: ["Django", "Django REST Framework", "PostgreSQL", "Gunicorn", "WhiteNoise"],
    highlights: [
      "17 Django apps and over 45 models, built around the bed as the unit of rent",
      "Contracts created inside a transaction, with checks against double booking",
      "Recurring rent, reminders and overdue status run as scheduled commands",
    ],
    facts: [
      { value: "45+", label: "Django models" },
      { value: "200+", label: "permission checks" },
      { value: "3", label: "portals: staff, tenant, landlord" },
    ],
    gallery: [
      g("coliving-platform", "01-dashboard", "Owner dashboard with income, occupancy, rent collected and open tickets"),
      g("coliving-platform", "02-bed-spaces", "A room's beds, each with its own rent and status"),
      g("coliving-platform", "03-send-invitation", "Sending an invitation for one specific free bed"),
      g("coliving-platform", "04-tenant-registration", "The prospect's registration form, opened from the invitation link"),
      g("coliving-platform", "05-application-review", "An application waiting for review, next to the bed applied for"),
      g("coliving-platform", "06-payments", "Payments: collected, upcoming, pending and overdue"),
      g("coliving-platform", "07-tenant-portal", "The tenant's portal with amount due and next rent date"),
      g("coliving-platform", "08-landlord-portal", "The landlord's portal, limited to their own buildings"),
      g("coliving-platform", "09-support", "A support ticket with priority, owner and deadline"),
    ],
    clips: [
      { name: "owner-dashboard", title: "Owner dashboard" },
      { name: "bed-tracking", title: "Bed-by-bed tracking" },
      { name: "invite-tenant-to-bed", title: "Invite a tenant to a bed" },
      { name: "rent-payments", title: "Rent payments" },
      { name: "tenant-and-landlord-portals", title: "Tenant and landlord portals" },
      { name: "support-tickets", title: "Support tickets" },
    ],
  },
  {
    slug: "call-center-crm",
    title: "Call-center CRM",
    short: "Call-center CRM",
    cover: "/work/call-center-crm/gallery/01-dashboard.jpg",
    kind: "Client project, Django web app",
    tags: ["backend"],
    tagline: "Leads, calls, payments and GST invoices for a sales team",
    summary:
      "Lead, call and payment management for an outbound sales team, from importing lead lists to issuing GST invoices.",
    role: "Sole developer, requirements to support",
    roleShort: "Sole developer",
    product: "Web app for admins, team leaders and agents",
    code: { label: "Private client code" },
    stack: ["Django", "PostgreSQL", "Django Channels", "WebSockets", "pandas"],
    highlights: [
      "One set of views for three roles, with each role's data scoped in the query",
      "CSV and Excel import with column mapping, duplicate checks and history",
      "A live break monitor pushed to supervisors over WebSockets",
    ],
    facts: [
      { value: "3", label: "roles, one set of views" },
      { value: "Live", label: "break monitor over WebSockets" },
      { value: "GST", label: "invoices from payments" },
    ],
    gallery: [
      g("call-center-crm", "01-dashboard", "Owner dashboard with total sales, paid customers, new leads and attendance"),
      g("call-center-crm", "02-lead-import-mapping", "Mapping a lead file's columns to lead fields before import"),
      g("call-center-crm", "03-assign-leads", "Selecting fresh leads and assigning them to a team"),
      g("call-center-crm", "04-dispose-call", "Logging a call outcome with a reminder and a remark"),
      g("call-center-crm", "05-break-monitor", "Break monitor showing who is on a break right now"),
      g("call-center-crm", "06-paid-customers", "Paid customers waiting to be verified"),
      g("call-center-crm", "07-invoice-pdf", "GST invoice PDF with tax split and amount in words"),
      g("call-center-crm", "08-sales-leaderboard", "Agents ranked against their monthly sales target"),
      g("call-center-crm", "09-reports", "Call outcomes for one agent, outcome by outcome"),
    ],
    clips: [
      { name: "owner-dashboard", title: "Owner dashboard" },
      { name: "lead-import", title: "Lead import" },
      { name: "bulk-assign", title: "Bulk assign" },
      { name: "call-outcome-and-reminder", title: "Call outcome and reminder" },
      { name: "live-break-monitor", title: "Live break monitor" },
      { name: "payment-to-invoice", title: "Payment to invoice" },
      { name: "targets-attendance-reports", title: "Targets, attendance and reports" },
    ],
  },
  {
    slug: "sk-trading-billing",
    title: "S.K Trading billing app",
    short: "S.K Trading billing",
    kind: "Client project, desktop app",
    tags: ["apps"],
    tagline: "GST billing for Windows and Android, in daily use on v5.2",
    summary:
      "Quotations, proformas, GST tax invoices and delivery challans for a valve and pipe stockist. In daily use since launch and now on version 5.2.",
    role: "Sole developer, requirements to support",
    roleShort: "Sole developer",
    product: "Windows and Android billing app",
    code: { label: "Releases on GitHub", href: "https://github.com/InitCore006/shtrading-releases" },
    stack: ["React", "TypeScript", "Electron", "Capacitor", "SQLite", "Google Drive sync"],
    highlights: [
      "Electron desktop app and Capacitor Android app from one React codebase",
      "One document turns into a proforma, tax invoice or challan in a click",
      "CGST, SGST or IGST worked out from the customer's state",
      "Backed up to Google Drive and kept in step across devices",
    ],
    facts: [
      { value: "v5.2", label: "in daily use" },
      { value: "4", label: "document types, one flow" },
      { value: "30 days", label: "recycle bin for deletes" },
    ],
    gallery: [
      g("sk-trading-billing", "01-home-dashboard", "Home screen with what needs doing today"),
      g("sk-trading-billing", "02-where-we-sell", "Sales by state on a map of India"),
      g("sk-trading-billing", "03-quotation-stats", "Quotations sent, won, waiting and expired"),
      g("sk-trading-billing", "04-quotations", "Every quotation with its customer, GSTIN and total"),
      g("sk-trading-billing", "05-new-quotation", "A new quotation with the printed A4 page filling in as you type"),
      g("sk-trading-billing", "06-print-preview", "Print preview on the company letterhead"),
      g("sk-trading-billing", "07-waiting-for-advance", "Proformas still waiting for an advance payment"),
      g("sk-trading-billing", "08-tax-invoices-gst", "Tax invoices with paid status and GST state"),
      g("sk-trading-billing", "09-sales-by-month", "Sales by month with payments still to come in"),
    ],
    clips: [
      { name: "business-at-a-glance", title: "Business at a glance" },
      { name: "quotation-to-invoice", title: "Quotation to invoice" },
      { name: "live-a4-preview", title: "Live A4 preview" },
      { name: "advances-and-payments", title: "Advances and payments" },
      { name: "gst-ready-for-your-ca", title: "GST ready for the accountant" },
      { name: "backed-up-and-in-sync", title: "Backed up and in sync" },
    ],
  },
  {
    slug: "sk-trading-web",
    title: "S.K Trading website and marketing admin",
    short: "S.K Trading web",
    kind: "Client project, website and admin",
    tags: ["web"],
    tagline: "Quote-first catalogue with a WhatsApp marketing admin",
    summary:
      "A quote-first website for an industrial valves and pipes supplier in Navi Mumbai, with an admin for enquiries, stock, WhatsApp campaigns and social posts.",
    role: "Design and full development",
    roleShort: "Design and build",
    product: "Public website and private admin",
    code: { label: "Private client code" },
    stack: ["Next.js", "TypeScript", "WhatsApp", "Tailwind CSS"],
    highlights: [
      "Every enquiry arrives with the product filled in, a status and a follow-up",
      "Stock status set in the admin shows on the site within a minute",
      "WhatsApp campaigns to contacts picked by tag, city and consent",
    ],
    facts: [
      { value: "34", label: "products, searchable" },
      { value: "1 min", label: "from admin to live stock" },
      { value: "Ctrl K", label: "to any admin page" },
    ],
    portraitClips: ["reel-admin-9x16"],
    gallery: [
      g("sk-trading-web", "01-home-hero", "Home page with what the supplier stocks and a quote button"),
      g("sk-trading-web", "02-hero-product-finder", "Product finder in the first screen"),
      g("sk-trading-web", "03-products-search", "Live product search with category tabs"),
      g("sk-trading-web", "04-product-gate-valve", "Gate valve product page with sizes, grades and standards"),
      g("sk-trading-web", "05-contact-request-a-quote", "Request a quote form with the product already filled in"),
      g("sk-trading-web", "06-admin-dashboard", "Admin dashboard with what needs attention this week"),
      g("sk-trading-web", "07-admin-enquiry-sheet", "An enquiry with status, note and follow-up reminder"),
      g("sk-trading-web", "08-admin-whatsapp-chat", "WhatsApp chats inside the admin"),
      g("sk-trading-web", "09-admin-campaign-new", "A new WhatsApp campaign with recipient count and preview"),
      g("sk-trading-web", "10-admin-post-new", "A social post generated from a product"),
    ],
    clips: [
      { name: "find-a-product", title: "Find a product" },
      { name: "request-a-quote", title: "Request a quote" },
      { name: "admin-dashboard", title: "Admin dashboard" },
      { name: "enquiry-to-followup", title: "Enquiry to follow-up" },
      { name: "stock-from-admin", title: "Stock from the admin" },
      { name: "whatsapp-campaign", title: "WhatsApp campaign" },
      { name: "social-post", title: "Social post from a product" },
      { name: "reel-admin-9x16", title: "The admin on a phone" },
    ],
  },
  {
    slug: "taj-metals",
    title: "Taj Metals product catalogue",
    short: "Taj Metals",
    kind: "Client project, website",
    tags: ["web"],
    tagline: "Industrial product catalogue that leads every buyer to WhatsApp",
    summary:
      "The website for a Mumbai supplier of industrial tubes and pipes. Buyers enquire on WhatsApp, so every product and every button leads there with the message already written.",
    role: "Design and full development",
    roleShort: "Design and build",
    product: "Catalogue website with buyer guides",
    code: { label: "Private client code" },
    live: "https://www.tajmetals.in",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Structured data"],
    highlights: [
      "Filters for category, material and standard that narrow the list instantly",
      "WhatsApp quotes that already name the product and ask for specs",
      "Structured data for the business, products and FAQs",
    ],
    facts: [
      { value: "6", label: "product categories" },
      { value: "1 tap", label: "to a pre-filled WhatsApp quote" },
      { value: "SEO", label: "guides, schema and sitemap" },
    ],
    gallery: [
      g("taj-metals", "01-home-hero", "Home page with GSTIN, location and a WhatsApp button"),
      g("taj-metals", "02-product-categories", "Six product categories, each with its own page"),
      g("taj-metals", "03-products-filtered", "Products filtered by material"),
      g("taj-metals", "04-product-page", "Product page with photo and specifications"),
      g("taj-metals", "05-product-specs", "Key features and applications in plain lists"),
      g("taj-metals", "06-whatsapp-product-quote", "A WhatsApp chat that already names the product"),
      g("taj-metals", "07-faq", "Common questions on delivery, standards and certificates"),
      g("taj-metals", "08-industries", "Industries the supplier serves"),
      g("taj-metals", "09-blog-post", "A buyer guide on materials and grades"),
    ],
    clips: [
      { name: "homepage", title: "Homepage" },
      { name: "product-filters", title: "Product filters" },
      { name: "whatsapp-product-quote", title: "WhatsApp product quote" },
      { name: "why-and-industries", title: "Why Taj Metals, and industries" },
      { name: "faq", title: "FAQ" },
      { name: "buyer-guides", title: "Buyer guides" },
    ],
  },
  {
    slug: "logxivia",
    title: "Logxivia, a bilingual consultancy website",
    short: "Logxivia",
    kind: "Client project, website",
    tags: ["web"],
    tagline: "Bilingual English and German site for a consultancy",
    summary:
      "An English and German website for a Germany-based consultancy that connects European and Indian businesses. One clear offer, a clear process and one way to start.",
    role: "Design and full development",
    roleShort: "Design and build",
    product: "Bilingual marketing website",
    code: { label: "Private client code" },
    live: "https://logxivia.com",
    stack: ["Next.js", "TypeScript", "i18n", "Tailwind CSS"],
    highlights: [
      "Every section, the imprint and the privacy policy in English and German",
      "A four-step process visitors click through",
      "Essential cookies only, and a hidden spam trap on the enquiry form",
    ],
    facts: [
      { value: "EN / DE", label: "on the same page" },
      { value: "4", label: "step process, interactive" },
      { value: "0", label: "tracking cookies" },
    ],
    gallery: [
      g("logxivia", "01-hero", "Hero with the main action, request a consultation"),
      g("logxivia", "02-services", "Four services, each stated in plain words"),
      g("logxivia", "03-how-we-work-step-3", "Step three of the four-step process"),
      g("logxivia", "04-industries", "The four sectors the consultancy specialises in"),
      g("logxivia", "05-approach", "The firm's approach, advisory rather than a broker"),
      g("logxivia", "06-founder", "The founder section"),
      g("logxivia", "07-contact-form", "Enquiry form with privacy consent"),
      g("logxivia", "08-hero-german", "The same hero in German"),
      g("logxivia", "09-imprint", "Imprint page"),
    ],
    clips: [
      { name: "offer-and-services", title: "Offer and services" },
      { name: "four-step-process", title: "Four-step process" },
      { name: "who-and-industries", title: "Who it's for" },
      { name: "approach-and-founder", title: "Approach and founder" },
      { name: "enquiry-form", title: "Enquiry form" },
      { name: "english-and-german", title: "English and German" },
    ],
  },
];

export const otherWork = [
  {
    title: "FlaskSearch-API",
    body: "A small Flask API with Elasticsearch full-text search across several fields, and document indexing through a POST endpoint.",
    stack: "Flask, Elasticsearch",
    href: "https://github.com/hamzakhan0712/FlaskSearch-API",
  },
  {
    title: "Key2YourHome",
    body: "Property listings run from a Google Sheet, moving to Cloudflare D1 and R2 with a private admin.",
    stack: "Astro, Cloudflare Workers",
    href: "https://key2yourhome.net",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/**
 * Where the videos are served from. Unset, they come from public/work. Set NEXT_PUBLIC_MEDIA_URL to a
 * storage bucket (for example a Cloudflare R2 public URL) after running `npm run media:upload`, and the
 * site loads every .mp4 from there with the same paths. Images and captions always stay on the site.
 */
export const mediaOrigin = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(/\/$/, "");

export function media(slug: string) {
  const base = `/work/${slug}`;
  const video = `${mediaOrigin}${base}`;
  return {
    poster: getProject(slug)?.cover ?? `${base}/poster.jpg`,
    preview: `${video}/preview.mp4`,
    walkthrough: `${video}/walkthrough.mp4`,
    captions: `${base}/captions.vtt`,
    og: `${base}/og.png`,
    clip: (name: string) => ({ src: `${video}/features/${name}.mp4`, poster: `${base}/features/${name}.jpg` }),
  };
}
