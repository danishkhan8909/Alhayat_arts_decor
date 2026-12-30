import Script from "next/script";
import PageShell from "@/components/PageShell";
import Testimonials from "@/components/Testimonials";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/structured-data";

const pageTitle =
  "Client Reviews & Testimonials | Alhayat Art & Decor Mumbai";
const pageDescription =
  "Read homeowner reviews and feedback for Alhayat Art & Decor — trusted for POP false ceilings, wall textures, painting, and interior design in Mumbai.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/testimonials",
});

export default function TestimonialsPage() {
  const schema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/testimonials",
    pageType: "WebPage",
    breadcrumbName: "Testimonials",
  });

  return (
    <PageShell>
      <Testimonials headingAs="h1" />
      <Script
        id="schema-webpage-testimonials"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </PageShell>
  );
}
