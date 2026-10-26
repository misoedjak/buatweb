import { CapabilityItem, ExperienceItem, ToolkitGroup, LabExperiment } from "@/types/portfolio";

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: "01",
    title: "Full-Stack Web & SaaS Platforms",
    deliverable: "Custom Web Apps · E-Commerce · Client Portals",
    description:
      "End-to-end web applications, online stores, and internal business portals built with React, Next.js, TypeScript, PHP/Laravel, and Python.",
    clientOutcome: "Turn manual business operations into fast, reliable web platforms that customers and staff love using.",
    clusterFocus: ["cluster-cab-store", "cluster-nova"],
  },
  {
    number: "02",
    title: "AI Assistants & Workflow Automation",
    deliverable: "Custom RAG Chatbots · Document Search · Process Automation",
    description:
      "Private AI assistants trained on your company's real documents (RAG), plus automated pipelines that eliminate repetitive spreadsheet and admin work.",
    clientOutcome: "Cut hours of manual lookup and administrative busywork while keeping your company data secure and role-protected.",
    clusterFocus: ["cluster-lighthouse", "cluster-cab-ops"],
  },
  {
    number: "03",
    title: "Cross-Platform Mobile & Web Apps",
    deliverable: "iOS/Android/Web Apps (Flutter) · Local WASM Databases",
    description:
      "High-performance mobile and web applications built from unified codebases using Flutter, Dart, React, and WebAssembly SQLite.",
    clientOutcome: "Launch one cohesive product across phones, tablets, and browsers with offline-ready speed.",
    clusterFocus: ["cluster-lighthouse", "cluster-cab-eraport"],
  },
  {
    number: "04",
    title: "EdTech, Online Courses & Grading Portals",
    deliverable: "LMS Platforms · Computer-Based Testing (CBT) · E-Raport Systems",
    description:
      "Complete learning and academic platforms with structured chapters, timed exams, automatic grading, mastery thresholds, and one-click school report cards.",
    clientOutcome: "Scale your school or course business with automated student onboarding, grading, and official report cards.",
    clusterFocus: ["cluster-nova", "cluster-cab-eraport"],
  },
  {
    number: "05",
    title: "Interactive Brand & Event Experiences",
    deliverable: "3D WebGL Showcases · Stage Configurators · High-Impact Websites",
    description:
      "Memorable, studio-grade websites with real-time 3D visuals, HTML5 Canvas animations, and interactive product configurators that stand out from templates.",
    clientOutcome: "Capture immediate buyer trust and turn casual website visitors into high-intent client inquiries.",
    clusterFocus: ["cluster-maganta", "cluster-cab-ops"],
  },
  {
    number: "06",
    title: "Payment Gateways & Payroll Automation",
    deliverable: "QRIS / Virtual Account Checkout · BCA Multi-Payroll · Discord Sync",
    description:
      "Fault-tolerant payment integrations (Midtrans, DOKU), automated BCA bank payroll generators, and self-healing database architectures.",
    clientOutcome: "Accept customer payments 24/7 with automatic order activation and turn days of payroll prep into minutes.",
    clusterFocus: ["cluster-cab-store", "cluster-cab-ops", "cluster-nova"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Founder & Lead Developer",
    organization: "Nova Academy",
    period: "2026–Present",
    location: "Indonesia · Commercial EdTech Startup",
    highlights: [
      "Founded and built an online learning startup helping university students master Discrete Mathematics.",
      "Engineered a complete Computer-Based Testing (CBT) platform with automated grading, step-by-step explanations, and a 75% mastery threshold.",
      "Integrated automated QRIS and Virtual Account payments (DOKU & Midtrans) plus instant Discord community role onboarding.",
      "Grew prospective student inquiries by 120% through free Chapter 1 trial previews and targeted digital positioning.",
    ],
    technologies: ["PHP", "React", "Tailwind CSS", "MySQL", "Midtrans", "DOKU", "Discord API"],
  },
  {
    role: "Full-Stack Developer",
    organization: "Sekolah Citra Anak Bangsa",
    period: "2023–Present",
    location: "Indonesia · Institutional Software & E-Commerce",
    highlights: [
      "Designed, built, and maintained 4 live production systems serving school leadership, teachers, finance staff, and 500+ parents.",
      "Launched CAB Online Bookstore (store.citraanakbangsa.com) with automated Midtrans checkout and E-Rapor (eraport.citraanakbangsa.com) for automated semester report cards.",
      "Achieved 100% teacher adoption across elementary and middle school with 99.9% portal uptime during peak grading periods.",
      "Built a Python/Pandas BCA Multi-Payroll automation tool that saves hundreds of administrative and finance hours annually.",
    ],
    technologies: ["React 18", "TypeScript", "FastAPI", "Flask", "Python", "SQLAlchemy", "Pandas"],
  },
  {
    role: "Informatics Educator & School Operator",
    organization: "Sekolah Citra Anak Bangsa",
    period: "Present",
    location: "Indonesia · Education & Technical Mentorship",
    highlights: [
      "Designed practical K–12 programming and computational thinking curricula teaching students Python, Scratch, and web development.",
      "Mentored 7 fellow teachers through the Indonesian government's PPG professional certification program, successfully securing their monthly stipends.",
      "Managed institutional Dapodik data operations and digital infrastructure.",
    ],
    technologies: ["Python", "Scratch", "Web Foundations", "Institutional Data Systems", "Technical Mentorship"],
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    index: "01",
    category: "Frontend & Interactive Web",
    description: "Fast, accessible user interfaces, responsive web apps, and interactive 3D/Canvas experiences.",
    items: [
      "React 18 & 19",
      "Next.js",
      "Vite",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Three.js / WebGL",
      "HTML5 Canvas",
      "GSAP Motion",
    ],
  },
  {
    index: "02",
    category: "Backend & Business APIs",
    description: "Secure server logic, automated payment webhooks, and scalable API architectures.",
    items: [
      "PHP / Laravel Architecture",
      "Python",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express",
      "REST APIs",
      "Payment Webhooks",
      "Idempotent Transactions",
    ],
  },
  {
    index: "03",
    category: "Mobile & Cross-Platform Apps",
    description: "Unified mobile and web applications with local offline-ready database storage.",
    items: [
      "Flutter (Mobile & Web)",
      "Dart",
      "WebAssembly (WASM)",
      "Drift Local SQLite",
      "Responsive PWA",
    ],
  },
  {
    index: "04",
    category: "Databases & Data Integrity",
    description: "Structured relational databases, offline-ready local storage, and zero-downtime schema updates.",
    items: [
      "MySQL",
      "PostgreSQL",
      "SQLite & Drift WASM",
      "Redis Queues",
      "SQLAlchemy ORM",
      "Automated Migrations",
      "Self-Healing Schemas",
    ],
  },
  {
    index: "05",
    category: "AI Systems & Automation",
    description: "Document-grounded AI assistants, workflow bots, and automated data extraction pipelines.",
    items: [
      "RAG (Retrieval-Augmented Generation)",
      "Vector Search",
      "AI Agent Workflows",
      "Prompt Engineering",
      "Puppeteer Automation",
      "Pandas Data Pipelines",
    ],
  },
  {
    index: "06",
    category: "Payments, Cloud & Integrations",
    description: "Production deployment tools, Indonesian payment gateways, and real-time community APIs.",
    items: [
      "Midtrans Payment API",
      "DOKU Payment Gateway",
      "BCA Multi-Payroll Batch",
      "Discord Bot & Role API",
      "Git & GitHub",
      "Docker",
      "Vercel",
    ],
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "exp-01",
    code: "LAB 01 // AI AGENTS",
    title: "AI Co-Pilot & Guarded Agent Workflows",
    domain: "Applied AI Engineering",
    status: "ACTIVE R&D",
    summary:
      "Designing reliable AI assistants and coding workflows that follow strict business rules instead of guessing or hallucinating.",
    realWorldApplication:
      "Powers internal company knowledge assistants where employees can ask questions and get accurate, permission-checked answers cited directly from company SOPs.",
    technicalNotes: [
      "Deterministic query routing so AI agents only answer within verified domain boundaries",
      "Role-based permission checks before any document context is retrieved",
      "Multi-step verification harnesses built across 2026 OpenAI Codex & Antigravity engineering sessions",
    ],
    stack: ["RAG", "Agent Guardrails", "Prompt Architecture", "Vector Search"],
  },
  {
    id: "exp-02",
    code: "LAB 02 // BROWSER AUTOMATION",
    title: "Automated WhatsApp Workflow & Research Tool",
    domain: "Communication Automation",
    status: "PROTOTYPE ENGINE",
    summary:
      "A headless browser automation engine built with Node.js and Puppeteer to organize group metadata and automate repetitive communication workflows.",
    realWorldApplication:
      "Helps operations teams automate routine broadcast scheduling and group organization without manual copy-pasting.",
    technicalNotes: [
      "Session-persistent Chromium headless automation with rate-limiting safeguards",
      "Fault-tolerant DOM selectors and clean, structured data export",
      "Engineered in an isolated local environment with strict privacy boundaries",
    ],
    stack: ["Node.js", "Puppeteer", "whatsapp-web.js", "Chromium Headless"],
  },
  {
    id: "exp-03",
    code: "LAB 03 // ZERO-DOWNTIME DB",
    title: "Self-Healing Database & Payment Recovery",
    domain: "High-Availability Infrastructure",
    status: "LIVE IN PRODUCTION",
    summary:
      "An automated database manager and payment reconciler that repairs missing schema columns and syncs delayed payment webhooks automatically.",
    realWorldApplication:
      "Ensures paying customers on Nova Academy get immediate access to their courses even if a bank webhook arrives out of order or during a server update.",
    technicalNotes: [
      "Declarative SchemaManager automatically verifies and creates missing columns on request bootstrap",
      "Idempotent payment guards prevent double-charging or lost transaction states",
      "Eliminates manual SQL import errors across staging and production servers",
    ],
    stack: ["PHP", "MySQL", "Idempotent Webhooks", "Zero-Downtime Migrations"],
  },
  {
    id: "exp-04",
    code: "LAB 04 // DATA & FEASIBILITY",
    title: "Big Data Systems & Industrial Feasibility Modeling",
    domain: "Data & Business Analytics",
    status: "APPLIED RESEARCH",
    summary:
      "Analytical frameworks evaluating high-volume database architectures (5Vs of Big Data), SME accounting workflows, and unit-economics feasibility.",
    realWorldApplication:
      "Bridges software engineering decisions with financial ROI—ensuring technical architectures match real business budgets and growth targets.",
    technicalNotes: [
      "Comparative analysis of high-throughput transaction pipelines (Volume, Velocity, Variety, Veracity, Value)",
      "Quantitative industrial feasibility and unit-economics modeling",
      "Practical digital marketing and conversion funnel analysis for SMEs",
    ],
    stack: ["Data Architecture", "Feasibility Analysis", "Unit Economics", "Python"],
  },
  {
    id: "exp-05",
    code: "LAB 05 // DEFENSIVE UX",
    title: "Human-First & Anti-Spam Authentication UX",
    domain: "Product & Security Design",
    status: "LIVE IN PRODUCTION",
    summary:
      "Combining calm, trustworthy user interfaces with multi-layer bot protection (invisible honeypots, IP rate limits, and transparent countdown timers).",
    realWorldApplication:
      "Protects public sign-up and password-reset forms from spam bots and mailbox bombing without annoying real human customers with frustrating CAPTCHAs.",
    technicalNotes: [
      "5-layer Defense-in-Depth: Honeypot trap, IP velocity gate, 60s target cooldown, hourly quota, and client debounce",
      "RFC 5322 base64-chunked transactional email formatting for high inbox deliverability",
      "Clear, honest countdown timers so users always know the exact status of their request",
    ],
    stack: ["Defensive UX", "Security Architecture", "RFC 5322 Email", "Conversion Design"],
  },
];
