import {
  Lightbulb,
  Sparkles,
  ScanEye,
  SlidersHorizontal,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Lightbulb,
    title: "Creative Ideas",
    description:
      "Fresh, practical design concepts that elevate ordinary rooms into memorable spaces.",
  },
  {
    icon: Sparkles,
    title: "Quality Finishing",
    description:
      "Smooth plastering, clean paint lines, and premium-grade materials built to last.",
  },
  {
    icon: ScanEye,
    title: "Attention to Detail",
    description:
      "Every corner, molding, and lighting cove is measured and finished with precision.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customized Designs",
    description:
      "Colors, textures, and ceiling patterns tailored to your home's architecture and budget.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    description:
      "Dependable local craftsmanship, honest pricing, and timely project completion.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            The Alhayat Promise
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Why Homeowners Choose Us
          </h2>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Personal dedication and skilled artistry on every wall and ceiling
            we touch.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-sand bg-cream p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-md"
              >
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige text-terracotta">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
