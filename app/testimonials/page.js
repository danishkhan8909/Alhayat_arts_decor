import PageShell from "@/components/PageShell";
import Testimonials from "@/components/Testimonials";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Testimonials | ${businessConfig.name}`,
  description:
    "Read customer feedback and reviews for Alhayat Art & Decor painting, POP ceiling, and interior design services.",
};

export default function TestimonialsPage() {
  return (
    <PageShell>
      <Testimonials />
    </PageShell>
  );
}
