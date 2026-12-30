"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { faqData } from "@/data/faq";
import { businessConfig, getWhatsAppUrl } from "@/data/business";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-beige/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            Common Questions
          </span>
          <h2
            id="faq-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Helpful answers about our POP false ceiling, wall decoration,
            painting, and interior design services in Mumbai.
          </p>
        </div>

        {/* Two-Column Layout: Left Brand/Logo Card + Right FAQ Accordion */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Illustration & Support Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sand bg-cream p-4 shadow-lg sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-sand/60 bg-cream">
                <img
                  src="/images/faq-illustration.png"
                  alt="Alhayat Art & Decor interior design and POP ceiling consultation FAQ illustration"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-col items-center gap-3 px-2 pb-1 text-center">
                <p className="font-serif text-lg font-bold text-charcoal">
                  Still Have Questions?
                </p>
                <p className="text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  Talk directly with {businessConfig.name} for POP ceilings,
                  painting, or interior quotes in Mumbai.
                </p>
                <a
                  href={getWhatsAppUrl(
                    "Hello Alhayat Art & Decor, I have a question about your POP ceiling, painting, or interior design services."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Accessible FAQ Accordion — All answers remain in static HTML */}
          <div className="lg:col-span-7 space-y-4">
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;
              const buttonId = `${item.id}-button`;
              const panelId = `${item.id}-panel`;

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                    isOpen ? "border-terracotta/40 shadow-sm" : "border-sand"
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta"
                    >
                      <span className="font-serif text-base font-bold text-charcoal sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-terracotta transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-sand/60 px-6 py-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
