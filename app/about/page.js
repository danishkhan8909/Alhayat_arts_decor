import Script from "next/script";
import PageShell from "@/components/PageShell";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/structured-data";

const pageTitle = "About Alhayat Art & Decor | Nasru Siddique — Mumbai";
const pageDescription =
  "Meet Nasru Siddique, founder of Alhayat Art & Decor (Alhayat Arts) in Wadala, Sewri, Mumbai — specializing in POP false ceilings, painting, wall textures, and custom interior design.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/about",
  image: "/images/owner-alhayat.jpg",
});

export default function AboutPage() {
  const schema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/about",
    pageType: "AboutPage",
    breadcrumbName: "About",
  });

  return (
    <PageShell>
      <About headingAs="h1" />
      <WhyChooseUs />
      <Script
        id="schema-webpage-about"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </PageShell>
  );
}
