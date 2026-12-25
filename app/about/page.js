import PageShell from "@/components/PageShell";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `About Us | ${businessConfig.name}`,
  description:
    "Learn about Alhayat Art & Decor — creative painting, POP ceilings, wall textures, and custom interior design craftsmanship.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <About />
      <WhyChooseUs />
    </PageShell>
  );
}
