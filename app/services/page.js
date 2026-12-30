import Script from "next/script";
import PageShell from "@/components/PageShell";
import Services from "@/components/Services";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/structured-data";

const pageTitle =
  "POP False Ceiling, Painting & Interior Services Mumbai | Alhayat Arts";
const pageDescription =
  "Explore POP & gypsum false ceilings, interior & exterior painting, decorative 3D wall panels, texture painting, and home interior design services by Alhayat Art & Decor in Mumbai.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/services",
  image: "/images2/ornate-medallion-pop-ceiling.jpeg",
});

export default function ServicesPage() {
  const schema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/services",
    pageType: "CollectionPage",
    breadcrumbName: "Services",
  });

  return (
    <PageShell>
      <Services headingAs="h1" />
      <Script
        id="schema-webpage-services"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </PageShell>
  );
}
