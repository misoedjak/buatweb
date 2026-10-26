import { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "lighthouse-suite",
    title: "LIGHTHOUSE SUITE",
    category: "AI Workspace · Mobile & Web App",
    role: "Lead Systems & AI Architect",
    year: "2026",
    projectStatus: "Multi-Platform Product Suite",
    audience: "Organizations, Teams & Operations Leaders",
    headline: "Intelligence, connected.",
    description:
      "An all-in-one workspace app for mobile and web that unites team scheduling, presentation planning, and an AI assistant that answers questions using only verified internal documents.",
    problemSolved:
      "Replaces scattered calendars, slide decks, and unreliable AI chatbots with one fast, offline-capable workspace where every team member only sees what their role permits.",
    technologies: [
      "Flutter",
      "Dart",
      "Python",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "WebAssembly",
      "SQLite",
    ],
    coreFeatures: [
      "Unified Mobile & Web App (Flutter) with instant offline-ready speed",
      "Smart AI Knowledge Assistant grounded in verified internal documents (RAG)",
      "Role-Based Access Control so team members only access authorized data",
      "Interactive Schedule Planner & Presentation Deck Builder",
      "Dedicated Web Admin Dashboard for managing users, roles, and content",
      "Local browser database engine (WebAssembly SQLite) for zero-lag search",
    ],
    clusterId: "cluster-lighthouse",
    clusterCoordinates: [-2.8, 1.4, 0.8],
    accentColor: "#A6D8CD",
    visuals: [
      {
        src: "/images/projects/lighthouse/home-dark.png",
        title: "Unified Workspace Dashboard (Dark Theme)",
        caption:
          "Real product screen showing a team member's daily schedule, active assignments, and quick-access workspace tools in one calm view.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/planner-dark.png",
        title: "Team Schedule & Assignment Planner",
        caption:
          "Real product screen for coordinating team events, assigning roles, and tracking readiness without spreadsheet chaos.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/sermon-deck-dark.png",
        title: "Live Presentation & Slide Deck Builder",
        caption:
          "Real product screen allowing speakers and teams to build, organize, and preview presentation slides right inside the app.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/planner-context.png",
        title: "Role-Based Task Inspector & Permissions",
        caption:
          "Real product screen showing granular assignment details and role-specific permissions.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Lighthouse Suite was built for organizations that need a single, reliable place to plan events, coordinate team schedules, prepare presentation decks, and search internal knowledge—across both mobile phones and desktop browsers.",
      problemOrOpportunity:
        "Teams coordinating complex weekly operations often juggle four or five disconnected apps—one for schedules, another for slides, another for chat, and generic AI tools that either hallucinate answers or accidentally expose sensitive leadership documents.",
      engineeringApproach:
        "We designed a three-part ecosystem: (1) A cross-platform Flutter app for iOS, Android, and Web powered by a local WebAssembly SQLite database so screens load instantaneously; (2) A guarded AI Knowledge Assistant (RAG) that checks a user's role permissions before retrieving answers from internal documents; and (3) Spaces-Admin, a dedicated web control center for administrators.",
      architectureLayers: [
        {
          layer: "01 / USER EXPERIENCE (MOBILE & WEB)",
          component: "Flutter App + Instant Local Database",
          specification:
            "Single codebase running natively on mobile and web with an embedded WebAssembly SQLite worker so schedules and slides open with zero loading spinners.",
        },
        {
          layer: "02 / AI KNOWLEDGE ASSISTANT",
          component: "Permission-Aware RAG Engine",
          specification:
            "Routes user questions through a strict query map and role-based access filter so the AI only cites approved, accurate organizational documents.",
        },
        {
          layer: "03 / ADMIN CONTROL CENTER",
          component: "Spaces-Admin Web Portal",
          specification:
            "Vite + TypeScript management dashboard enabling leaders to oversee workspaces, permissions, and content updates.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "3 Apps in 1",
          label: "Complete Ecosystem",
          context:
            "Mobile/Web Workspace App, Guarded AI Assistant, and Admin Control Portal working seamlessly together.",
        },
        {
          metric: "Instant Load",
          label: "Offline-Ready Speed",
          context:
            "Powered by an in-browser WebAssembly SQLite engine for lag-free planning and search.",
        },
        {
          metric: "100% Role-Safe",
          label: "Guarded AI Answers",
          context:
            "Every AI response is filtered by the user's role permissions before retrieving internal knowledge.",
        },
      ],
      visualMode: "knowledge-graph",
    },
  },
  {
    number: "02",
    slug: "nova-academy",
    title: "NOVA ACADEMY",
    category: "EdTech SaaS · Online Learning Platform",
    role: "Founder & Lead Developer",
    year: "2026",
    projectStatus: "Live Commercial EdTech Startup",
    audience: "University Students & Independent Learners",
    headline: "Making complex learning accessible.",
    description:
      "A commercial online learning and exam platform that helps university students master Discrete Mathematics through step-by-step lessons, automated practice quizzes, instant QRIS/bank checkout, and live Discord mentoring.",
    problemSolved:
      "Students often fall behind in university math because passive video courses don't test real understanding. Nova Academy enforces mastery (requiring a 75%+ quiz score to unlock final evaluations) and automates payment-to-classroom access in seconds.",
    technologies: [
      "PHP",
      "Laravel-style architecture",
      "React",
      "Tailwind CSS",
      "MySQL",
      "Redis",
      "Midtrans",
      "DOKU",
      "Discord API",
    ],
    coreFeatures: [
      "Complete 10-Chapter University Discrete Mathematics Curriculum (Free Chapter 1 preview)",
      "Computer-Based Testing (CBT) with instant grading & step-by-step answer explanations",
      "Smart Mastery Gating: Students must score ≥ 75% on Chapters 1–4 to unlock the Chapter 5 Final Exam",
      "Automated QRIS & Virtual Account Checkout (DOKU & Midtrans) with instant course activation",
      "Automatic Discord Community Sync that grants private mentoring roles upon enrollment",
      "Self-Healing Database Engine that updates tables automatically without site downtime",
    ],
    clusterId: "cluster-nova",
    clusterCoordinates: [2.9, 1.2, 0.4],
    accentColor: "#A6C5E4",
    visuals: [
      {
        src: "/images/projects/nova/curriculum.jpg",
        title: "Structured 10-Chapter Mathematics Curriculum",
        caption:
          "Students progress from foundational Number Theory and Logic to Graph Theory and Trees with clear mastery milestones.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/liveclass.jpg",
        title: "Integrated Discord Mentoring & Student Support",
        caption:
          "Enrolled students automatically receive verified Discord roles for direct Q&A and exam preparation support.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/flexible.jpg",
        title: "On-Demand CBT Practice & Answer Breakdowns",
        caption:
          "Interactive quizzes grade answers immediately and explain the exact mathematical reasoning behind every question.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Nova Academy is an educational startup I founded and engineered to help university students conquer Discrete Mathematics—one of Computer Science's toughest foundational subjects—through structured reading modules, interactive computer-based testing (CBT), and direct mentor support.",
      problemOrOpportunity:
        "Students buying standard video courses often skim chapters without practicing, then fail their university exams. On the business side, manual bank-transfer verification and manual student onboarding create frustrating delays for learners eager to start studying.",
      engineeringApproach:
        "I built a complete commercial learning platform from scratch: Chapter 1 is open as a free trial so students can experience the platform risk-free. Purchasing a learning package via QRIS or Virtual Account (DOKU/Midtrans) automatically unlocks Chapters 2–4 and assigns the student's Discord mentoring role. To guarantee real learning, the platform's mastery engine (`CurriculumProgressionService`) only unlocks the Chapter 5 Capstone Exam once the student scores at least 75% (KKM 75) on Chapters 1–4.",
      architectureLayers: [
        {
          layer: "01 / STUDENT LEARNING & CBT ENGINE",
          component: "Mastery-Gated Curriculum (Chapters 1–10)",
          specification:
            "Interactive multiple-choice CBT engine with timer controls, instant score calculation, detailed answer explanations, and a 75% passing threshold.",
        },
        {
          layer: "02 / AUTOMATED CHECKOUT & ONBOARDING",
          component: "DOKU & Midtrans Webhooks + Discord Sync",
          specification:
            "Fault-tolerant payment callbacks that activate student packages immediately and sync Discord community roles without manual admin work.",
        },
        {
          layer: "03 / ZERO-DOWNTIME RELIABILITY",
          component: "Self-Healing Database & Payment Recovery",
          specification:
            "Automated schema verification (`SchemaManager`) and lazy payment reconciliation ensure students never get locked out after paying.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "+120%",
          label: "Student Inquiries",
          context:
            "Growth in prospective student inquiries achieved through targeted curriculum positioning and free Chapter 1 previews.",
        },
        {
          metric: "10 Chapters",
          label: "Full Math Syllabus",
          context:
            "Covers Numbers, Algebra, Logic, Quantifiers, Boolean Algebra, Sets, Relations, Functions, Combinatorics & Graphs.",
        },
        {
          metric: "75% Mastery",
          label: "Automated Exam Gate",
          context:
            "Ensures students genuinely master foundational chapters before unlocking capstone evaluations.",
        },
      ],
      visualMode: "curriculum-blocks",
    },
  },
  {
    number: "03",
    slug: "maganta-creo",
    title: "MAGANTA KREASI × CREO PRODUCTION",
    category: "Creative Web Experience · Event Production",
    role: "Creative Technologist & Frontend Architect",
    year: "2026",
    projectStatus: "Interactive Brand & Client Configurator",
    audience: "Concert Promoters, Corporate Event Planners & Brands",
    headline: "Where production meets interaction.",
    description:
      "An interactive showcase and real-time stage configurator built for a premier event production partnership—allowing corporate and festival clients to customize stage sizes, lighting rigs, sound systems, and LED video walls directly in their browser.",
    problemSolved:
      "Event production agencies usually send static PDF brochures that fail to convey the scale and energy of live staging. This platform turns a passive brochure into an interactive 'Experience Designer' that captures high-intent client leads.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "Canvas API",
      "Font Awesome",
    ],
    coreFeatures: [
      "Interactive 'Experience Designer' where clients configure their own event stage",
      "Real-time customization of Stage Scale, Ambient Lighting, Sound Rigs & LED Videotrons",
      "60fps Cursor-Reactive HTML5 Canvas background that responds to mouse movement",
      "Curated Production Archive for Festival Main Stages, Exhibition Booths & Gala Seminars",
      "Unified Dual-Brand Identity uniting Maganta Kreasi (Creative) and Creo Production (Technical)",
      "Fast, zero-bloat vanilla JavaScript engineering for instant mobile & desktop loading",
    ],
    clusterId: "cluster-maganta",
    clusterCoordinates: [-2.4, -1.5, 1.1],
    accentColor: "#F2F0EA",
    visuals: [
      {
        src: "/images/projects/maganta/festival_stage.jpg",
        title: "Festival Main Stage Production",
        caption:
          "Large-scale outdoor festival staging with dual line-array sound towers, synchronized beam lighting, and high-brightness LED walls.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/maganta/exhibition_booth.jpg",
        title: "Custom Corporate Exhibition Pavilion",
        caption:
          "Bespoke architectural booth fabrication and ambient brand lighting for major trade exhibitions.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/maganta/corporate_seminar.jpg",
        title: "Executive Gala & Conference Staging",
        caption:
          "Panoramic widescreen LED videotron backdrop and precision audio engineering for corporate summits.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Maganta Kreasi (creative event direction) and Creo Production (sound, lighting, rigging, and LED videotron engineering) needed a flagship digital presence that immediately proved their technical sophistication to festival promoters and corporate brands.",
      problemOrOpportunity:
        "When corporate clients plan a gala seminar, exhibition booth, or music festival, they struggle to visualize how stage dimensions, lighting moods, and LED screen configurations come together—leading to slow back-and-forth sales calls.",
      engineeringApproach:
        "Instead of a standard agency template, we built an immersive, theater-inspired digital experience featuring an interactive 'Experience Designer' configurator. Visitors can switch between event types (Festival Stage, Exhibition Pavilion, Corporate Gala), toggle lighting and LED wall setups, and explore verified production photography over a custom 60fps cursor-reactive canvas.",
      architectureLayers: [
        {
          layer: "01 / CLIENT STAGE CONFIGURATOR",
          component: "Interactive Experience Designer",
          specification:
            "Allows prospective event clients to select stage dimensions, lighting atmospheres, audio arrays, and LED videotron specifications before requesting a quote.",
        },
        {
          layer: "02 / IMMERSIVE MOTION ENGINE",
          component: "60fps HTML5 Canvas & Magnetic Cursor",
          specification:
            "Custom requestAnimationFrame physics loop creating a stage-lighting atmosphere that reacts smoothly to cursor movement.",
        },
        {
          layer: "03 / DUAL-BRAND STORYTELLING",
          component: "Maganta (Creative) × Creo (Technical)",
          specification:
            "Clearly communicates how creative concept design and heavy audiovisual hardware unite under one production roof.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "Interactive",
          label: "Stage Configurator",
          context:
            "Turns passive website visitors into engaged leads by letting them design their event setup live.",
        },
        {
          metric: "3 Event Tiers",
          label: "Production Showcase",
          context:
            "Dedicated configurations for Outdoor Festivals, Corporate Exhibitions, and Executive Galas.",
        },
        {
          metric: "Zero-Bloat",
          label: "Instant Performance",
          context:
            "Built with pure modern ES6+ JavaScript and HTML5 Canvas for immediate load times.",
        },
      ],
      visualMode: "stage-rig",
    },
  },
  {
    number: "04",
    slug: "cab-bookstore",
    title: "CAB ONLINE BOOKSTORE",
    category: "E-Commerce Platform · Automated Payment System",
    role: "Full-Stack Developer",
    year: "2024–2026",
    projectStatus: "Live E-Commerce (store.citraanakbangsa.com)",
    audience: "500+ Parents, Students & School Inventory Staff",
    headline: "Annual school textbook shopping, automated.",
    description:
      "The official online bookstore for Sekolah Citra Anak Bangsa (store.citraanakbangsa.com) where parents select their child's grade level, order complete textbook bundles, and pay instantly via QRIS or Virtual Account (Midtrans).",
    problemSolved:
      "Replaced chaotic paper order forms, long school queues, and manual WhatsApp bank-receipt checking with a 24/7 online store that confirms payments and tracks book inventory automatically.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "Midtrans API",
    ],
    coreFeatures: [
      "Grade-Level Book Bundle Selector (Elementary, Middle & High School packages)",
      "Automated QRIS, GoPay & Bank Virtual Account Checkout via Midtrans API",
      "Real-time Webhook Payment Verification (zero manual transfer screenshot checking)",
      "Live Stock & Order Fulfillment Dashboard for school bookroom staff",
      "Automated digital receipts and pickup status tracking for parents",
      "Engineered with React 18, TypeScript, and Python FastAPI for peak enrollment traffic",
    ],
    liveUrl: "https://store.citraanakbangsa.com",
    clusterId: "cluster-cab-store",
    clusterCoordinates: [2.5, -1.4, 0.9],
    accentColor: "#A6D8CD",
    visuals: [
      {
        title: "Interactive CAB Online Bookstore Checkout Preview",
        caption:
          "Interactive simulation of the parent grade-bundle selector, Midtrans QRIS/VA checkout flow, and automated order status.",
        type: "interactive-architecture",
      },
    ],
    caseStudy: {
      introduction:
        "CAB Online Bookstore (`store.citraanakbangsa.com`) is a dedicated e-commerce platform I engineered for Sekolah Citra Anak Bangsa so hundreds of parents can purchase their children's required textbooks and school supplies online in minutes.",
      problemOrOpportunity:
        "Every new school year, hundreds of parents had to fill out paper book lists, transfer money manually, and send WhatsApp screenshots to school staff—creating massive verification backlogs and inventory mix-ups.",
      engineeringApproach:
        "I built a modern full-stack e-commerce web application using React 18, TypeScript, and Vite on the frontend paired with a high-speed Python FastAPI and SQLAlchemy backend. By integrating Midtrans payment webhooks directly into the order database, parent payments via QRIS or Virtual Account are verified automatically in seconds and immediately queued for school pickup.",
      architectureLayers: [
        {
          layer: "01 / PARENT SHOPPING EXPERIENCE",
          component: "React 18 + TypeScript Storefront",
          specification:
            "Mobile-friendly catalog organized by school level and grade so parents can add every required textbook in a single tap.",
        },
        {
          layer: "02 / HIGH-SPEED E-COMMERCE API",
          component: "Python FastAPI + SQLAlchemy ORM",
          specification:
            "Handles concurrent cart checkouts, stock reservation, and order state transitions with zero race conditions.",
        },
        {
          layer: "03 / AUTOMATED PAYMENT SETTLEMENT",
          component: "Midtrans QRIS & Virtual Account Webhooks",
          specification:
            "Cryptographically verified payment callbacks mark orders as paid and generate pickup receipts automatically.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "100% Auto",
          label: "Payment Verification",
          context:
            "Eliminated manual WhatsApp transfer receipt checking through live Midtrans webhooks.",
        },
        {
          metric: "500+ Families",
          label: "Served Annually",
          context:
            "Streamlined textbook ordering across Elementary, Middle, and High School grades.",
        },
        {
          metric: "99.9%",
          label: "Peak Season Uptime",
          context:
            "Zero crashes during high-traffic back-to-school book ordering weeks.",
        },
      ],
      visualMode: "enterprise-surfaces",
    },
  },
  {
    number: "05",
    slug: "cab-eraport",
    title: "CAB E-RAPORT GRADING SYSTEM",
    category: "Academic Web Portal · Automated Report Cards",
    role: "Full-Stack Developer",
    year: "2023–2026",
    projectStatus: "Live School Portal (eraport.citraanakbangsa.com)",
    audience: "100% of Elementary & Middle School Teachers & Principals",
    headline: "From raw scores to official report cards in one click.",
    description:
      "The official academic grading and electronic report card platform for Sekolah Citra Anak Bangsa (eraport.citraanakbangsa.com)—used by 100% of elementary and middle school teachers to input scores, calculate final grades, and generate standardized semester report cards.",
    problemSolved:
      "Teachers previously spent weeks at the end of every semester copying grades between broken Excel formulas and Word templates. E-Raport centralizes all subject scores, homeroom notes, and attendance into one error-free web portal.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Flask",
      "Python",
      "SQLAlchemy",
      "Relational DB",
    ],
    coreFeatures: [
      "100% Daily Adoption across all Elementary (SD) and Middle School (SMP) teachers",
      "Role-Based Portals for Subject Teachers, Homeroom Teachers (Wali Kelas), and Principals",
      "Automatic Weighted Grade Calculation & Competency Narrative Generation",
      "Attendance, Extracurricular & Character Assessment tracking in one place",
      "One-Click Print-Ready Official Semester Report Cards (Rapor Kurikulum)",
      "99.9% Uptime during critical end-of-semester grading deadlines",
    ],
    liveUrl: "https://eraport.citraanakbangsa.com",
    clusterId: "cluster-cab-eraport",
    clusterCoordinates: [-0.2, 2.5, -0.8],
    accentColor: "#A6C5E4",
    visuals: [
      {
        title: "Interactive E-Raport Teacher Grading & Report Card Preview",
        caption:
          "Interactive simulation of the teacher subject score input, automatic predicate calculation, and homeroom report card generator.",
        type: "system-simulation",
      },
    ],
    caseStudy: {
      introduction:
        "CAB E-Raport (`eraport.citraanakbangsa.com`) is a mission-critical academic web application I built for Sekolah Citra Anak Bangsa to digitize the entire student grading and semester report card workflow.",
      problemOrOpportunity:
        "Before E-Raport, subject teachers emailed separate Excel spreadsheets to homeroom teachers, who then had to manually merge scores, fix broken formulas, and format print layouts—causing stressful late nights every semester.",
      engineeringApproach:
        "I engineered a centralized web portal using React, TypeScript, and Tailwind CSS on the frontend with a Python Flask and SQLAlchemy backend. Subject teachers log in from any laptop or tablet to enter formative and summative scores; the backend automatically computes weighted averages and competency descriptions, allowing homeroom teachers to review and print official report cards immediately.",
      architectureLayers: [
        {
          layer: "01 / TEACHER & HOMEROOM WORKSPACE",
          component: "React + TypeScript Grading Interface",
          specification:
            "Fast, spreadsheet-like score entry with instant validation, auto-save, and homeroom class summary views.",
        },
        {
          layer: "02 / ACADEMIC CALCULATION ENGINE",
          component: "Python Flask + SQLAlchemy Backend",
          specification:
            "Computes weighted final grades, letter predicates, and curriculum competency descriptions automatically.",
        },
        {
          layer: "03 / REPORT CARD COMPILER",
          component: "Standardized Print & PDF Generator",
          specification:
            "Compiles subject grades, extracurriculars, attendance, and teacher notes into official school report cards.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "100%",
          label: "Teacher Adoption",
          context:
            "Adopted by 100% of elementary and middle school teaching staff for every semester grading cycle.",
        },
        {
          metric: "99.9%",
          label: "Grading Deadline Uptime",
          context:
            "Reliable performance even when all teachers submit final grades simultaneously.",
        },
        {
          metric: "Zero Errors",
          label: "Automated Calculation",
          context:
            "Eliminated manual Excel copy-paste mistakes and broken report card formatting.",
        },
      ],
      visualMode: "native-desktop",
    },
  },
  {
    number: "06",
    slug: "cab-payroll-portal",
    title: "CAB BCA PAYROLL & SCHOOL PORTAL",
    category: "FinTech Automation · Institutional Web Portal",
    role: "Full-Stack Developer & Systems Operator",
    year: "2023–2026",
    projectStatus: "Live Institutional Infrastructure",
    audience: "School Finance Office, HR, Staff & Prospective Families",
    headline: "Days of payroll and school admin reduced to minutes.",
    description:
      "Two core operational systems built for Sekolah Citra Anak Bangsa: (1) A Python & Pandas BCA Multi-Payroll automation engine that turns staff attendance and allowances into bank-ready salary files, and (2) the official school website & admissions hub (citraanakbangsa.com).",
    problemSolved:
      "Finance staff previously spent days manually calculating attendance deductions, teaching allowances, and re-typing employee bank numbers for monthly salary transfers. The payroll engine automates the entire calculation and bank-file export in seconds.",
    technologies: [
      "Python",
      "Pandas",
      "OpenPyXL",
      "WordPress",
      "PHP",
      "JavaScript",
      "Custom CSS",
      "Dapodik Operations",
    ],
    coreFeatures: [
      "BCA Multi-Payroll Generator converting raw attendance & allowance logs into bank upload files",
      "Automatic validation of staff bank account numbers, tax/deduction rules, and teaching incentives",
      "Reduced monthly finance payroll preparation from days of spreadsheet work to minutes",
      "Official School Website (citraanakbangsa.com) serving as the public admissions & parent hub",
      "End-to-end institutional Dapodik data management and PPG teacher certification mentorship",
    ],
    liveUrl: "https://citraanakbangsa.com",
    clusterId: "cluster-cab-ops",
    clusterCoordinates: [0.3, -2.4, -0.6],
    accentColor: "#AEB8C1",
    visuals: [
      {
        title: "Interactive BCA Payroll Pipeline & School Portal Preview",
        caption:
          "Interactive simulation of how raw staff attendance and allowance data is transformed into a validated BCA Multi-Payroll transfer batch.",
        type: "interactive-architecture",
      },
    ],
    caseStudy: {
      introduction:
        "Beyond the bookstore and grading system, I engineered the financial and public web backbone of Sekolah Citra Anak Bangsa: an automated BCA Multi-Payroll processing pipeline for the finance office and the official school website (`citraanakbangsa.com`).",
      problemOrOpportunity:
        "Every month, the school finance team had to cross-reference staff attendance logs, overtime, homeroom allowances, and deductions across multiple spreadsheets, then manually format rows for BCA corporate banking—a slow process prone to human typing errors.",
      engineeringApproach:
        "I developed a custom Python data pipeline using Pandas and OpenPyXL that ingests attendance and allowance records, applies exact institutional salary rules, verifies account integrity, and exports a ready-to-upload BCA Multi-Payroll batch file. Alongside this, I built and maintained `citraanakbangsa.com` to serve prospective parents and connect seamlessly with the school's E-Raport and Bookstore portals.",
      architectureLayers: [
        {
          layer: "01 / ATTENDANCE & ALLOWANCE INGESTION",
          component: "Python + Pandas Data Engine",
          specification:
            "Reads monthly staff attendance logs, teaching hours, and role allowances while flagging any missing data automatically.",
        },
        {
          layer: "02 / BCA MULTI-PAYROLL COMPILER",
          component: "Automated Bank Batch Exporter (OpenPyXL)",
          specification:
            "Applies institutional salary rules and outputs formatted, checksum-verified files ready for direct upload to BCA KlikBisnis.",
        },
        {
          layer: "03 / PUBLIC DIGITAL FRONT DOOR",
          component: "Official School Website (citraanakbangsa.com)",
          specification:
            "Central information hub for prospective families, academic programs, admissions, and parent portal links.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "Minutes",
          label: "Monthly Payroll Prep",
          context:
            "Replaced days of manual spreadsheet cross-checking with an automated Python/Pandas pipeline.",
        },
        {
          metric: "100% Valid",
          label: "BCA Bank Formatting",
          context:
            "Zero rejected bank transfers thanks to automated account and salary rule validation.",
        },
        {
          metric: "Unified Hub",
          label: "citraanakbangsa.com",
          context:
            "Connects public admissions with the school's live E-Raport and Online Bookstore systems.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
  related: ProjectItem[];
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const currentIdx = index === -1 ? 0 : index;
  const prev = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const related = PROJECTS.filter((p) => p.slug !== slug).slice(0, 2);
  return { prev, next, related };
}
