import { Check, MessageCircle } from "lucide-react";
import { servicesData } from "@/data/services";
import { getWhatsAppUrl } from "@/data/business";

export default function Services({ headingAs = "h2" }) {
  const Heading = headingAs;
  return (
    <section id="services" className="bg-beige/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            What We Do
          </span>
          <Heading className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Our Specialized Services
          </Heading>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            From rich wall textures and crisp interior painting to sculpted POP
            ceilings and complete room makeovers.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => {
            const waHref = getWhatsAppUrl(
              `Hello Alhayat Art & Decor, I am interested in your ${service.enquirySubject}. Please share more details.`
            );

            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-beige">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-bold text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-sand/70 pt-4">
                    {service.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-terracotta/30 bg-cream px-4 py-2.5 text-sm font-semibold text-terracotta transition-all hover:bg-terracotta hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enquire Now</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
