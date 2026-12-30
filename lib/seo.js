import { businessConfig } from "@/data/business";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.alhayatarts.in";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const seoConfig = {
  siteUrl: SITE_URL,
  brandName: businessConfig.name,
  alternateNames: [
    "Alhayat Arts",
    "AlhayatArts",
    "Alhayat",
    "Al Hayat",
    "Al Hayat Arts",
    "Alhayat Arts Decor",
    "Al Hayat Arts Decor",
    "Alhayat Design Studio",
  ],
  founderName: "Nasru Siddique",
  locale: "en_IN",
  language: "en",
  defaultOgImage: `${SITE_URL}/images2/layered-living-pop-ceiling.jpeg`,
  logoUrl: `${SITE_URL}/logo/alhayat-logo.svg`,
  phone: "+91-9819916526",
  phoneDisplay: businessConfig.phoneDisplay,
  email: businessConfig.email,
  address: {
    streetAddress: "Vadala Sewri Gadi Adda, Haji Bander Road",
    addressLocality: "Wadala, Sewri, Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400015",
    addressCountry: "IN",
  },
  geo: {
    latitude: "19.0022",
    longitude: "72.8553",
  },
  openingHours: "Mo-Sa 09:00-20:00",
  areaServed: [
    "Wadala",
    "Sewri",
    "Dadar",
    "Matunga",
    "Sion",
    "Parel",
    "Lower Parel",
    "Worli",
    "Byculla",
    "Kurla",
    "Chembur",
    "Bandra",
    "Mumbai",
  ],
  socialProfiles: [
    businessConfig.social.instagram,
    businessConfig.social.facebook,
    businessConfig.social.youtube,
  ],
};

/**
 * Builds consistent Next.js page metadata with self-referencing canonical URL,
 * Open Graph, Twitter Card, and indexability directives.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  image,
  noIndex = false,
}) {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : seoConfig.defaultOgImage;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: seoConfig.brandName,
      locale: seoConfig.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
