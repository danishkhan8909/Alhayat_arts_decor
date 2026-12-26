"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin, Mail, Clock, ExternalLink, Send } from "lucide-react";
import { businessConfig, getWhatsAppUrl } from "@/data/business";
import { servicesData } from "@/data/services";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: servicesData[0].title,
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, "").length < 7) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please share a brief message about your space.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello ${businessConfig.name},`,
      `I would like to enquire about your services.`,
      ``,
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      formData.email.trim() ? `*Email:* ${formData.email.trim()}` : null,
      `*Service:* ${formData.service}`,
      `*Message:* ${formData.message.trim()}`,
    ].filter(Boolean);

    const whatsappUrl = getWhatsAppUrl(lines.join("\n"));
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-terracotta">
            Get In Touch
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Let&apos;s Make Your Space Beautiful
          </h2>
          <p className="mt-3 text-base text-charcoal-muted sm:text-lg">
            Share your project details below to send an instant enquiry directly
            on WhatsApp, or call us to schedule a site visit.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left Contact Info & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-sand bg-cream p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal">
                  Direct Contact
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Quick response for home visits, measurements, and estimates.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={businessConfig.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-white px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="space-y-4 border-t border-sand pt-5 text-sm text-charcoal-muted">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div>
                    <p className="font-semibold text-charcoal">Phone</p>
                    <p>{businessConfig.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div>
                    <p className="font-semibold text-charcoal">Email</p>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        businessConfig.email
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all transition-colors hover:text-terracotta hover:underline"
                    >
                      {businessConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div>
                    <p className="font-semibold text-charcoal">Studio Address</p>
                    <p>{businessConfig.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div>
                    <p className="font-semibold text-charcoal">Working Hours</p>
                    <p>{businessConfig.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Location */}
            <div className="overflow-hidden rounded-3xl border border-sand bg-beige/70 p-6">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-terracotta/40 bg-cream/80 px-6 py-10 text-center">
                <MapPin className="h-8 w-8 text-terracotta" />
                <p className="mt-3 font-serif text-lg font-semibold text-charcoal">
                  Studio Location
                </p>
                <p className="mt-1 max-w-xs text-xs text-charcoal-muted">
                  {businessConfig.address}
                </p>
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form -> Opens WhatsApp */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-sand bg-cream p-6 sm:p-10 shadow-sm space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  Send a WhatsApp Enquiry
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Submitting this form validates your details and opens WhatsApp
                  with your pre-filled message.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Full Name <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Phone Number <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Select Service
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full Home Painting & POP">
                      Full Home Painting &amp; POP
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-charcoal"
                >
                  Project Details / Message{" "}
                  <span className="text-terracotta">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your room, wall texture idea, POP ceiling, or timeline..."
                  className="mt-1.5 w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta hover:shadow-md"
              >
                <Send className="h-4 w-4" />
                <span>Send Enquiry via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
