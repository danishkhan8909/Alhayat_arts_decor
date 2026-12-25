import "./globals.css";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `${businessConfig.name} | Painting, POP False Ceiling & Interior Design`,
  description:
    "Alhayat Design Studio offers bespoke interior & exterior painting, POP & gypsum false ceilings, decorative wall textures, and home interior design services.",
  keywords: [
    "Alhayat Design Studio",
    "Interior Painting",
    "Exterior Painting",
    "POP False Ceiling",
    "Gypsum Ceiling",
    "Wall Texture Painting",
    "Wall Decoration",
    "Interior Designing",
  ],
  openGraph: {
    title: `${businessConfig.name} | Transform Your Space with Art & Creativity`,
    description: businessConfig.description,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}
