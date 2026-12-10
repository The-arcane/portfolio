const paths = [
  "/",
  "/projects/prestige-school-mobile",
  "/projects/prestige-school-web",
  "/projects/success-arrow-tracker",
  "/projects/qrblaze-certifrenzy",
  "/projects/uhi-care",
  "/projects/slotic",
  "/projects/artbling",
  "/projects/medibot",
];

module.exports = (req, res) => {
  const host = req.headers.host;
  const forwardedProtocol = req.headers["x-forwarded-proto"];
  const protocol = typeof forwardedProtocol === "string"
    ? forwardedProtocol.split(",")[0].trim()
    : "https";

  if (!host || !["http", "https"].includes(protocol)) {
    res.statusCode = 400;
    res.end("Invalid request host");
    return;
  }

  let origin;
  try {
    const url = new URL(`${protocol}://${host}`);
    if (url.username || url.password || url.pathname !== "/") {
      throw new Error("Invalid host");
    }
    url.hostname = url.hostname.replace(/^www\./, "");
    origin = url.origin;
  } catch {
    res.statusCode = 400;
    res.end("Invalid request host");
    return;
  }

  const urls = paths.map((path) => {
    const priority = path === "/" ? "1.0" : "0.8";
    return `  <url>\n    <loc>${origin}${path}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.end(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
};
