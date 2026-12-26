import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const { profile } = portfolioData;

export const viewport: Viewport = {
  themeColor: "#070B12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.fullName} | ${profile.roleBadge}`,
    template: `%s | ${profile.fullName}`,
  },
  description: profile.summary,
  keywords: [
    profile.fullName,
    "Data Engineer",
    "Platform Engineer",
    "Apache NiFi",
    "Apache Superset",
    "Kubernetes",
    "Docker",
    "Apache Airflow",
    "Apache Kafka",
    "dbt",
    "Python",
    "PostgreSQL",
    "Paris Data Engineer",
  ],
  authors: [{ name: profile.fullName, url: profile.githubUrl }],
  creator: profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: `${profile.fullName} - Portfolio`,
    title: `${profile.fullName} | ${profile.title}`,
    description: profile.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} | ${profile.roleBadge}`,
    description: profile.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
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
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#070B12] font-sans text-slate-100 antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:border focus:border-[#22D3EE]/60 focus:bg-[#0A111F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#22D3EE]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
