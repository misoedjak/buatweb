import { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "lighthouse-suite",
    title: "LIGHTHOUSE SUITE",
    category: "Church & Bible App · Mobile & Web",
    role: "Lead Systems Architect",
    year: "2026",
    projectStatus: "Multi-Platform Church & Bible App",
    audience: "Churches, Congregations, Pastors & Ministry Teams",
    headline: "Scripture, fellowship, and church life in one app.",
    description:
      "A mobile and web church companion app centered on an integrated Bible reader and Scripture search, paired with guided faith journeys, church announcements, community social feeds, and ministry coordination.",
    problemSolved:
      "Brings daily Bible reading, guided devotionals, church news, and ministry serving schedules into one calm, dark-mode app tailored for both congregation members and church leaders.",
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
      "Integrated Bible Reader with chapter navigation and fast Scripture search",
      "Guided Faith Journeys, devotional study plans, and sermon preparation tools",
      "Personalized role-based onboarding for pastors, ministry leaders, volunteers, and members",
      "Church News, event announcements, and congregation community social feed",
      "Ministry serving schedules and team coordination across mobile and web",
      "Spaces-Admin web portal for church administrators to manage spaces, roles, and content",
    ],
    clusterId: "cluster-lighthouse",
    clusterCoordinates: [-2.8, 1.4, 0.8],
    accentColor: "#A6D8CD",
    visuals: [
      {
        src: "/images/projects/lighthouse/onboarding-step1.png",
        title: "Onboarding Step 1 · Pemilihan Peran di Gereja",
        caption:
          "Alur onboarding personalisasi peran gereja (Pastor, Administrator, Board Member, Ministry Leader, Volunteer, Member) dengan antarmuka gelap khas Lighthouse.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/onboarding-step2.png",
        title: "Onboarding Step 2 · Profil & Denominasi Gereja",
        caption:
          "Langkah penyesuaian profil gereja dan preferensi komunitas saat jemaat atau pelayan baru bergabung.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/onboarding-step3.jpg",
        title: "Onboarding Step 3 · Personalisasi Tujuan Pelayanan & Studi Alkitab",
        caption:
          "Pilihan kebutuhan utama pengguna mulai dari studi Alkitab, jadwal pelayanan, pengumuman gereja, hingga persiapan materi khotbah.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/lighthouse/bible-reader.png",
        title: "Integrated Bible Reader & Scripture Search",
        caption:
          "Antarmuka pembaca Alkitab bawaan dengan pencarian ayat cepat, navigasi pasal, dan tampilan gelap yang nyaman dibaca.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Lighthouse Suite is a cross-platform church and Bible companion application built for congregations, pastors, and ministry teams. It unites daily Scripture reading, guided faith journeys, church announcements, and serving coordination across mobile and desktop browsers.",
      problemOrOpportunity:
        "Congregation members and ministry teams often switch between a separate Bible app, chat groups for church announcements, and scattered calendars for serving schedules and sermon notes.",
      engineeringApproach:
        "Built a unified Flutter mobile and web application backed by a local WebAssembly SQLite database for smooth offline-ready Scripture reading, paired with a role-personalized onboarding flow and the Spaces-Admin web portal for church administrators.",
      architectureLayers: [
        {
          layer: "01 / BIBLE & FAITH JOURNEY APP (MOBILE & WEB)",
          component: "Flutter App + Local SQLite Engine",
          specification:
            "Single codebase for iOS, Android, and Web featuring an integrated Bible reader, Scripture search, guided journeys, and church news with offline-ready local storage.",
        },
        {
          layer: "02 / ROLE-PERSONALIZED CHURCH EXPERIENCE",
          component: "Congregation & Ministry Onboarding",
          specification:
            "Adapts the app experience based on each user's church role (pastor, administrator, ministry leader, volunteer, or congregation member) and goals.",
        },
        {
          layer: "03 / CHURCH ADMIN CONTROL CENTER",
          component: "Spaces-Admin Web Portal",
          specification:
            "Vite + TypeScript administration dashboard for church leaders to manage congregation spaces, roles, announcements, and ministry content.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "All-in-One",
          label: "Bible & Church Hub",
          context:
            "Unites Bible reading, Scripture search, guided journeys, church news, and ministry coordination in one app.",
        },
        {
          metric: "Offline-Ready",
          label: "Local SQLite Speed",
          context:
            "Powered by an embedded WebAssembly SQLite engine so Scripture chapters and church content load smoothly.",
        },
        {
          metric: "Role-Aware",
          label: "Tailored for Every Member",
          context:
            "Personalized onboarding and access controls for pastors, ministry coordinators, volunteers, and congregation members.",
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
    liveUrl: "https://www.nova-acadamy.com/",
    clusterId: "cluster-nova",
    clusterCoordinates: [2.9, 1.2, 0.4],
    accentColor: "#A6C5E4",
    visuals: [
      {
        src: "/images/projects/nova/live-hero.png",
        title: "Nova Academy Landing Page (nova-acadamy.com)",
        caption:
          "Halaman utama Nova Academy yang menampilkan modul terstruktur, quiz pembahasan, kelas Discord live, dan video pembelajaran.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/dashboard.jpg",
        title: "Dashboard Siswa & Progres Belajar",
        caption:
          "Ringkasan progres belajar siswa, lanjutkan materi terakhir, jadwal quiz berikutnya, integrasi akun Discord, dan upgrade paket Mastery.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/materi.jpg",
        title: "Kurikulum Bab & Akses Mastery Gating",
        caption:
          "Struktur Part 1 Fondasi Diskrit dengan Bab 1 Free Preview, Bab 2–5 terkunci untuk paket Mastery, serta ringkasan dan pembaca modul PDF.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/jadwal.jpg",
        title: "Kalender Jadwal Quiz & Kelas Discord",
        caption:
          "Kalender bulanan interaktif untuk jadwal kelas Discord live dan sesi quiz (zona waktu WIB) lengkap dengan fitur cetak jadwal.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/quiz-list.jpg",
        title: "Daftar Quiz CBT & Filter Mata Pelajaran",
        caption:
          "Antarmuka pencarian dan pemilihan quiz CBT terstruktur dengan status ketuntasan dan kontrol pembukaan bab bertahap.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/nova/riwayat-nilai.jpg",
        title: "Riwayat Nilai & Analitik Capaian Siswa",
        caption:
          "Rekam jejak seluruh percobaan quiz lengkap dengan total percobaan, nilai terbaru, nilai tertinggi, rata-rata, dan filter mata pelajaran.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Nova Academy is an educational startup I founded and engineered to help university students conquer Discrete Mathematics, one of Computer Science's toughest foundational subjects, through structured reading modules, interactive computer-based testing (CBT), and direct mentor support.",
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
      "An interactive showcase and real-time stage configurator built for a premier event production partnership, allowing corporate and festival clients to customize stage sizes, lighting rigs, sound systems, and LED video walls directly in their browser.",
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
    liveUrl: "https://magantakreasi.com/",
    clusterId: "cluster-maganta",
    clusterCoordinates: [-2.4, -1.5, 1.1],
    accentColor: "#F2F0EA",
    visuals: [
      {
        src: "/images/projects/maganta/live-hero.png",
        title: "Maganta Kreasi Official Hero (magantakreasi.com)",
        caption:
          "Tampilan utama magantakreasi.com dengan latar video produksi, navigasi dwibahasa ID/EN, dan tombol pemesanan langsung.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/maganta/live-workshop.png",
        title: "Tentang Workshop In-House",
        caption:
          "Bagian profil workshop fabrikasi in-house Maganta Kreasi dengan kolase proses produksi nyata.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/maganta/live-rental.png",
        title: "Katalog Penyewaan Alat & Pendukung Event",
        caption:
          "Katalog sewa perlengkapan event interaktif dengan spesifikasi, foto produk, dan estimasi harga transparan.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/maganta/live-portfolio.png",
        title: "Cakupan Produksi & Layanan Event",
        caption:
          "Daftar layanan produksi mulai dari Event Branding, Custom Exhibition Booth, Custom Stage, hingga Decorative Installation.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Maganta Kreasi (creative event direction) and Creo Production (sound, lighting, rigging, and LED videotron engineering) needed a flagship digital presence that immediately proved their technical sophistication to festival promoters and corporate brands.",
      problemOrOpportunity:
        "When corporate clients plan a gala seminar, exhibition booth, or music festival, they struggle to visualize how stage dimensions, lighting moods, and LED screen configurations come together, leading to slow back-and-forth sales calls.",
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
        src: "/images/projects/cab/bookstore-student-catalog.jpg",
        title: "Halaman Katalog Siswa (CAB Store)",
        caption:
          "Antarmuka pemesanan buku untuk orang tua dan siswa dengan aturan buku paket, daftar pilihan wajib/opsional, dan keranjang belanja.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-student-history.png",
        title: "Riwayat Transaksi Orang Tua & Siswa",
        caption:
          "Pelacakan status pesanan otomatis (Semua, Menunggu, Cicilan, Lunas, Dibatalkan) lengkap dengan ringkasan transaksi.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-catalog.jpg",
        title: "Admin Panel · Katalog Produk per Kelas",
        caption:
          "Pengelolaan katalog buku per tingkat kelas, status wajib/opsional, impor Excel (.xlsx), dan deteksi duplikasi nama buku.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-policies.png",
        title: "Admin Panel · Kebijakan Kelas & Pengecualian",
        caption:
          "Pengaturan item wajib per jenjang kelas serta pengelolaan daftar pengecualian siswa tertentu.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-orders.jpg",
        title: "Admin Panel · Manajemen Pesanan",
        caption:
          "Pemantauan arus transaksi, filter tingkat kelas, status pembayaran, bukti transfer, dan ekspor laporan Excel.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-recap.png",
        title: "Admin Panel · Rekap Pesanan per Kelas",
        caption:
          "Ringkasan agregat jumlah buku yang dipesan per kelas (Total, Lunas, Belum Lunas) lengkap dengan cetak laporan guru.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-matrix.png",
        title: "Admin Panel · Matriks Pesanan Siswa",
        caption:
          "Tampilan matriks siswa vs. buku per kelas seperti format rekap sekolah yang siap diekspor ke Excel.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-ops.jpg",
        title: "Admin Panel · Operasional & Penerbit Buku",
        caption:
          "Pemantauan kedatangan buku dari penerbit, retur, kebutuhan siswa, dan pelacakan tagihan dalam satu lembar kerja.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-new-students.png",
        title: "Admin Panel · Pendaftaran Murid Baru",
        caption:
          "Pengelolaan murid baru yang mendaftar sebelum memiliki NIS resmi sekaligus penautan ke sistem pembayaran.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/bookstore-admin-split.png",
        title: "Admin Panel · Pengaturan Split Payment (Cicilan)",
        caption:
          "Pemberian akses cicilan terjadwal untuk orang tua maupun murid baru langsung dari panel admin.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "CAB Online Bookstore (`store.citraanakbangsa.com`) is a dedicated e-commerce platform I engineered for Sekolah Citra Anak Bangsa so hundreds of parents can purchase their children's required textbooks and school supplies online in minutes.",
      problemOrOpportunity:
        "Every new school year, hundreds of parents had to fill out paper book lists, transfer money manually, and send WhatsApp screenshots to school staff, creating massive verification backlogs and inventory mix-ups.",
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
      "The official academic grading and electronic report card platform for Sekolah Citra Anak Bangsa (eraport.citraanakbangsa.com), used by 100% of elementary and middle school teachers to input scores, calculate final grades, and generate standardized semester report cards.",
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
        src: "/images/projects/cab/eraport-dashboard.png",
        title: "Dashboard Akademik & Rangkuman Nilai Siswa",
        caption:
          "Ringkasan operasional semester aktif, daftar mata pelajaran, muatan lokal, ekstrakurikuler, dan pemantauan capaian belajar per kelas.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-leger.png",
        title: "Leger Nilai & Rekap Peringkat Kelas",
        caption:
          "Rekapitulasi nilai akhir seluruh mata pelajaran per kelas dengan filter pencarian cepat dan ekspor Excel otomatis.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-input-nilai.png",
        title: "Input Nilai Mata Pelajaran & Impor Template",
        caption:
          "Antarmuka pengisian nilai guru dengan penyimpanan otomatis, unduh template, dan impor massal tanpa formula rusak.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-kehadiran.jpg",
        title: "Sinkronisasi Kehadiran RFID & Catatan Wali Kelas",
        caption:
          "Rekap kehadiran siswa otomatis dari tap kartu RFID digabung dengan pencatatan sakit, izin, dan komentar wali kelas untuk rapor.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-kokurikuler.png",
        title: "Penilaian Kokurikuler & Profil Karakter",
        caption:
          "Penilaian terstruktur aspek kewarganegaraan, penalaran kritis, kolaborasi, dan sikap untuk melengkapi rapor kurikulum.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-cetak-pdf.png",
        title: "Unduh & Cetak Rapor PDF / ASTS",
        caption:
          "Pencetakan rapor semester dan rapor ASTS dalam format PDF standar sekolah lengkap dengan pengecekan kelengkapan nilai per kelas.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-master-data.png",
        title: "Master Data & Kenaikan Kelas Otomatis",
        caption:
          "Pengelolaan tahun akademik, periode rapor, data guru/mapel, serta fitur kenaikan kelas massal saat pergantian tahun ajaran.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/eraport-pengaturan.png",
        title: "Pengaturan Tema & Preferensi Akun Guru",
        caption:
          "Kustomisasi warna tema antarmuka dan mode terang/gelap yang tersimpan otomatis per akun guru di setiap perangkat.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "CAB E-Raport (`eraport.citraanakbangsa.com`) is a mission-critical academic web application I built for Sekolah Citra Anak Bangsa to digitize the entire student grading and semester report card workflow.",
      problemOrOpportunity:
        "Before E-Raport, subject teachers emailed separate Excel spreadsheets to homeroom teachers, who then had to manually merge scores, fix broken formulas, and format print layouts, causing stressful late nights every semester.",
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
    title: "CITRA ANAK BANGSA SCHOOL PROFILE",
    category: "School Profile · Official Website",
    role: "Web Developer & Digital Maintainer",
    year: "2023–2026",
    projectStatus: "Live Official Website",
    audience: "Prospective Families, Parents, Students & School Community",
    headline: "Official digital profile and information hub for Sekolah Citra Anak Bangsa.",
    description:
      "Official school profile website (citraanakbangsa.com) presenting Sekolah Citra Anak Bangsa's vision and mission, PG-TK to SMPK academic programs, SPMB admissions, school agenda, and direct access to parent and student portals.",
    problemSolved:
      "Gives prospective families and parents one clear, bilingual digital reference for school accreditation, curriculum, admissions schedules, and links to E-Raport, SIAK, and the online bookstore.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Bilingual ID / EN",
      "Responsive UI",
      "SEO Optimization",
    ],
    coreFeatures: [
      "Official school profile covering vision, mission, values, and educational commitments",
      "Complete academic division overview for PG-TK, SDK, and SMPK",
      "Dedicated SPMB admissions information with WhatsApp inquiry integration",
      "Bilingual Indonesian & English switcher for parents and prospective families",
      "Central gateway linking directly to CBT Online, SIAK, E-Raport, and CAB Store",
    ],
    liveUrl: "https://citraanakbangsa.com",
    clusterId: "cluster-cab-ops",
    clusterCoordinates: [0.3, -2.4, -0.6],
    accentColor: "#AEB8C1",
    visuals: [
      {
        src: "/images/projects/cab/portal-hero.png",
        title: "Website Resmi Sekolah Citra Anak Bangsa (citraanakbangsa.com)",
        caption:
          "Halaman utama profil resmi Sekolah Citra Anak Bangsa dengan informasi pendaftaran, navigasi bilingual ID/EN, dan akses portal sekolah.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/portal-pillars.png",
        title: "Visi, Misi, & Profil Sekolah",
        caption:
          "Bagian profil resmi yang memaparkan visi, misi, serta nilai pendidikan holistik Sekolah Citra Anak Bangsa.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/portal-levels.png",
        title: "Jenjang Pendidikan (PG-TK, SDK, SMPK)",
        caption:
          "Tampilan informasi jenjang pendidikan lengkap dari Playgroup & TK hingga SD dan SMP dalam satu komunitas belajar.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Citra Anak Bangsa School Profile (citraanakbangsa.com) is the official public website and information center for Sekolah Citra Anak Bangsa, designed to introduce the school's identity, academic levels, and admissions process to parents and prospective families.",
      problemOrOpportunity:
        "Prospective parents searching for school details needed an organized, mobile-friendly website where vision, academic divisions (PG-TK, SDK, SMPK), event agendas, and admission contacts are easy to read without digging through social media posts.",
      engineeringApproach:
        "Designed and built a clean, responsive bilingual website (Indonesian and English) with clear visual hierarchy across school profile, academic divisions, agenda, gallery, and admissions, while serving as a unified launchpad into CBT Online, SIAK, E-Raport, and the school bookstore.",
      architectureLayers: [
        {
          layer: "01 / SCHOOL PROFILE & IDENTITY",
          component: "Vision, Mission & Academic Divisions (PG-TK, SDK, SMPK)",
          specification:
            "Presents core school values, educational stages, and community highlights in a structured, parent-friendly layout.",
        },
        {
          layer: "02 / ADMISSIONS & COMMUNICATION",
          component: "SPMB Hub, Agenda & Direct WhatsApp Support",
          specification:
            "Guides prospective families through registration details, school calendars, and direct administrative contact.",
        },
        {
          layer: "03 / DIGITAL ECOSYSTEM GATEWAY",
          component: "Unified School Portal Navigation (citraanakbangsa.com)",
          specification:
            "Connects public visitors and existing parents directly to CBT Online, SIAK, E-Raport, and CAB Store.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "3 Jenjang",
          label: "PG-TK, SDK & SMPK",
          context:
            "Clear academic profile showcasing every educational stage of Sekolah Citra Anak Bangsa.",
        },
        {
          metric: "ID / EN",
          label: "Bilingual Profile",
          context:
            "Accessible school information in both Indonesian and English for all parents and families.",
        },
        {
          metric: "Unified Hub",
          label: "citraanakbangsa.com",
          context:
            "Connects public school profile and admissions with CBT Online, SIAK, E-Raport, and CAB Store.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
  {
    number: "07",
    slug: "cab-siak",
    title: "SIAK CITRA ANAK BANGSA",
    category: "School Information System · Academic & Finance",
    role: "Lead Full-Stack Developer",
    year: "2026",
    projectStatus: "Live Production Portal",
    audience: "Parents, School Finance & Academic Administration (PG-TK, SDK, SMPK)",
    headline: "Academic records and school finance in one portal.",
    description:
      "Integrated Academic & Financial Information System (SIAK) for Sekolah Citra Anak Bangsa serving PG-TK, SDK, and SMPK families with Google Sign-In, first-time parent account activation, and strict CSP security.",
    problemSolved:
      "Unifies fragmented student academic data, tuition billing, and parent communication into a single authenticated portal across all three school levels.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "DOKU Payment Gateway",
      "Google OAuth",
      "Content Security Policy",
    ],
    coreFeatures: [
      "Unified Academic & Financial Information Portal for PG-TK, SDK, and SMPK",
      "Multi-student parent billing dashboard for Buku & SPP invoices with deposit balance support",
      "DOKU Checkout integration supporting QRIS, Virtual Account (Mandiri, BSI, BRI, BNI, Permata, CIMB), and retail outlets",
      "Flexible authentication via Email, Phone Number, or Google Sign-In with first-time parent activation",
      "Strict Content Security Policy (CSP) and session protection for student and financial data",
    ],
    liveUrl: "https://siak.citraanakbangsa.com/",
    clusterId: "cluster-cab-ops",
    clusterCoordinates: [2.4, -1.8, 0.5],
    accentColor: "#004AAD",
    visuals: [
      {
        src: "/images/projects/cab/siak-hero.png",
        title: "SIAK Citra Anak Bangsa · Portal Login & Aktivasi Akun",
        caption:
          "Antarmuka masuk resmi Sistem Informasi Akademik & Keuangan untuk jenjang PG-TK, SDK, dan SMPK dengan dukungan Email/Nomor HP, Google Sign-In, serta aktivasi akun orang tua baru.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-checkout-doku.png",
        title: "Tagihan Siswa & Checkout DOKU (QRIS / Virtual Account)",
        caption:
          "Halaman pembayaran tagihan buku dan SPP multi-siswa yang terhubung langsung dengan DOKU Checkout (QRIS, Virtual Account bank nasional, dan gerai retail) beserta rincian biaya otomatis.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-tagihan-daftar.png",
        title: "Daftar Tagihan Multi-Siswa & Saldo Deposit",
        caption:
          "Tampilan pemantauan tagihan lintas anak dalam satu akun orang tua lengkap dengan status jatuh tempo, pemilihan tagihan parsial atau penuh, serta opsi saldo deposit.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-riwayat.png",
        title: "Riwayat Pembayaran & Ringkasan Sisa Tagihan",
        caption:
          "Halaman riwayat transaksi pembayaran sekolah yang transparan bagi orang tua untuk memantau status pelunasan dan total sisa tagihan per siswa.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-dashboard.png",
        title: "Admin Panel · Dashboard Keuangan Sekolah",
        caption:
          "Ringkasan posisi keuangan tahun ajaran aktif mencakup total penerimaan, tagihan belum lunas, dana belum dialokasikan, saldo deposit siswa, serta jadwal pengeluaran operasional.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-tagihan.png",
        title: "Admin Panel · Manajemen Tagihan & Pembayaran",
        caption:
          "Pusat pengelolaan transaksi DOKU Checkout, daftar penunggak dan jatuh tempo, penerbitan tagihan massal, serta pemetaan saldo deposit siswa.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-siswa.png",
        title: "Admin Panel · Data Siswa, Rombel & Akun Orang Tua",
        caption:
          "Direktori seluruh siswa lintas jenjang dan kelas dengan filter status, kelengkapan data, tautan akun wali, serta fitur impor data Excel.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-pengeluaran.png",
        title: "Admin Panel · Pengeluaran Operasional & Kas Kecil",
        caption:
          "Pencatatan realisasi kas keluar, kas kecil tunai, pengeluaran terjadwal, dan template pengeluaran berulang lengkap dengan filter kategori dan periode.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-laporan.png",
        title: "Admin Panel · Laporan & Rekap Pembayaran Kelas",
        caption:
          "Generator rekap status pembayaran dan rincian cicilan murid berdasarkan tahun ajaran, jenjang, kelas, bulan tagihan, dan jenis biaya.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/cab/siak-admin-pengaturan.png",
        title: "Admin Panel · Konfigurasi Sekolah, Tarif & Log Audit",
        caption:
          "Pengaturan unit jenjang sekolah, kalender tahun ajaran, aturan jatuh tempo SPP, jenis biaya dan tarif, integrasi bank/gateway, hak akses, serta log audit.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "SIAK Citra Anak Bangsa (siak.citraanakbangsa.com) is the official Academic and Financial Information System built for Sekolah Citra Anak Bangsa to connect parents, teachers, and school administration across PG-TK, SDK, and SMPK.",
      problemOrOpportunity:
        "Managing academic tracking alongside tuition and school finance records across multiple grade levels creates administrative overhead when parents must rely on manual follow-ups or separate spreadsheets.",
      engineeringApproach:
        "Built a clean, security-hardened web portal featuring strict Content Security Policy headers, multi-method sign-in (Email, Phone Number, and Google OAuth), and a guided first-time activation flow tailored for parents.",
      architectureLayers: [
        {
          layer: "01 / PARENT & STAFF AUTHENTICATION",
          component: "Email / Phone + Google OAuth & First-Time Activation",
          specification:
            "Simplifies onboarding for new parents while protecting family accounts with strict session management and CSP headers.",
        },
        {
          layer: "02 / MULTI-LEVEL SCHOOL PORTAL",
          component: "PG-TK, SDK, & SMPK Unified Directory",
          specification:
            "Organizes student academic and financial records cleanly across all three educational divisions in one system.",
        },
        {
          layer: "03 / ACADEMIC & FINANCE CORE",
          component: "Integrated Administration Workflow",
          specification:
            "Connects academic updates and school billing status directly with the broader Citra Anak Bangsa web ecosystem.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "3 Jenjang",
          label: "PG-TK, SDK & SMPK",
          context:
            "One unified academic and financial portal serving every division of Sekolah Citra Anak Bangsa.",
        },
        {
          metric: "SSO & Aktivasi",
          label: "Parent-Friendly Access",
          context:
            "Supports Email/Phone login, Google Sign-In, and guided first-time parent account activation.",
        },
        {
          metric: "Strict CSP",
          label: "Hardened Web Security",
          context:
            "Protected with strict Content Security Policy rules for sensitive student and financial workflows.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
  {
    number: "08",
    slug: "dcika-bakery",
    title: "D'CIKA CAKES & BAKERY",
    category: "F&B E-Commerce & Interactive Store Locator · Web",
    role: "UI/UX Designer & Web Developer",
    year: "2026",
    projectStatus: "Live Interactive Brand Redesign & Admin Portal",
    audience: "Indonesian Bakery Customers, Event Planners & Multi-Branch Retail Teams",
    headline: "A modern digital flagship for 34 bakery branches across Indonesia.",
    description:
      "A complete contemporary web redesign for D'Cika Cakes & Bakery (34+ outlets across Greater Jakarta, Makassar, and Kendari), featuring a full-bleed official video hero, bilingual ID/EN support, regional Jabodetabek & Sulawesi pricing, an interactive 34-branch Leaflet map, a custom cake estimator, WhatsApp order bag, and an Admin CMS portal.",
    problemSolved:
      "Replaces an outdated, broken WordPress storefront with missing product photos, dead checkout flows, and a hijacked store locator—transforming it into a fast, mobile-first ordering hub with live WhatsApp checkout and interactive branch discovery.",
    technologies: [
      "HTML5",
      "Modern CSS3",
      "Vanilla JavaScript",
      "Leaflet.js",
      "OpenStreetMap",
      "Bilingual i18n (ID/EN)",
      "LocalStorage CMS",
      "GitHub Pages",
    ],
    coreFeatures: [
      "Full-bleed official video hero with custom playback, mute, and live progress controls",
      "Bilingual ID | EN instant switcher (Indonesian default) across storefront, catalog, map, and cart",
      "Interactive 2026 product catalog with live size selector & Jabodetabek vs. Makassar–Kendari regional price switcher",
      "Interactive 34-outlet animated OpenStreetMap locator with pulsing orange brand pins and smooth flyTo transitions",
      "Quick Custom Cake estimator (Photo Cake, 2-Tier, 3D Fondant, Party Size) + automatic WhatsApp order bag",
      "Dedicated Admin Portal (admin.html) for live product CRUD, size/price editing, and local photo uploads",
    ],
    liveUrl: "https://misoedjak.github.io/dcika-bakery/",
    clusterId: "cluster-dcika",
    clusterCoordinates: [0.1, 0.25, 2.35],
    accentColor: "#E8551A",
    subsystems: [
      {
        name: "D'Cika Public Storefront (ID / EN)",
        url: "https://misoedjak.github.io/dcika-bakery/",
        description:
          "Responsive bilingual storefront with video hero, interactive catalog, regional pricing, 34-outlet animated map, and WhatsApp checkout.",
        achievement: "100% official brand assets & zero-overflow mobile UX",
        stack: ["HTML5", "CSS3", "Vanilla JS", "Leaflet.js", "i18n"],
      },
      {
        name: "D'Cika Admin Portal (Catalog & Price CMS)",
        url: "https://misoedjak.github.io/dcika-bakery/admin.html",
        description:
          "Authenticated admin dashboard allowing staff to add, edit, or delete cakes, update multi-size IDR pricing, upload photos, and sync changes live.",
        achievement: "Instant storefront sync with zero page-builder bloat",
        stack: ["Vanilla JS", "Session Auth", "LocalStorage Sync"],
      },
    ],
    visuals: [
      {
        src: "/images/projects/dcika/live-hero.png",
        title: "Full-Bleed Official Video Hero & Brand Navbar",
        caption:
          "Tampilan utama dengan navbar oranye khas D'Cika, switcher bahasa ID/EN, tombol keranjang smoked-glass, dan video resmi layar penuh.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dcika/capture-catalog.jpg",
        title: "2026 Signature Catalog — London Cake, Cocoa Melt & Blueberry",
        caption:
          "Katalog resmi 2026 dengan pemilih ukuran real-time (16 cm hingga 40×60 cm), badge New 2026 / Viral Box / Best Seller, dan keranjang otomatis ke WhatsApp.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dcika/capture-custom-cake.jpg",
        title: "Studio Kue Perayaan & Simulasi Cepat Custom Cake",
        caption:
          "Panduan ukuran porsi per acara dan simulator interaktif untuk Photo Cake, 2-Tier Birthday, 3D Fondant Modeling, dan Party Size.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dcika/capture-about.jpg",
        title: "Brand Story — Dari Bazar Bekasi ke 30+ Outlet di Indonesia",
        caption:
          "Kisah perjalanan D'Cika sejak 2011 lengkap dengan foto outlet asli, sertifikasi Halal MUI & Dinas Kesehatan, serta komitmen bahan segar tanpa pengawet.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dcika/capture-map.png",
        title: "Interactive 34-Outlet Animated Map (Jabodetabek & Sulawesi)",
        caption:
          "Peta interaktif OpenStreetMap dengan filter wilayah (Bekasi 12, Jakarta 10, Depok & Bogor 6, Makassar & Kendari 6) dan pin oranye berdenyut.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dcika/capture-omnichannel.png",
        title: "Omnichannel Ordering Hub (WA, GoFood, GrabFood & Official Store)",
        caption:
          "Pusat kanal pemesanan resmi yang menghubungkan WhatsApp, GoFood, GrabFood, ShopeeFood, Shopee Mall, Tokopedia, dan Price List PDF 2026.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "D'Cika Cakes & Bakery is a beloved Indonesian bakery chain founded in 2011 with 34+ branches across Greater Jakarta, Makassar, and Kendari and 176K+ Instagram followers. This project reimagines their web presence into a contemporary, conversion-focused digital flagship.",
      problemOrOpportunity:
        "Their legacy 2018 WordPress site suffered from dozens of broken 404 product images, non-functional WooCommerce checkout, outdated contact info, and a compromised store locator page—creating friction for birthday cake buyers.",
      engineeringApproach:
        "Engineered a lightweight, zero-framework web experience using semantic HTML5, custom CSS tokens harmonized to D'Cika's official Tangerine Orange and crisp white aesthetic, Leaflet.js with OpenStreetMap for smooth 34-branch mapping, an instant ID/EN i18n layer, and a synced Admin Portal.",
      architectureLayers: [
        {
          layer: "01 / BILINGUAL STOREFRONT & VIDEO HERO",
          component: "Full-Bleed Official Video + ID/EN i18n Engine",
          specification:
            "Loads official brand media with responsive mobile-first grids (2-column compact catalog, auto-gliding trust strip, and collapsible custom cake guide).",
        },
        {
          layer: "02 / REGIONAL CATALOG & WHATSAPP COMMERCE",
          component: "Live Size/Price Selector + Slide-Out Order Bag",
          specification:
            "Switches dynamically between Greater Jakarta and Makassar–Kendari 2026 price tiers and compiles formatted WhatsApp order messages automatically.",
        },
        {
          layer: "03 / INTERACTIVE 34-OUTLET MAP & ADMIN CMS",
          component: "Leaflet.js Pulsing Pin Map + Admin Portal",
          specification:
            "Smooth flyTo transitions across 34 Indonesian branches paired with an authenticated admin dashboard for live menu and price management.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "34 Branches",
          label: "Interactive Animated Map",
          context:
            "Maps all Greater Jakarta, Makassar, and Kendari branches with pulsing pins, region filters, and 1-click Google Maps links.",
        },
        {
          metric: "ID & EN",
          label: "Instant Bilingual Switch",
          context:
            "Indonesian-first storefront with one-click English translation across navigation, catalog, map, FAQ, and checkout.",
        },
        {
          metric: "0 Errors",
          label: "Desktop & Mobile Verified",
          context:
            "Audited across 1440×900 desktop and 390×844 mobile viewports with zero horizontal overflow and zero console errors.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
  {
    number: "09",
    slug: "dm-catering-bekasi",
    title: "DM CATERING BEKASI",
    category: "Wedding & Catering Flagship · Interactive Web",
    role: "UI/UX Designer & Web Developer",
    year: "2026",
    projectStatus: "Live Interactive Wedding & Catering Flagship",
    audience: "Engaged Couples, Families & Event Planners in Jabodetabek",
    headline: "An interactive royal banquet showcase with 94 Jabodetabek wedding venues.",
    description:
      "A bespoke digital flagship for DM Catering Bekasi (@dmcatering.bks), featuring a deep burgundy and porcelain editorial identity, a searchable 94-venue All-In Wedding directory with live pax & bonus stall updates, a real-time New Vanda buffet calculator, 1-click native HTML5 Instagram Reels playback, interactive Google Maps, and pre-filled WhatsApp reservations.",
    problemSolved:
      "Replaces scattered Instagram price-list carousels and Linktree redirects with one fast, mobile-first destination where couples can filter 94 partner venues by region and budget, calculate catering estimates live, watch official event Reels inline, and inquire via WhatsApp in one tap.",
    technologies: [
      "HTML5",
      "Modern CSS3",
      "Vanilla JavaScript",
      "HTML5 Video + Synced Audio",
      "Google Maps Embed",
      "WCAG AAA Typography",
      "GitHub Pages",
    ],
    coreFeatures: [
      "Searchable, sortable, and paginated directory of 94 official Jabodetabek wedding venues across 300, 500, and 1.000 pax tiers",
      "Dynamic Bonus Gubukan strip that automatically updates included live food stalls per guest tier (collapsible on mobile)",
      "Live New Vanda Prasmanan estimator slider (100-1.500 pax) with automatic Free VIP Table Setup threshold feedback",
      "Native 1-click HTML5 Reels cinema modal playing 5 official @dmcatering.bks videos with synchronized audio",
      "Mobile-first Editorial Cover Hero, smooth floating overlay navigation drawer, and horizontal scroll-snap package carousels",
      "Interactive Jatibening office Google Maps card and context-aware WhatsApp consultation drawer for Admin 1 & Admin 2",
    ],
    liveUrl: "https://misoedjak.github.io/dm-catering-bekasi/",
    clusterId: "cluster-dmcatering",
    clusterCoordinates: [1.65, -0.45, 2.1],
    accentColor: "#4A1D24",
    subsystems: [
      {
        name: "DM Catering Bekasi Flagship (94-Venue Directory)",
        url: "https://misoedjak.github.io/dm-catering-bekasi/",
        description:
          "Interactive wedding & catering catalog featuring 94 verified Jabodetabek partner venues, live buffet calculator, native Reels modal, and WhatsApp booking.",
        achievement: "100% real brand assets, WCAG AA/AAA contrast & zero-overflow mobile UX",
        stack: ["HTML5", "CSS3", "Vanilla JS", "HTML5 Video", "Google Maps"],
      },
    ],
    visuals: [
      {
        src: "/images/projects/dm-catering/capture-01-hero.jpg",
        title: "Live Hero & Deep Burgundy Editorial Identity",
        caption:
          "Tampilan utama website DM Catering Bekasi dengan logo HD transparan, tipografi Spectral & Plus Jakarta Sans, tombol CTA bersih, dan foto resepsi asli.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-02-showcase.jpg",
        title: "Brand Credibility, Halal Indonesia & Pelaminan Showcase",
        caption:
          "Bagian pengenalan layanan terpadu dari dapur hingga pelaminan, dilengkapi kredensial Sertifikat Halal Indonesia, PPJI 2025-2026, dan galeri resmi.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-03-reels.jpg",
        title: "Native 1-Click Instagram Reels Video Showcase",
        caption:
          "5 video Reels dokumentasi asli @dmcatering.bks yang dapat diputar langsung dalam 1 klik dengan audio tersinkronisasi di dalam website.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-04-gallery.jpg",
        title: "Official Event Documentation & Halal Certification Gallery",
        caption:
          "Galeri dokumentasi acara pernikahan dan sertifikasi resmi yang dilengkapi lightbox interaktif dan tautan langsung ke unggahan Instagram.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-05-calculator.png",
        title: "Interactive New Vanda Prasmanan Calculator (100-1.500 Pax)",
        caption:
          "Kalkulator estimasi porsi prasmanan real-time untuk New Vanda A, B, dan C lengkap dengan indikator otomatis Gratis 1 Set VIP Table Setup.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-06-expo.png",
        title: "19th Bekasi Wedding Exhibition & Festival Rasa Testfood",
        caption:
          "Bagian agenda pameran pernikahan dan testfood berkala lengkap dengan poster resmi, status acara terkini, dan tautan formulir reservasi.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/dm-catering/capture-07-maps.png",
        title: "Interactive Google Maps & Direct WhatsApp Inquiry Form",
        caption:
          "Peta lokasi interaktif kantor pemasaran Jatibening Pondok Gede berdampingan dengan formulir permintaan penawaran yang langsung tersambung ke WhatsApp admin.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "DM Catering Bekasi (@dmcatering.bks) is a Halal-certified Indonesian catering and all-in wedding vendor based in Jatibening, Pondok Gede, Bekasi, serving couples across Greater Jakarta with 94 partner venues.",
      problemOrOpportunity:
        "Prospective brides and grooms previously had to swipe through multi-slide Instagram price sheets and message admins manually just to compare venue packages or estimate buffet costs.",
      engineeringApproach:
        "Crafted a zero-bloat static web flagship using DM Catering's authentic deep burgundy and champagne-gold identity, pairing Spectral and Plus Jakarta Sans typography with a paginated 94-venue directory, real-time buffet slider calculator, locally hosted 1-click Reels playback, and pre-formatted WhatsApp inquiry flows.",
      architectureLayers: [
        {
          layer: "01 / MOBILE-FIRST EDITORIAL COVER & NAVIGATION",
          component: "Full-Bleed Mobile Hero + Smooth Overlay Drawer",
          specification:
            "Pairs an editorial full-bleed wedding hero on mobile with an auto-gliding expo/certification ribbon, quick service router, and zero-shift floating overlay menu.",
        },
        {
          layer: "02 / 94-VENUE DIRECTORY & LIVE BUFFET ESTIMATOR",
          component: "Filterable Venue Grid + New Vanda Pax Calculator",
          specification:
            "Filters 94 verified Jabodetabek venues by region, search query, tier availability, and price sort, alongside an interactive 100-1.500 pax catering calculator.",
        },
        {
          layer: "03 / NATIVE REELS CINEMA & WHATSAPP CONVERSION",
          component: "1-Click Synced HTML5 Video Modal + Inquiry Drawer",
          specification:
            "Streams official brand Reels locally without external Instagram iframe blocks, paired with an interactive Google Maps embed and 1-tap WhatsApp quote composer.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "94 Venues",
          label: "Verified Jabodetabek Directory",
          context:
            "Covers Bekasi, East/South/Central/North Jakarta, Depok, and Sentul with exact 300, 500, and 1.000 pax pricing.",
        },
        {
          metric: "1-Click Play",
          label: "5 Official Reels Inline",
          context:
            "Native HTML5 video + synced audio playback in a centered cinema modal with zero external redirect friction.",
        },
        {
          metric: "WCAG AAA",
          label: "Contrast & Mobile Verified",
          context:
            "Audited on 1440×900 desktop and 390×844 mobile with 44px+ touch targets, zero horizontal overflow, and zero console errors.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
  {
    number: "10",
    slug: "mlc-preschool",
    title: "MLC PRESCHOOL",
    category: "Early Childhood EdTech · Preschool & Parent Portal",
    role: "UI/UX Designer & Full-Stack Engineer",
    year: "2026",
    projectStatus: "Live Preschool Website & Attendance Portal",
    audience: "Parents, Early Childhood Educators & School Administrators (Bekasi)",
    headline: "Learning with care, growing with character.",
    description:
      "A warm, bilingual (ID/EN) digital home and operations portal for Marbel Learning Center (MLC Preschool) in Jatikramat, Bekasi — unifying school profile, age-filtered programs (Baby Marbel to Mini Marbel), trial class registration, facility gallery, and role-based attendance & daily journal portals for Parents, Teachers, and Admins.",
    problemSolved:
      "Parents looking for an early childhood center often struggle to compare age-group schedules, fees, and classroom facilities, while teachers rely on manual paper logs for daily attendance and child reports. MLC Preschool brings transparent enrollment and daily parent-teacher tracking into one calm, friendly web app.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Bilingual i18n (ID/EN)",
      "GitHub Pages",
    ],
    coreFeatures: [
      "Bilingual (ID/EN) school profile showcasing Marbel Learning Center's 4.9/5 Google rating, reception, and real classroom photography",
      "Interactive program catalog with child age-group filters (1–2.5 yrs, 2.5–4 yrs, 4–6 yrs, 7–9 yrs) and detailed class modals",
      "Guided Trial Class registration flow and interactive digital school booklet & facility gallery lightbox",
      "Role-based portal architecture with dedicated views for Parents, Teachers (Guru), and School Administrators",
      "Transparent daily attendance tracking, session renewal alerts, and child activity journal updates for parents",
      "Warm cream, berry-rose, and espresso visual system crafted specifically for early childhood trust and mobile parent usability",
    ],
    liveUrl: "https://misoedjak.github.io/mlc-preschool-portal/",
    clusterId: "cluster-cab-ops",
    clusterCoordinates: [1.6, -1.8, 1.1],
    accentColor: "#E06D94",
    visuals: [
      {
        src: "/images/projects/mlc-preschool/hero.png",
        title: "MLC Preschool Hero · Company Profile & Portal Entry",
        caption:
          "Halaman utama Marbel Learning Center (MLC Preschool) Bekasi dengan rating Google 4,9/5, foto asli ruang kelas & resepsionis, tombol Daftar Trial Class, serta akses langsung Portal Absensi.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/mlc-preschool/programs.png",
        title: "Age-Filtered Class Programs · Baby Marbel & Mini Marbel",
        caption:
          "Katalog program kelas dwi-bahasa (ID/EN) dengan filter rentang usia anak, rincian sesi per minggu, kapasitas kelas, durasi, dan biaya transparan.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Marbel Learning Center (MLC Preschool) is a child-centered early childhood education center in Jatikramat, Jatiasih, Kota Bekasi. I designed and built their official bilingual web platform combining a welcoming parent-facing company profile with a structured multi-role attendance and daily journal portal.",
      problemOrOpportunity:
        "Prospective parents needed a trustworthy, mobile-friendly way to inspect real classrooms, understand age-appropriate programs, and book a trial class, while teachers and admins needed a unified portal to log attendance and keep families informed daily.",
      engineeringApproach:
        "Engineered a static-export-ready Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 web application with an instant ID/EN i18n context, interactive program detail and renewal modals, a facility lightbox gallery, and separated Parent, Guru, and Admin portal views.",
      architectureLayers: [
        {
          layer: "01 / PARENT-FACING COMPANY PROFILE & BOOKLET",
          component: "Next.js 16 Static App + Bilingual ID/EN Engine",
          specification:
            "Warm, high-trust editorial landing page featuring real school photography, age-filtered program cards, digital booklet, and trial class registration.",
        },
        {
          layer: "02 / MULTI-ROLE PRESCHOOL PORTAL",
          component: "Parent, Guru & Admin Operational Views",
          specification:
            "Dedicated role-based routes (`/parent`, `/guru`, `/admin`) supporting daily attendance logging, session quota tracking, renewal reminders, and parent progress visibility.",
        },
        {
          layer: "03 / AUTOMATED STATIC DEPLOYMENT",
          component: "GitHub Actions + GitHub Pages Pipeline",
          specification:
            "Zero-cost, high-availability static export workflow (`STATIC_EXPORT=true`) deployed automatically on every push to main.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "3 Portals",
          label: "Parent, Guru & Admin",
          context:
            "Unified role-based experience for daily attendance, child journals, and class administration.",
        },
        {
          metric: "ID / EN",
          label: "Instant Bilingual Switch",
          context:
            "Complete Indonesian and English localization across landing pages, program cards, and portal workflows.",
        },
        {
          metric: "4.9 / 5",
          label: "Brand-True Trust Showcase",
          context:
            "Highlights authentic Jatikramat classroom photos, transparent tuition, and streamlined Trial Class sign-up.",
        },
      ],
      visualMode: "ux-flow",
    },
  },
  {
    number: "11",
    slug: "brew-and-bagel",
    title: "BREW & BAGEL",
    category: "F&B Digital Storefront · Multi-Branch Web App",
    role: "UI/UX Designer & Front-End Engineer",
    year: "2026",
    projectStatus: "Live F&B Flagship Website",
    audience: "Urban Coffee & Artisan Bagel Customers (Bekasi & West Jakarta)",
    headline: "Fresh bagels, poured with bold coffee.",
    description:
      "A brand-faithful, bilingual (EN/ID) digital storefront for Brew & Bagel (@brewandbagel.id) unifying two Jakarta/Bekasi branches, 51 real product photos, live WIB open/closed hours, a self-pickup WhatsApp order bag, and 1L bulk event inquiries.",
    problemSolved:
      "Customers previously had to jump between Instagram, Linktree, and GrabFood just to check branch availability or order 1L bottles. This storefront brings both branches, daily promos, community events, and zero-commission self-pickup WhatsApp ordering under one roof.",
    technologies: [
      "HTML5",
      "CSS Custom Properties",
      "Vanilla JavaScript",
      "JSON-LD Local SEO",
      "WhatsApp Deep Linking",
      "Vercel",
    ],
    coreFeatures: [
      "1-to-1 Instagram brand identity: electric royal cobalt, subway-tile white, official mascot badge, and cropped promo visuals",
      "51 real official product photos across HIVE Harapan Indah (Bekasi) and BP Jl. Panjang (JakBar) with branch-aware pricing",
      "Visual selling spotlight (Most-Loved Signatures), 3-step ordering guide, simplified search/category menu, and floating WhatsApp checkout bar",
      "Real-time WIB (UTC+7) open/closed branch status and instant EN / ID bilingual toggle with localStorage persistence",
      "Self-pickup WhatsApp Order Bag (with custom order notes) plus dedicated 1L Series & Bulk Event Inquiry builder",
      "Bilingual 6-question FAQ accordion paired with Organization, CafeOrCoffeeShop, and FAQPage JSON-LD structured data",
    ],
    liveUrl: "https://brew-and-bagel.vercel.app/",
    clusterId: "cluster-maganta",
    clusterCoordinates: [-1.4, -1.6, 1.3],
    accentColor: "#6F9DFF",
    visuals: [
      {
        src: "/images/projects/brew-and-bagel/hero.png",
        title: "Royal Cobalt Hero · Official Mascot & Live WIB Branch Hours",
        caption:
          "Halaman utama mengikuti identitas Instagram @brewandbagel.id dengan warna biru kobalt, lencana maskot resmi, jam buka otomatis WIB, dan bingkai foto galeri putih.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/brew-and-bagel/signatures-menu.png",
        title: "Visual Selling Spotlight · 3-Step Guide & Most-Loved Signatures",
        caption:
          "Sorotan 4 menu andalan dengan foto asli produk, panduan pemesanan 3 langkah, pemilihan cabang Bekasi/JakBar, dan pencarian menu cepat.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/brew-and-bagel/one-liter-catering.png",
        title: "Brew & Bagel 1L Series & Bulk Event Inquiry Builder",
        caption:
          "Kartu horizontal botol 1L berproporsi tinggi bersanding dengan formulir pemesanan acara dan kantor yang langsung terhubung ke WhatsApp cabang.",
        type: "authentic-capture",
      },
      {
        src: "/images/projects/brew-and-bagel/faq-checkout.png",
        title: "Bilingual FAQ Accordion & Floating Self-Pickup Checkout Bar",
        caption:
          "Bagian FAQ dwi-bahasa (EN/ID) dengan skema FAQPage JSON-LD dan bilah checkout melayang yang memudahkan konversi pesanan self-pickup ke WhatsApp.",
        type: "authentic-capture",
      },
    ],
    caseStudy: {
      introduction:
        "Brew & Bagel (@brewandbagel.id) is a growing specialty coffee and artisan bagel brand with two branches at HIVE Harapan Indah (Bekasi) and SPBU BP-AKR Jalan Panjang (West Jakarta). I designed and built a fast, zero-dependency flagship website tailored directly to their visual identity and customer ordering habits.",
      problemOrOpportunity:
        "Relying solely on Instagram, Linktree, and delivery marketplaces fragments the customer experience, hides branch-exclusive items like HIVE's Korean Salt Bread and Salmon Bagel, and loses direct self-pickup and corporate 1L bulk orders to platform commissions.",
      engineeringApproach:
        "Built a clean, token-driven static web application anchored strictly in Brew & Bagel's real royal-cobalt and subway-tile aesthetic, incorporating 51 official product photos, live UTC+7 WIB branch hours, a streamlined 2-row menu discovery flow, a self-pickup WhatsApp bag with a floating conversion bar, and structured local SEO schemas.",
      architectureLayers: [
        {
          layer: "01 / BRAND-TRUE VISUAL SYSTEM",
          component: "Tokenized CSS + Official Assets & GPU Motion",
          specification:
            "Electric royal cobalt and subway-tile white palette with Archivo display typography, official circular mascot badge, and reduced-motion-safe animations.",
        },
        {
          layer: "02 / MULTI-BRANCH MENU & ORDER ENGINE",
          component: "Branch-Aware Catalog + Self-Pickup WhatsApp Bag",
          specification:
            "51 real product photos synced across Bekasi and JakBar availability, real-time WIB open/closed clock stamps, bilingual EN/ID switching, and pre-formatted WhatsApp pickup and 1L bulk messages.",
        },
        {
          layer: "03 / DISCOVERY, CONVERSION & LOCAL SEO",
          component: "Signature Spotlight, Floating Checkout & JSON-LD",
          specification:
            "Photo-first visual selling cards, 3-step ordering bar, floating checkout bar, bilingual FAQ accordion, and Organization + CafeOrCoffeeShop + FAQPage structured data.",
        },
      ],
      verifiedOutcomes: [
        {
          metric: "51 Items",
          label: "Real Official Product Photos",
          context:
            "Every bagel, salt bread, pastry, signature coffee, non-coffee drink, and 1L bottle displayed with authentic branch-specific photography.",
        },
        {
          metric: "2 Branches",
          label: "Live WIB Status & Pricing",
          context:
            "Automatic UTC+7 open/closed indicators and exact menu differentiation between HIVE Harapan Indah and BP Jl. Panjang.",
        },
        {
          metric: "0% Fee",
          label: "Direct Self-Pickup & 1L Bulk",
          context:
            "Streamlines direct WhatsApp self-pickup and office/event catering inquiries while routing delivery cleanly to GoFood and GrabFood.",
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
