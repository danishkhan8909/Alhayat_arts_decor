"use client";

import { useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";

export default function Testimonials({ headingAs = "h2" }) {
  const Heading = headingAs;
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  return (
    <section id="testimonials" className="bg-beige/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            Client Feedback
          </span>
          <Heading className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            What Our Customers Say
          </Heading>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Honest words from homeowners who trusted us with their walls,
            ceilings, and interiors.
          </p>
        </div>

        {/* Desktop 3-Card Grid */}
        <div className="mt-12 hidden gap-8 md:grid md:grid-cols-3">
          {testimonialsData.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-sand bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-terracotta/60" />
                  {review.isPlaceholder && (
                    <span className="rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-medium text-warm-brown">
                      Sample Placeholder
                    </span>
                  )}
                </div>

                <div className="mt-4 flex gap-1 text-terracotta">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-sand/70 pt-4">
                <p className="font-serif text-base font-bold text-charcoal">
                  {review.name}
                </p>
                <p className="text-xs text-charcoal-muted">
                  {review.service} • {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="mt-10 md:hidden">
          <article className="rounded-3xl border border-sand bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <Quote className="h-6 w-6 text-terracotta/60" />
              {testimonialsData[activeIndex].isPlaceholder && (
                <span className="rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-medium text-warm-brown">
                  Sample Placeholder
                </span>
              )}
            </div>

            <div className="mt-4 flex gap-1 text-terracotta">
              {Array.from({ length: testimonialsData[activeIndex].rating }).map(
                (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                )
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              &ldquo;{testimonialsData[activeIndex].quote}&rdquo;
            </p>

            <div className="mt-6 border-t border-sand/70 pt-4">
              <p className="font-serif text-base font-bold text-charcoal">
                {testimonialsData[activeIndex].name}
              </p>
              <p className="text-xs text-charcoal-muted">
                {testimonialsData[activeIndex].service} •{" "}
                {testimonialsData[activeIndex].location}
              </p>
            </div>
          </article>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-white text-charcoal hover:border-terracotta hover:text-terracotta"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium text-charcoal-muted">
              {activeIndex + 1} / {testimonialsData.length}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-white text-charcoal hover:border-terracotta hover:text-terracotta"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
