/**
 * Real On-Site Photos & Videos from /public/Site images/
 */

const siteImageFiles = [
  "nasru-on-site.jpg",
  "WhatsApp Image 2026-12-25 at 11.43.59 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.00 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.00 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.00 AM (2).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.01 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.01 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.01 AM (2).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.04 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.04 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.04 AM (2).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.05 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.05 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.06 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.06 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.06 AM (2).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.07 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.08 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.08 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.09 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.09 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.10 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.11 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.12 AM.jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.12 AM (1).jpeg",
  "WhatsApp Image 2026-12-25 at 11.44.13 AM.jpeg",
];

const siteVideoFiles = [
  {
    file: "WhatsApp Video 2026-12-25 at 11.44.05 AM.mp4",
    title: "On-Site Craftsmanship Walkthrough 1",
  },
  {
    file: "WhatsApp Video 2026-12-25 at 11.44.07 AM.mp4",
    title: "On-Site Craftsmanship Walkthrough 2",
  },
];

export const sitePhotos = siteImageFiles.map((file, idx) => ({
  id: `site-photo-${idx + 1}`,
  type: "photo",
  title: `Site Work #${idx + 1}`,
  src: encodeURI(`/Site images/${file}`),
  alt: `Alhayat Art & Decor real on-site work photo ${idx + 1}`,
}));

export const siteVideos = siteVideoFiles.map((item, idx) => ({
  id: `site-video-${idx + 1}`,
  type: "video",
  title: item.title,
  src: encodeURI(`/Site images/${item.file}`),
}));
