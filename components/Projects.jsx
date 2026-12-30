"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Clock, X, MessageCircle } from "lucide-react";
import { projectsData } from "@/data/projects";
import { getWhatsAppUrl } from "@/data/business";

export default function Projects({ headingAs = "h2" }) {
  const Heading = headingAs;
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-beige/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
              Featured Case Studies
            </span>
            <Heading className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Some of Our Recent Work
            </Heading>
          </div>
          <p className="max-w-md text-sm text-charcoal-muted sm:text-base">
            Sample residential transformations showcasing our painting, POP
            ceiling, and decorative wall craftsmanship.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-beige">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-charcoal shadow-sm">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-bold text-charcoal">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-white transition-colors hover:bg-terracotta"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-beige">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
                  {selectedProject.category}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-charcoal">
                  {selectedProject.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-charcoal-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    {selectedProject.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-terracotta" />
                    {selectedProject.duration}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-charcoal-muted sm:text-base">
                {selectedProject.shortDescription}
              </p>

              <div className="rounded-2xl border border-sand bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Scope of Work
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-charcoal-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end pt-1">
                <a
                  href={getWhatsAppUrl(
                    `Hello Alhayat Art & Decor, I liked the "${selectedProject.title}" project and would like to discuss a similar design for my space.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire About Similar Work</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
