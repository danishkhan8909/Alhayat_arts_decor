import Script from "next/script";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { seoConfig, SITE_URL } from "@/lib/seo";
import { getGlobalSchemaGraph } from "@/lib/structured-data";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f2",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alhayat Arts | POP Ceiling, Painting & Interior Design Mumbai",
    template: "%s",
  },
  description:
    "Alhayat Art & Decor offers POP false ceilings, interior design, wall decoration, texture painting and home painting services in Mumbai. Explore our work and contact us.",
  applicationName: seoConfig.brandName,
  authors: [{ name: seoConfig.founderName, url: `${SITE_URL}/about` }],
  creator: seoConfig.brandName,
  publisher: seoConfig.brandName,
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/logo/alhayat-logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Alhayat Arts | POP Ceiling, Painting & Interior Design Mumbai",
    description:
      "Alhayat Art & Decor offers POP false ceilings, interior design, wall decoration, texture painting and home painting services in Mumbai. Explore our work and contact us.",
    url: `${SITE_URL}/`,
    siteName: seoConfig.brandName,
    images: [
      {
        url: seoConfig.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Alhayat Art & Decor — POP False Ceiling, Painting & Interior Design in Mumbai",
      },
    ],
    locale: seoConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alhayat Arts | POP Ceiling, Painting & Interior Design Mumbai",
    description:
      "Alhayat Art & Decor offers POP false ceilings, interior design, wall decoration, texture painting and home painting services in Mumbai.",
    images: [seoConfig.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  verification: {
    google: "jt-KnbTiRXrebqFEDeinnoTLcQje9vlDQe6kix3Yudw",
  },
};

export default function RootLayout({ children }) {
  const globalSchema = getGlobalSchemaGraph();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-cream text-charcoal selection:bg-terracotta selection:text-white">
        {children}
        <GoogleAnalytics />
        <Script
          id="schema-local-business"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify(globalSchema)}
        </Script>
      </body>
    </html>
  );
}
