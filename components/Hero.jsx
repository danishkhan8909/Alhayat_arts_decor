import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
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
              <a
                href="#designs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta hover:shadow-md"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-charcoal/20 bg-white px-7 py-3.5 text-sm font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta"
              >
                Get in Touch
              </a>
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

          {/* Right Large Hero Photograph */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sand/80 bg-beige shadow-xl">
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/12] lg:aspect-[5/4]">
                <img
                  src="/images/hero-living-room.jpg"
                  alt="Modern living room with warm terracotta textured accent wall and POP false ceiling"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Minimal Floating Caption Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/40 bg-cream/90 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                  Featured Finish
                </p>
                <p className="mt-0.5 font-serif text-base font-semibold text-charcoal">
                  Terracotta Limewash &amp; Cove POP Ceiling
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
