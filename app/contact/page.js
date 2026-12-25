import PageShell from "@/components/PageShell";
import Contact from "@/components/Contact";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Contact Us | ${businessConfig.name}`,
  description:
    "Get in touch with Alhayat Art & Decor for painting, POP false ceiling, wall texture, and interior design enquiries.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <Contact />
    </PageShell>
  );
}
