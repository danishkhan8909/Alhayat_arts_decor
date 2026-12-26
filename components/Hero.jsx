"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const heroSlides = [
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.09 PM.jpeg"),
    alt: "Luxury living room with layered POP false ceiling and warm cove lighting",
    category: "POP & Living Room",
    title: "Layered Geometric POP & Warm Cove Ceiling",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.14 PM (3).jpeg"),
    alt: "Complete modern living room interior with marble TV unit, 3D wall art, and chandelier POP ceiling",
    category: "Interior Design",
    title: "Complete Living Room & Feature Wall",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.16 PM.jpeg"),
    alt: "Sculpted backlit 3D leaf motif decorative feature wall",
    category: "Wall Art & Decor",
    title: "Backlit 3D Sculpted Wall Decoration",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.10 PM (1).jpeg"),
    alt: "Bedroom interior with fluted wood paneling and circular backlit mural",
    category: "Bedroom Interior",
    title: "Fluted Panel & Circular Wall Art Suite",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.13 PM (1).jpeg"),
    alt: "Ornate carved POP ceiling with circular medallion and perimeter cove lighting",
    category: "POP & False Ceiling",
    title: "Carved Medallion POP Ceiling & Moldings",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.14 PM (2).jpeg"),
    alt: "Crisp white interior wall painting with star geometric POP ceiling",
    category: "Painting & POP",
    title: "Crisp Matte Painting & Star POP Ceiling",
  },
  {
    src: encodeURI("/images2/WhatsApp Image 2026-12-26 at 8.40.11 PM (1).jpeg"),
    alt: "Modern bedroom with backlit 3D geometric wall panels and tray ceiling",
    category: "Wall Texture & Panels",
    title: "3D Backlit Wall Panels & Tray Ceiling",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = heroSlides[activeIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-sand bg-beige/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-warm-brown">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              <span>Painting • POP Ceiling • Wall Art</span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              Transform Your Space with{" "}
              <span className="text-terracotta">Art &amp; Creativity</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Bringing your dream spaces to life with beautiful painting, POP and
              creative interior design solutions.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/designs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta hover:shadow-md"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-charcoal/20 bg-white px-7 py-3.5 text-sm font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta"
              >
                Get in Touch
              </Link>
            </div>

            {/* Subtle Craftsmanship Highlights */}
            <div className="grid grid-cols-3 gap-4 border-t border-sand pt-6 sm:max-w-md">
              <div>
                <p className="font-serif text-xl font-bold text-charcoal sm:text-2xl">
                  Custom
                </p>
                <p className="text-xs text-charcoal-muted">Wall Textures</p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-charcoal sm:text-2xl">
                  Bespoke
                </p>
                <p className="text-xs text-charcoal-muted">POP Ceilings</p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-charcoal sm:text-2xl">
                  Clean
                </p>
                <p className="text-xs text-charcoal-muted">Turnkey Finish</p>
              </div>
            </div>
          </div>

          {/* Right Large Hero Photograph Carousel */}
          <div className="lg:col-span-6">
            <div
              className="relative overflow-hidden rounded-3xl border border-sand/80 bg-beige shadow-xl"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/12] lg:aspect-[5/4]">
                {heroSlides.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>

              {/* Minimal Floating Caption Card */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="rounded-2xl border border-white/40 bg-cream/90 p-4 backdrop-blur-md sm:max-w-xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                    {currentSlide.category}
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-charcoal">
                    {currentSlide.title}
                  </p>
                </div>

                {/* Slide Indicator Dots */}
                <div
                  className="hidden items-center gap-1.5 rounded-full border border-white/40 bg-cream/85 px-3 py-2 backdrop-blur-md sm:flex"
                  aria-label="Hero slide indicators"
                >
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show ${slide.category}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-5 bg-terracotta"
                          : "w-2 bg-charcoal/25 hover:bg-charcoal/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
