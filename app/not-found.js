import Link from "next/link";
import PageShell from "@/components/PageShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Page Not Found | Alhayat Art & Decor",
  description:
    "The page you are looking for could not be found on Alhayat Art & Decor.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
          404 — Page Not Found
        </span>
        <h1 className="mt-3 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
          This Page Could Not Be Found
        </h1>
        <p className="mt-3 text-base text-charcoal-muted">
          Explore our POP false ceiling, painting, wall decoration, and interior
          design portfolio from the homepage.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-sand bg-white px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
