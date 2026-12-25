"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/data/business";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Designs", href: "/designs" },
  { label: "Site Work", href: "/site-work" },
  { label: "Projects", href: "/projects" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
        >
          <img
            src="/logo/alhayat-logo.svg"
            alt="Alhayat Art & Decor"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-lg"
          />
          <div className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-wide text-charcoal sm:text-lg">
              {businessConfig.name}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-widest text-charcoal-muted sm:block">
              Painting • POP • Interiors
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-terracotta focus:outline-none focus-visible:text-terracotta ${
                  isActive ? "text-terracotta" : "text-charcoal-muted"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop WhatsApp CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta-dark hover:shadow-md sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sand bg-white text-charcoal transition-colors hover:bg-beige lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-sand/70 bg-cream px-4 py-4 lg:hidden animate-fade-in">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-beige hover:text-terracotta ${
                    isActive ? "bg-beige text-terracotta" : "text-charcoal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
