import Script from "next/script";
import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema } from "@/lib/structured-data";

const pageTitle =
  "Contact Alhayat Art & Decor | Wadala, Sewri, Mumbai (+91 98199 16526)";
const pageDescription =
  "Contact Nasru Siddique at Alhayat Art & Decor, Vadala Sewri Gadi Adda, Haji Bander Road, Mumbai 400015 for POP false ceiling, painting, wall decor, and interior quotes.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/contact",
});

export default function ContactPage() {
  const schema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/contact",
    pageType: "ContactPage",
    breadcrumbName: "Contact",
  });

  return (
    <PageShell>
      <Contact headingAs="h1" />
      <Script
        id="schema-webpage-contact"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </PageShell>
  );
}
