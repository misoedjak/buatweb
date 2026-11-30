import type { Metadata } from "next";
import { Anton, Sacramento, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/navigation/Header";
import InteractiveBubbleDock from "@/components/ui/InteractiveBubbleDock";
import { LanguageProvider } from "@/lib/i18n";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-sacramento",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BUATWEB (Buatweb.com) | Misael Imanuel Soedjak · Web Developer",
    template: "%s | BUATWEB · Buatweb.com",
  },
  description:
    "BUATWEB (Buatweb.com) by Misael Imanuel Soedjak, Full-Stack Web Developer and Founder building custom web apps, e-commerce platforms, EdTech systems, and business workflow automation.",
  keywords: [
    "BUATWEB",
    "Buatweb.com",
    "Misael Imanuel Soedjak",
    "misoedjak",
    "Web Developer Indonesia",
    "Full-Stack Developer",
    "EdTech & CBT Systems",
    "Nova Academy",
    "Lighthouse Suite",
  ],
  authors: [{ name: "Misael Imanuel Soedjak", url: "https://buatweb.com" }],
  creator: "Misael Imanuel Soedjak",
  openGraph: {
    title: "BUATWEB (Buatweb.com) | Misael Imanuel Soedjak · Web Developer",
    description:
      "Custom web applications, e-commerce platforms, EdTech systems, and workflow automation engineered by Misael Imanuel Soedjak.",
    type: "website",
    locale: "id_ID",
    siteName: "BUATWEB",
    url: "https://buatweb.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "BUATWEB (Buatweb.com) | Misael Imanuel Soedjak · Web Developer",
    description:
      "Custom web applications, e-commerce platforms, EdTech systems, and workflow automation engineered by Misael Imanuel Soedjak.",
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
      jobTitle: "Web Developer & Founder of BUATWEB",
      url: "https://buatweb.com",
      email: "mailto:misael.soedjak@gmail.com",
      worksFor: {
        "@type": "Organization",
        name: "BUATWEB",
        url: "https://buatweb.com",
      },
      sameAs: [
        "https://github.com/misoedjak",
        "https://www.linkedin.com/in/misael-soedjak-56b057261/",
      ],
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js & React",
        "Cross-Platform Web & Mobile Apps",
        "Educational Technology & CBT Platforms",
        "Payment Gateway Automation (Midtrans, DOKU)",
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
      lang="id"
      suppressHydrationWarning
      className={`${anton.variable} ${sacramento.variable} ${figtree.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#0D2448] antialiased selection:bg-[#004AAD] selection:text-white"
      >
        <LanguageProvider>
          <a
            href="#hero"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-full focus:bg-[#004AAD] focus:text-white focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Header />
          {children}
          <InteractiveBubbleDock />
        </LanguageProvider>
      </body>
    </html>
  );
}
