import PageShell from "@/components/PageShell";
import Projects from "@/components/Projects";
import { businessConfig } from "@/data/business";

export const metadata = {
  title: `Projects | ${businessConfig.name}`,
  description:
    "Featured residential painting, POP ceiling, and interior transformation projects by Alhayat Art & Decor.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <Projects />
    </PageShell>
  );
}
