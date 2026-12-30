import Script from "next/script";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import DesignGallery from "@/components/DesignGallery";
import SiteShowcase from "@/components/SiteShowcase";
import Projects from "@/components/Projects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import { buildPageMetadata } from "@/lib/seo";
import { getWebPageSchema, getFaqSchema } from "@/lib/structured-data";

const pageTitle = "Alhayat Arts | POP Ceiling, Painting & Interior Design Mumbai";
const pageDescription =
  "Alhayat Art & Decor offers POP false ceilings, interior design, wall decoration, texture painting and home painting services in Mumbai. Explore our work and contact us.";

export const metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/",
});

export default function HomePage() {
  const webPageSchema = getWebPageSchema({
    title: pageTitle,
    description: pageDescription,
    path: "/",
    pageType: "WebPage",
  });
  const faqSchema = getFaqSchema();

  return (
    <PageShell>
      <Hero />
      <About />
      <Services />
      <DesignGallery />
      <SiteShowcase previewLimit={8} />
      <Projects />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <FAQ />
      <Script
        id="schema-webpage-home"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(webPageSchema)}
      </Script>
      <Script
        id="schema-faq-home"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(faqSchema)}
      </Script>
    </PageShell>
  );
}
