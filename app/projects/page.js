import Script from "next/script";
import PageShell from "@/components/PageShell";
import Projects from "@/components/Projects";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/structured-data";

const pageTitle =
  "Recent POP Ceiling & Interior Projects in Mumbai | Alhayat Arts";
const pageDescription =
  "Explore completed residential POP false ceiling, fluted feature wall, and interior painting projects by Alhayat Art & Decor in Wadala, Sewri, and Mumbai.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/projects",
  image: "/images2/layered-living-pop-ceiling.jpeg",
});

export default function ProjectsPage() {
  const schema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/projects",
    pageType: "CollectionPage",
    breadcrumbName: "Projects",
  });

  return (
    <PageShell>
      <Projects headingAs="h1" />
      <Script
        id="schema-webpage-projects"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </PageShell>
  );
}
