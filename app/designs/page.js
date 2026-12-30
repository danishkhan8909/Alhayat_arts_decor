import Script from "next/script";
import PageShell from "@/components/PageShell";
import DesignGallery from "@/components/DesignGallery";
import { buildPageMetadata } from "@/lib/seo";
import {
  getWebPageSchema,
  getDesignGallerySchema,
} from "@/lib/structured-data";

const pageTitle =
  "POP Ceiling, Wall Decoration & Interior Portfolio | Alhayat Arts";
const pageDescription =
  "Browse Alhayat Art & Decor portfolio designs featuring POP false ceilings, warm cove lighting, 3D wall decoration, fluted panels, and interior painting in Mumbai.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/designs",
  image: "/images2/luxury-marble-tv-wall-lounge.jpeg",
});

export default function DesignsPage() {
  const pageSchema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/designs",
    pageType: "CollectionPage",
    breadcrumbName: "Our Designs",
  });
  const gallerySchema = getDesignGallerySchema();

  return (
    <PageShell>
      <DesignGallery headingAs="h1" />
      <Script
        id="schema-webpage-designs"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(pageSchema)}
      </Script>
      <Script
        id="schema-gallery-designs"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(gallerySchema)}
      </Script>
    </PageShell>
  );
}
