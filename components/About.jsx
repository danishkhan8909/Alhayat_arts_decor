import { Palette, Award, HeartHandshake } from "lucide-react";

const highlights = [
  {
    icon: Palette,
    title: "Creative Designs",
    description:
      "Tailored color palettes, hand-troweled textures, and custom POP layouts crafted for each room.",
  },
  {
    icon: Award,
    title: "Quality Work",
    description:
      "Careful surface preparation, crisp edges, and durable materials for a long-lasting finish.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description:
      "Clear communication, tidy execution, and personal attention from the first visit to final handover.",
  },
];

export default function About({ headingAs = "h2" }) {
  const Heading = headingAs;
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-sand bg-cream p-3 shadow-xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-sand/60 bg-beige">
                <img
                  src="/images/owner-alhayat.jpg"
                  alt="Nasru Siddique — Founder of Alhayat Art & Decor"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top brightness-[1.03] contrast-[1.06] saturate-[1.04] transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-transparent" />
              </div>
              <div className="px-4 pt-4 pb-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  Founder • Alhayat Art &amp; Decor
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-charcoal">
                  Nasru Siddique
                </p>
                <p className="mt-0.5 text-sm font-medium text-charcoal">
                  Hands-On Craftsmanship &amp; Personal Supervision
                </p>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Every wall and ceiling is shaped with care, precision, and an artist&apos;s eye.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
                About Alhayat Art & Decor
              </span>
              <Heading className="font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Creativity That Transforms Spaces
              </Heading>
              <p className="text-base leading-relaxed text-charcoal-muted sm:text-lg">
                At Alhayat Art & Decor, we turn ordinary spaces into beautiful
                environments through creative painting, POP work and customized
                interior designs. We focus on quality workmanship, creative
                ideas and customer satisfaction.
              </p>
            </div>

            {/* Three Highlights */}
            <div className="grid gap-5 sm:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-sand/80 bg-cream p-5 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-md"
                  >
                    <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-terracotta">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
