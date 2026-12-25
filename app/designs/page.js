import PageShell from "@/components/PageShell";
import DesignGallery from "@/components/DesignGallery";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Our Designs | ${businessConfig.name}`,
  description:
    "Explore our portfolio of wall textures, POP ceilings, interior painting finishes, and decorative wall concepts.",
};

export default function DesignsPage() {
  return (
    <PageShell>
      <DesignGallery />
    </PageShell>
  );
}
