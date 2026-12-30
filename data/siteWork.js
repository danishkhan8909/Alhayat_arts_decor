/**
 * Real On-Site Photos & Videos from /public/Site images/
 */

const siteImageFiles = Array.from({ length: 24 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return `alhayat-site-work-${num}.jpeg`;
});

const siteVideoFiles = [
  {
    file: "alhayat-site-walkthrough-01.mp4",
    title: "On-Site Craftsmanship Walkthrough 1",
  },
  {
    file: "alhayat-site-walkthrough-02.mp4",
    title: "On-Site Craftsmanship Walkthrough 2",
  },
];

export const sitePhotos = siteImageFiles.map((file, idx) => ({
  id: `site-photo-${idx + 1}`,
  type: "photo",
  title: `Site Work #${idx + 1}`,
  src: encodeURI(`/Site images/${file}`),
  alt: `Alhayat Art & Decor real on-site POP ceiling, painting, and interior work photo #${idx + 1} in Mumbai`,
}));

export const siteVideos = siteVideoFiles.map((item, idx) => ({
  id: `site-video-${idx + 1}`,
  type: "video",
  title: item.title,
  src: encodeURI(`/Site images/${item.file}`),
}));
