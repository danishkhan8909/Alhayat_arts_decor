"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { designCategories, designsData } from "@/data/designs";

const aspectClasses = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

export default function DesignGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredDesigns =
    activeCategory === "All"
      ? designsData
      : designsData.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredDesigns.length) % filteredDesigns.length
    );
  }, [filteredDesigns.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredDesigns.length
    );
  }, [filteredDesigns.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem =
    lightboxIndex !== null ? filteredDesigns[lightboxIndex] : null;

  return (
    <section id="designs" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            Portfolio Gallery
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Our Designs &amp; Craftsmanship
          </h2>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Browse our curated collection of wall textures, POP ceilings,
            painting finishes, and interior concepts.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter designs by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {designCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-charcoal text-white shadow-sm"
                    : "border border-sand bg-cream text-charcoal-muted hover:border-terracotta/50 hover:text-terracotta"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Portfolio Grid */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredDesigns.map((design, idx) => (
            <div
              key={design.id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-sand bg-beige shadow-sm transition-all duration-300 hover:shadow-xl animate-fade-in"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${design.title} in full size`}
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    aspectClasses[design.aspect] || "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={design.image}
                    alt={design.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-terracotta px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                        {design.category}
                      </span>
                      <h3 className="mt-2 font-serif text-lg font-bold text-white">
                        {design.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/85 line-clamp-2">
                        {design.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white transition-colors hover:bg-terracotta"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev / Next Controls */}
            {filteredDesigns.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous design"
                  className="absolute left-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/70 text-white transition-colors hover:bg-terracotta"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next design"
                  className="absolute right-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/70 text-white transition-colors hover:bg-terracotta"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Full-Size Image */}
            <div className="max-h-[70vh] w-full overflow-hidden bg-charcoal">
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>

            {/* Caption */}
            <div className="flex flex-col justify-between gap-3 border-t border-sand bg-cream p-6 sm:flex-row sm:items-center">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
                  {currentItem.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-charcoal">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  {currentItem.description}
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium text-charcoal-muted">
                {lightboxIndex + 1} / {filteredDesigns.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
