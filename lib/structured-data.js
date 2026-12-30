import { seoConfig, SITE_URL } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { designsData } from "@/data/designs";
import { siteVideos } from "@/data/siteWork";
import { faqData } from "@/data/faq";

const IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  localBusiness: `${SITE_URL}/#localbusiness`,
  founder: `${SITE_URL}/#founder`,
  offerCatalog: `${SITE_URL}/#services-catalog`,
};

/**
 * Global entity graph (Organization, Person, WebSite, HomeAndConstructionBusiness / HousePainter, OfferCatalog + Services).
 */
export function getGlobalSchemaGraph() {
  const serviceEntities = servicesData.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/services#${service.id}`,
    name: service.title,
    description: service.shortDescription,
    image: `${SITE_URL}${service.image}`,
    provider: { "@id": IDS.localBusiness },
    areaServed: seoConfig.areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    serviceType: service.highlights,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": IDS.founder,
        name: seoConfig.founderName,
        jobTitle: "Founder & Lead Craftsman",
        worksFor: { "@id": IDS.organization },
        image: `${SITE_URL}/images/owner-alhayat.jpg`,
      },
      {
        "@type": "Organization",
        "@id": IDS.organization,
        name: seoConfig.brandName,
        alternateName: seoConfig.alternateNames,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: seoConfig.logoUrl,
        },
        founder: { "@id": IDS.founder },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: seoConfig.phone,
          email: seoConfig.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
        sameAs: seoConfig.socialProfiles,
      },
      {
        "@type": "WebSite",
        "@id": IDS.website,
        url: `${SITE_URL}/`,
        name: seoConfig.brandName,
        alternateName: seoConfig.alternateNames,
        description:
          "Official website of Alhayat Art & Decor (Alhayat Arts) for POP false ceilings, interior & exterior painting, wall decoration, and interior design in Mumbai.",
        publisher: { "@id": IDS.organization },
        inLanguage: "en-IN",
      },
      {
        "@type": ["HomeAndConstructionBusiness", "HousePainter"],
        "@id": IDS.localBusiness,
        name: seoConfig.brandName,
        alternateName: seoConfig.alternateNames,
        url: `${SITE_URL}/`,
        image: seoConfig.defaultOgImage,
        logo: seoConfig.logoUrl,
        description:
          "Alhayat Art & Decor by Nasru Siddique offers POP false ceilings, gypsum ceilings, interior & exterior painting, decorative wall textures, 3D wall panels, and home interior design in Mumbai.",
        founder: { "@id": IDS.founder },
        telephone: seoConfig.phone,
        email: seoConfig.email,
        address: {
          "@type": "PostalAddress",
          ...seoConfig.address,
        },
        geo: {
          "@type": "GeoCoordinates",
          ...seoConfig.geo,
        },
        areaServed: seoConfig.areaServed.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        openingHours: seoConfig.openingHours,
        sameAs: seoConfig.socialProfiles,
        hasOfferCatalog: { "@id": IDS.offerCatalog },
      },
      {
        "@type": "OfferCatalog",
        "@id": IDS.offerCatalog,
        name: "Painting, POP False Ceiling & Interior Design Services",
        itemListElement: serviceEntities.map((svc) => ({
          "@type": "Offer",
          itemOffered: { "@id": svc["@id"] },
        })),
      },
      ...serviceEntities,
    ],
  };
}

/**
 * Per-page WebPage + BreadcrumbList schema.
 */
export function getWebPageSchema({
  title,
  description,
  path = "/",
  pageType = "WebPage",
  breadcrumbName,
}) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const pageUrl = `${SITE_URL}${normalizedPath}`;

  const graph = [
    {
      "@type": pageType,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": IDS.website },
      about: { "@id": IDS.localBusiness },
      inLanguage: "en-IN",
    },
  ];

  if (normalizedPath !== "/" && breadcrumbName) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumbName,
          item: pageUrl,
        },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * ImageObject collection schema for /designs portfolio page.
 */
export function getDesignGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE_URL}/designs#gallery`,
    name: "Alhayat Art & Decor — POP Ceiling, Wall Art & Interior Designs",
    url: `${SITE_URL}/designs`,
    creator: { "@id": IDS.localBusiness },
    associatedMedia: designsData.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      description: item.description,
      contentUrl: `${SITE_URL}${item.image}`,
      thumbnailUrl: `${SITE_URL}${item.image}`,
      representativeOfPage: false,
    })),
  };
}

/**
 * VideoObject schema for real on-site walkthrough videos on /site-work.
 */
export function getSiteVideosSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": siteVideos.map((vid) => ({
      "@type": "VideoObject",
      "@id": `${SITE_URL}/site-work#${vid.id}`,
      name: `${vid.title} — Alhayat Art & Decor`,
      description:
        "Real on-site POP false ceiling, wall finishing, and interior craftsmanship walkthrough by Alhayat Art & Decor in Mumbai.",
      contentUrl: `${SITE_URL}${vid.src}`,
      thumbnailUrl: seoConfig.defaultOgImage,
      uploadDate: "2026-12-25T11:44:00+05:30",
      publisher: { "@id": IDS.organization },
    })),
  };
}

/**
 * FAQPage schema matching visible homepage FAQ questions and answers exactly.
 */
export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
