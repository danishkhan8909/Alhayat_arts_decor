import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const lastMod = "2026-12-29";

  const urls = [
    { path: "", priority: "1.0", changefreq: "weekly" },
    { path: "about", priority: "0.9", changefreq: "monthly" },
    { path: "services", priority: "0.9", changefreq: "monthly" },
    { path: "designs", priority: "0.9", changefreq: "weekly" },
    { path: "site-work", priority: "0.8", changefreq: "weekly" },
    { path: "projects", priority: "0.8", changefreq: "monthly" },
    { path: "testimonials", priority: "0.8", changefreq: "monthly" },
    { path: "contact", priority: "0.8", changefreq: "monthly" },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}/${path}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
