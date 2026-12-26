import "./globals.css";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `${businessConfig.name} | Painting, POP False Ceiling & Interior Design`,
  description:
    "Alhayat Art & Decor offers bespoke interior & exterior painting, POP & gypsum false ceilings, decorative wall textures, and home interior design services.",
  keywords: [
    "Alhayat Art & Decor",
    "Interior Painting",
    "Exterior Painting",
    "POP False Ceiling",
    "Gypsum Ceiling",
    "Wall Texture Painting",
    "Wall Decoration",
    "Interior Designing",
  ],
  icons: {
    icon: "/logo/alhayat-logo.svg",
  },
  openGraph: {
    title: `${businessConfig.name} | Transform Your Space with Art & Creativity`,
    description: businessConfig.description,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-cream text-charcoal selection:bg-terracotta selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
