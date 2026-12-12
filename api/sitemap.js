const ORIGIN = "https://www.raunaqadlakha.com";
const LASTMOD = "2026-12-13";

const paths = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/projects/prestige-school-mobile", priority: "0.9", changefreq: "monthly" },
  { path: "/projects/prestige-school-web", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/slotic", priority: "0.9", changefreq: "monthly" },
  { path: "/projects/artbling", priority: "0.9", changefreq: "monthly" },
  { path: "/projects/qrblaze-certifrenzy", priority: "0.9", changefreq: "monthly" },
  { path: "/projects/success-arrow-tracker", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/uhi-care", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/medibot", priority: "0.8", changefreq: "monthly" },
  { path: "/projects/campusos", priority: "0.8", changefreq: "monthly" },
];

module.exports = (req, res) => {
  const urls = paths.map(
    ({ path, priority, changefreq }) =>
      `  <url>\n    <loc>${ORIGIN}${path}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  );

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.end(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
};
