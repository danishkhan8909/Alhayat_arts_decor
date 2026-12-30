"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Camera,
  Video,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { sitePhotos, siteVideos } from "@/data/siteWork";
import { getWhatsAppUrl } from "@/data/business";

export default function SiteShowcase({ previewLimit = null, headingAs = "h2" }) {
  const Heading = headingAs;
  const [activeTab, setActiveTab] = useState("all");
  const [showAllPhotos, setShowAllPhotos] = useState(previewLimit === null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePhotos = showAllPhotos
    ? sitePhotos
    : sitePhotos.slice(0, previewLimit || sitePhotos.length);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + sitePhotos.length) % sitePhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % sitePhotos.length
    );
  }, []);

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

  const currentPhoto = lightboxIndex !== null ? sitePhotos[lightboxIndex] : null;
  const showPhotos = activeTab === "all" || activeTab === "photos";
  const showVideos = activeTab === "all" || activeTab === "videos";

  return (
    <section id="site-work" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            Real On-Site Work
          </span>
          <Heading className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Live Site Photos &amp; Videos
          </Heading>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Unfiltered photographs and walkthrough videos directly from our
            completed and ongoing client sites.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter site media"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
              activeTab === "all"
                ? "bg-charcoal text-white shadow-sm"
                : "border border-sand bg-white text-charcoal-muted hover:border-terracotta/50 hover:text-terracotta"
            }`}
          >
            All ({sitePhotos.length + siteVideos.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "photos"}
            onClick={() => setActiveTab("photos")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
              activeTab === "photos"
                ? "bg-charcoal text-white shadow-sm"
                : "border border-sand bg-white text-charcoal-muted hover:border-terracotta/50 hover:text-terracotta"
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>Site Photos ({sitePhotos.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "videos"}
            onClick={() => setActiveTab("videos")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
              activeTab === "videos"
                ? "bg-charcoal text-white shadow-sm"
                : "border border-sand bg-white text-charcoal-muted hover:border-terracotta/50 hover:text-terracotta"
            }`}
          >
            <Video className="h-4 w-4" />
            <span>Site Videos ({siteVideos.length})</span>
          </button>
        </div>

        {/* Videos Grid */}
        {showVideos && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {siteVideos.map((vid) => (
              <div
                key={vid.id}
                className="overflow-hidden rounded-3xl border border-sand bg-white p-3 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-charcoal">
                  <video
                    src={vid.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between px-3 pt-3 pb-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                      <Video className="h-3 w-3" />
                      Site Video
                    </span>
                    <p className="font-serif text-sm font-semibold text-charcoal sm:text-base">
                      {vid.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photos Grid */}
        {showPhotos && (
          <>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
              {visiblePhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${photo.title} in full size`}
                  className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-sand bg-beige text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-charcoal/70 via-transparent to-transparent p-3.5 opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-sm sm:inline-flex">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        {photo.title}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Show More / View All Controls */}
            {previewLimit !== null && sitePhotos.length > previewLimit && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowAllPhotos((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-white px-6 py-3 text-sm font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta"
                >
                  {showAllPhotos
                    ? "Show Fewer Site Photos"
                    : `Show All ${sitePhotos.length} Site Photos`}
                </button>
                <Link
                  href="/site-work"
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta"
                >
                  <span>Open Full Site Gallery</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox Modal */}
      {currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white transition-colors hover:bg-terracotta"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous site photo"
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/70 text-white transition-colors hover:bg-terracotta"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next site photo"
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/70 text-white transition-colors hover:bg-terracotta"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="max-h-[72vh] w-full overflow-hidden bg-charcoal">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-sand bg-cream p-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  Real On-Site Photo ({lightboxIndex + 1} / {sitePhotos.length})
                </span>
                <h3 className="mt-0.5 font-serif text-lg font-bold text-charcoal">
                  {currentPhoto.title} — Alhayat Art &amp; Decor
                </h3>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello Alhayat Art & Decor, I saw "${currentPhoto.title}" in your Site Work gallery and would like to enquire about similar work.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire About This Work</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
