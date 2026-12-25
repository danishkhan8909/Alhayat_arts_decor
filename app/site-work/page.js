import PageShell from "@/components/PageShell";
import SiteShowcase from "@/components/SiteShowcase";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Site Work Photos & Videos | ${businessConfig.name}`,
  description:
    "Browse real on-site painting, POP false ceiling, and wall texture photos and videos by Alhayat Art & Decor.",
};

export default function SiteWorkPage() {
  return (
    <PageShell>
      <SiteShowcase />
    </PageShell>
  );
}
