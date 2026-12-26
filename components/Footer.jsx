import Link from "next/link";
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { businessConfig } from "@/data/business";
import { servicesData } from "@/data/services";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Our Designs", href: "/designs" },
  { label: "Site Work", href: "/site-work" },
  { label: "Recent Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo/alhayat-logo.svg"
                alt={businessConfig.name}
                width={38}
                height={38}
                className="h-9 w-9 rounded-lg border border-white/15"
              />
              <span className="font-serif text-lg font-bold tracking-wide text-white">
                {businessConfig.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-sand/80">
              {businessConfig.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={businessConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alhayat Art & Decor on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sand transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={businessConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alhayat Art & Decor on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sand transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={businessConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alhayat Art & Decor on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-sand transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/80">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand/80">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-terracotta"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sand/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>{businessConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    businessConfig.email
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition-colors hover:text-terracotta"
                >
                  {businessConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>{businessConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand/60 sm:flex-row">
          <p>
            &copy; {year} {businessConfig.name}. All rights reserved.
          </p>
          <p>Crafted for Painting, POP &amp; Interior Design</p>
        </div>
      </div>
    </footer>
  );
}
