"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Lock,
  ShoppingBag,
  GraduationCap,
  FileSpreadsheet,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TopographicWaves } from "@/components/ui/BrandMotifs";
import { useLanguage } from "@/lib/i18n";

function ProjectCardPreview({
  slug,
  src,
  title,
  bp,
}: {
  slug: string;
  src?: string;
  title: string;
  bp: string;
}) {
  if (src) {
    return (
      <img
        src={`${bp}${src}`}
        alt={title}
        width={960}
        height={640}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  // Clean high-craft graphic surface for live CAB web systems without static PNG captures
  const config: Record<
    string,
    { icon: React.ReactNode; domain: string; tag: string; metric: string }
  > = {
    "cab-bookstore": {
      icon: <ShoppingBag className="w-8 h-8 text-white" />,
      domain: "store.citraanakbangsa.com",
      tag: "E-Commerce · Midtrans QRIS",
      metric: "500+ Families Served",
    },
    "cab-eraport": {
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      domain: "eraport.citraanakbangsa.com",
      tag: "Academic Grading Portal",
      metric: "100% Teacher Adoption",
    },
    "cab-payroll-portal": {
      icon: <FileSpreadsheet className="w-8 h-8 text-white" />,
      domain: "citraanakbangsa.com",
      tag: "Official School Profile",
      metric: "PG-TK · SDK · SMPK",
    },
  };

  const item = config[slug] || {
    icon: <ExternalLink className="w-8 h-8 text-white" />,
    domain: "buatweb.com",
    tag: "Production Web System",
    metric: "Live System",
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#004AAD] via-[#003E94] to-[#002B66] p-6 flex flex-col justify-between text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#97C3FF]/20"
      />
      <div className="relative z-10 flex items-center justify-between">
        <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
          {item.icon}
        </div>
        <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wider uppercase text-[#DCEBFF]">
          {item.tag}
        </span>
      </div>

      <div className="relative z-10 space-y-1">
        <p className="font-display text-2xl uppercase tracking-wide text-white">
          {item.metric}
        </p>
        <p className="text-xs font-semibold text-[#97C3FF]">{item.domain}</p>
      </div>
    </div>
  );
}

const PROJECT_FILTERS = [
  { id: "all", idLabel: "Semua Proyek", enLabel: "All Projects" },
  { id: "workspace", idLabel: "Aplikasi Gereja & Alkitab", enLabel: "Church & Bible App", slugs: ["lighthouse-suite"] },
  { id: "edtech", idLabel: "EdTech & Sekolah", enLabel: "EdTech & School", slugs: ["nova-academy", "cab-eraport", "cab-payroll-portal", "cab-siak"] },
  { id: "commerce", idLabel: "E-Commerce", enLabel: "E-Commerce", slugs: ["cab-bookstore", "dcika-bakery"] },
  { id: "brand", idLabel: "Brand & Event", enLabel: "Brand & Event", slugs: ["maganta-creo", "dm-catering-bekasi"] },
] as const;

const PROJECT_ID_COPY: Record<
  string,
  { category: string; description: string; metricBadge: string }
> = {
  "lighthouse-suite": {
    category: "Aplikasi Gereja & Alkitab",
    description:
      "Aplikasi pendamping gereja dan pembaca Alkitab untuk mobile dan web yang menyatukan pencarian ayat, perjalanan iman, pengumuman jemaat, serta jadwal pelayanan.",
    metricBadge: "Alkitab & Gereja",
  },
  "nova-academy": {
    category: "Platform EdTech",
    description:
      "Platform belajar online dan ujian CBT Matematika Diskrit dengan penilaian otomatis, pembayaran QRIS/bank terintegrasi, dan mentoring Discord.",
    metricBadge: "+120% Pendaftar",
  },
  "maganta-creo": {
    category: "Brand & Event",
    description:
      "Website showcase interaktif dan konfigurator panggung real-time bagi klien korporat maupun festival untuk memilih ukuran panggung, tata lampu, dan LED.",
    metricBadge: "Konfigurator Live",
  },
  "cab-bookstore": {
    category: "E-Commerce",
    description:
      "Toko buku sekolah online dengan paket buku per kelas dan pembayaran QRIS/Virtual Account Midtrans otomatis yang melayani 500+ keluarga.",
    metricBadge: "500+ Keluarga",
  },
  "cab-eraport": {
    category: "Portal Akademik",
    description:
      "Sistem penilaian akademik dan rapor elektronik resmi Sekolah Citra Anak Bangsa yang digunakan 100% guru SD dan SMP.",
    metricBadge: "100% Adopsi Guru",
  },
  "cab-payroll-portal": {
    category: "Profil Sekolah",
    description:
      "Website profil dan pusat informasi resmi Sekolah Citra Anak Bangsa yang memuat visi misi, jenjang PG-TK hingga SMPK, pendaftaran SPMB, agenda, serta akses portal sekolah.",
    metricBadge: "PG-TK · SD · SMP",
  },
  "cab-siak": {
    category: "Sistem Akademik & Keuangan",
    description:
      "Sistem Informasi Akademik & Keuangan (SIAK) resmi Sekolah Citra Anak Bangsa untuk jenjang PG-TK, SDK, dan SMPK dengan Google Sign-In dan aktivasi akun orang tua.",
    metricBadge: "PG-TK · SDK · SMPK",
  },
  "dcika-bakery": {
    category: "E-Commerce · F&B",
    description:
      "Website resmi dan katalog kue interaktif D'Cika Cakes & Bakery dengan simulasi custom cake, peta 30+ outlet, serta pemesanan omnichannel.",
    metricBadge: "30+ Outlet",
  },
  "dm-catering-bekasi": {
    category: "Brand & Wedding",
    description:
      "Website resmi katering dan wedding all-in DM Catering Bekasi dengan direktori 94 gedung rekanan, galeri reels asli, serta formulir reservasi WhatsApp.",
    metricBadge: "94 Gedung",
  },
};

export default function SelectedWorkSection() {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => {
          const filterObj = PROJECT_FILTERS.find((f) => f.id === activeFilter);
          return filterObj && "slugs" in filterObj
            ? (filterObj.slugs as readonly string[]).includes(project.slug)
            : true;
        });

  return (
    <section
      id="work"
      className="relative bg-white py-10 md:py-20 overflow-hidden scroll-mt-20"
    >
      {/* Top-Left Subtle Wave Watermark (Slide 6) */}
      <TopographicWaves className="pointer-events-none absolute -top-16 -left-16 w-60 h-60 text-[#EFF1F4] select-none" />

      {/* Top-Right Iconic Cobalt Rounded Block with 3 Sky Dots (Exact Slide 6 Geometry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex items-center justify-center gap-3 absolute top-0 right-0 w-56 h-52 bg-[#004AAD] rounded-bl-[44px]"
      >
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
        <span className="w-3 h-3 rounded-full bg-[#97C3FF]" />
      </div>

      <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Title Row */}
        <div className="flex flex-wrap items-start gap-4 pb-4 md:pb-8 lg:pr-56">
          <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.92] uppercase text-[#004AAD]">
            {lang === "id" ? "PORTOFOLIO PROYEK" : "PROJECT PORTFOLIO"}
          </h2>
        </div>

        {/* Interactive Project Category Filter (Single-row swipe on mobile) */}
        <div
          role="tablist"
          aria-label={lang === "id" ? "Filter proyek berdasarkan kategori" : "Filter projects by category"}
          className="flex flex-nowrap overflow-x-auto items-center gap-2 pb-4 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:flex-wrap sm:pb-10 md:pb-12"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = filter.id === activeFilter;
            const count =
              filter.id === "all"
                ? PROJECTS.length
                : "slugs" in filter
                ? filter.slugs.length
                : 0;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 inline-flex items-center gap-2 min-h-[38px] sm:min-h-[40px] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004AAD] active:scale-[0.97] ${
                  active
                    ? "bg-[#004AAD] text-white shadow-[0_6px_16px_rgba(0,74,173,0.2)]"
                    : "bg-[#F4F8FF] text-[#004AAD] border border-[#004AAD]/20 hover:border-[#004AAD] hover:bg-[#EAF2FF]"
                }`}
              >
                <span>{lang === "id" ? filter.idLabel : filter.enLabel}</span>
                <span
                  className={`text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#004AAD]/10 text-[#004AAD]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#3A5683] pb-3">
          <span>
            {filteredProjects.length} {lang === "id" ? "Proyek" : "Projects"}
          </span>
          <span className="text-[#004AAD]">
            {lang === "id" ? "Geser ke samping →" : "Swipe sideways →"}
          </span>
        </div>

        {/* Mobile Horizontal Snap Carousel + Desktop 3-Column Rounded Card Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 lg:gap-9">
          {filteredProjects.map((project) => {
            const heroVisual = project.visuals.find((v) => v.src)?.src;
            const leadMetric = project.caseStudy.verifiedOutcomes[0];

            return (
              <article
                id={`project-${project.slug}`}
                key={project.slug}
                className="group w-[82vw] max-w-[315px] shrink-0 snap-start rounded-[24px] bg-[#FAFBFD] border border-[#004AAD]/12 p-3.5 md:w-auto md:max-w-none md:shrink md:rounded-none md:bg-transparent md:border-0 md:p-0 flex flex-col justify-between space-y-3 md:space-y-4"
              >
                <div className="space-y-3 md:space-y-4">
                  {/* Large Rounded Image / Preview Frame (Clickable to Screens) */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative block aspect-[4/3] w-full rounded-[18px] md:rounded-[24px] overflow-hidden bg-[#EFF1F4] border-2 border-[#004AAD]/10 shadow-[0_12px_30px_rgba(0,74,173,0.08)] group-hover:border-[#004AAD] group-hover:shadow-[0_18px_40px_rgba(0,74,173,0.16)] transition-all"
                  >
                    <ProjectCardPreview
                      slug={project.slug}
                      src={heroVisual}
                      title={project.title}
                      bp={bp}
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#004AAD] text-xs font-bold shadow-[0_8px_20px_rgba(0,45,110,0.18)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <span>{lang === "id" ? "Lihat Tampilan" : "View Screens"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>

                  {/* Bold Centered/Clean Blue Title + Category + Outcome */}
                  <div className="space-y-1.5 md:space-y-2 px-0.5 md:px-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#3A5683]">
                      <span className="truncate">
                        {lang === "id" && PROJECT_ID_COPY[project.slug]
                          ? PROJECT_ID_COPY[project.slug].category
                          : project.category.split("·")[0].trim()}
                      </span>
                      {leadMetric && (
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#EFF5FF] text-[#004AAD]">
                          {lang === "id" && PROJECT_ID_COPY[project.slug]
                            ? PROJECT_ID_COPY[project.slug].metricBadge
                            : `${leadMetric.metric} ${leadMetric.label}`}
                        </span>
                      )}
                    </div>

                    <Link href={`/work/${project.slug}`} className="block">
                      <h3 className="font-sans text-lg sm:text-2xl font-extrabold text-[#004AAD] group-hover:text-[#003580] transition-colors">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm text-[#0D2448] leading-relaxed line-clamp-2 md:line-clamp-3">
                      {lang === "id" && PROJECT_ID_COPY[project.slug]
                        ? PROJECT_ID_COPY[project.slug].description
                        : project.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Year & Live Site Link */}
                <div className="flex items-center justify-between gap-3 pt-2.5 md:pt-3 border-t border-[#004AAD]/15 px-0.5 md:px-1">
                  <span className="text-xs font-semibold text-[#3A5683] tabular-nums">
                    {project.year}
                  </span>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] md:min-h-[40px] text-xs font-bold uppercase tracking-wider text-[#004AAD] hover:text-[#003580] transition-colors"
                    >
                      <span>
                        {lang === "id" ? "Lihat Situs" : "Live Site"}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 min-h-[36px] md:min-h-[40px] text-xs font-bold uppercase tracking-wider text-[#3A5683] select-none cursor-default">
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {lang === "id" ? "Proyek Internal" : "Internal Project"}
                      </span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
