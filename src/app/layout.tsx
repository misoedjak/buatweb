import type { Metadata } from "next";
import { Space_Grotesk, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import CanvasExperience from "@/components/experience/CanvasExperience";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Misael Imanuel Soedjak — Independent Developer, AI Engineer & Founder",
    template: "%s | Misael Imanuel Soedjak",
  },
  description:
    "Engineering intelligence. Building what comes next. Full-stack developer, AI systems engineer, and founder building intelligent products, meaningful technology, and ambitious digital experiences.",
  keywords: [
    "Misael Imanuel Soedjak",
    "misoedjak",
    "Full-Stack Developer",
    "AI Systems Engineer",
    "Nova Academy",
    "Lighthouse Suite",
    "Creative Technologist",
    "React Three Fiber Portfolio",
  ],
  authors: [{ name: "Misael Imanuel Soedjak", url: "https://github.com/misoedjak" }],
  creator: "Misael Imanuel Soedjak",
  openGraph: {
    title: "Misael Imanuel Soedjak — Engineering Intelligence. Building What Comes Next.",
    description:
      "Full-stack developer, AI systems engineer, and founder building intelligent products, meaningful technology, and ambitious digital experiences.",
    type: "website",
    locale: "en_US",
    siteName: "MISAEL®",
  },
  twitter: {
    card: "summary_large_image",
    title: "Misael Imanuel Soedjak — Independent Developer, AI Engineer & Founder",
    description:
      "Full-stack developer, AI systems engineer, and founder building intelligent products, meaningful technology, and ambitious digital experiences.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#misael-soedjak",
      name: "Misael Imanuel Soedjak",
      alternateName: "misoedjak",
      jobTitle: "Full-Stack Developer, AI Systems Engineer & Founder",
      email: "mailto:misael.soedjak@gmail.com",
      sameAs: [
        "https://github.com/misoedjak",
        "https://www.linkedin.com/in/misael-soedjak-56b057261/",
      ],
      knowsAbout: [
        "Full-Stack Software Engineering",
        "Retrieval-Augmented Generation (RAG)",
        "Cross-Platform Development (Flutter, Rust, Tauri)",
        "Educational Technology & CBT Systems",
        "Creative WebGL & Three.js Development",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${dmMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0B0D10] text-[#F2F0EA] antialiased selection:bg-[#A6D8CD] selection:text-[#0B0D10]"
      >
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-3 focus:bg-[#A6D8CD] focus:text-[#0B0D10] focus:font-mono focus:text-xs focus:tracking-[0.18em] focus:uppercase"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <CustomCursor />
          <CanvasExperience />
          <Header />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
