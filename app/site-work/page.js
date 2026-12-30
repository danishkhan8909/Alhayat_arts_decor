import Script from "next/script";
import PageShell from "@/components/PageShell";
import SiteShowcase from "@/components/SiteShowcase";
import { buildPageMetadata } from "@/lib/seo";
import {
  getWebPageSchema,
  getSiteVideosSchema,
} from "@/lib/structured-data";

const pageTitle =
  "Real On-Site POP, Painting & Interior Work Photos | Alhayat Arts Mumbai";
const pageDescription =
  "View unfiltered on-site POP false ceiling, wall putty, painting, and interior craftsmanship photos and walkthrough videos from Alhayat Art & Decor client sites in Mumbai.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/site-work",
});

export default function SiteWorkPage() {
  const pageSchema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/site-work",
    pageType: "CollectionPage",
    breadcrumbName: "Site Work",
  });
  const videosSchema = getSiteVideosSchema();

  return (
    <PageShell>
      <SiteShowcase headingAs="h1" />
      <Script
        id="schema-webpage-sitework"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(pageSchema)}
      </Script>
      <Script
        id="schema-videos-sitework"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(videosSchema)}
      </Script>
    </PageShell>
  );
}
