import PageShell from "@/components/PageShell";
import Services from "@/components/Services";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Our Services | ${businessConfig.name}`,
  description:
    "Interior & exterior painting, POP & gypsum false ceilings, decorative wall textures, and home interior design services.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <Services />
    </PageShell>
  );
}
