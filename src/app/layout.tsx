import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_META, SITE_URL } from "@/lib/constants";
import PageTransition from "@/components/layout/PageTransition";

// ── Fonts ──────────────────────────────────────────────────────────────────────
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// ── Viewport ───────────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  themeColor: "#6c47ff",
  width: "device-width",
  initialScale: 1,
};

// ── Metadata ───────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_META.name} — ${SITE_META.tagline}`,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  keywords: [
    "digital agency",
    "web development",
    "mobile app development",
    "SEO agency",
    "cloud deployment",
    "CI/CD pipeline",
    "Next.js agency",
    "full-stack development",
    "React development",
  ],
  authors: [{ name: SITE_META.name, url: SITE_URL }],
  creator: SITE_META.name,
  publisher: SITE_META.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_META.name,
    title: `${SITE_META.name} — ${SITE_META.tagline}`,
    description: SITE_META.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_META.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_META.name} — ${SITE_META.tagline}`,
    description: SITE_META.description,
    creator: SITE_META.twitterHandle,
    images: ["/og-image.png"],
  },
  alternates: { canonical: SITE_URL },
};

// ── JSON-LD Structured Data ────────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_META.name,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      sameAs: [
        "https://twitter.com/apexdigital",
        "https://linkedin.com/company/apexdigital",
        "https://github.com/apexdigital",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@apexdigital.studio",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_META.name,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_META.name,
      description: SITE_META.description,
      url: SITE_URL,
      serviceType: [
        "Web Development",
        "Mobile App Development",
        "Cloud Deployment",
        "SEO Services",
      ],
    },
  ],
};

// ── Root Layout ────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] antialiased overflow-x-hidden">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
