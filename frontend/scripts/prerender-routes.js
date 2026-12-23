const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ORIGIN = "https://www.raunaqadlakha.com";
const DEFAULT_IMAGE = `${ORIGIN}/assets/profile-photo.jpg`;
const BUILD_DIR = path.resolve(__dirname, "..", "build");
const PROJECTS_PATH = path.resolve(__dirname, "..", "src", "data", "projects.js");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadProjects() {
  const src = fs.readFileSync(PROJECTS_PATH, "utf8");
  const executable = src.replace(/export\s+const\s+/g, "const ");
  const sandbox = {};
  vm.runInNewContext(`${executable}\nthis.__PROJECTS = PROJECTS;`, sandbox);
  return sandbox.__PROJECTS;
}

function replaceMeta(html, attr, key, value) {
  const escaped = escapeHtml(value);
  const re = new RegExp(`(<meta\\s+[^>]*${attr}="${key}"[^>]*content=")([^"]*)("[^>]*>)`, "i");
  if (re.test(html)) {
    return html.replace(re, `$1${escaped}$3`);
  }
  const reRev = new RegExp(`(<meta\\s+[^>]*content=")([^"]*)("[^>]*${attr}="${key}"[^>]*>)`, "i");
  if (reRev.test(html)) {
    return html.replace(reRev, `$1${escaped}$3`);
  }
  return html;
}

function buildProjectHtml(template, project) {
  const url = `${ORIGIN}/projects/${project.slug}`;
  const title = `${project.title} — Project Case Study | Raunaq Adlakha`;
  const description = project.summary;
  const image =
    project.image && !project.image.endsWith(".svg") ? `${ORIGIN}${project.image}` : DEFAULT_IMAGE;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${url}"/>`,
  );
  html = replaceMeta(html, "name", "description", description);
  html = replaceMeta(html, "property", "og:type", "article");
  html = replaceMeta(html, "property", "og:url", url);
  html = replaceMeta(html, "property", "og:title", title);
  html = replaceMeta(html, "property", "og:description", description);
  html = replaceMeta(html, "property", "og:image", image);
  html = replaceMeta(html, "property", "og:image:alt", `${project.title} — Case Study`);
  html = replaceMeta(html, "name", "twitter:card", "summary_large_image");
  html = replaceMeta(html, "name", "twitter:title", title);
  html = replaceMeta(html, "name", "twitter:description", description);
  html = replaceMeta(html, "name", "twitter:image", image);

  // Remove square 400x400 image hints when using a 16:9 project screenshot
  if (image !== DEFAULT_IMAGE) {
    html = html
      .replace(/<meta\s+property="og:image:type"[^>]*\/?>/gi, "")
      .replace(/<meta\s+property="og:image:width"[^>]*\/?>/gi, "")
      .replace(/<meta\s+property="og:image:height"[^>]*\/?>/gi, "");
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.summary,
        url,
        image,
        applicationCategory: project.category || "DeveloperApplication",
        author: {
          "@type": "Person",
          "@id": `${ORIGIN}/#person`,
          name: "Raunaq Adlakha",
          url: `${ORIGIN}/`,
        },
        keywords: project.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Raunaq Adlakha", item: `${ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
  );

  const highlightsHtml = project.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join("");
  const noscriptBlock = `<noscript><div style="background:#050505;color:#e8e6df;font-family:monospace;padding:32px;max-width:800px;margin:0 auto;line-height:1.6;"><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.summary)}</p><p>${escapeHtml(project.description.replace(/\n\n/g, " "))}</p><ul>${highlightsHtml}</ul><p>Tech Stack: ${escapeHtml(project.tags.join(", "))}</p><p><a href="/" style="color:#c8ff2e;">Back to Raunaq Adlakha Portfolio</a></p></div></noscript>`;
  html = html.replace(/<noscript>\s*<div[\s\S]*?<\/noscript>/i, noscriptBlock);

  return html;
}

function buildNotFoundHtml(template) {
  let html = template;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    "<title>Page Not Found (404) — Raunaq Adlakha</title>",
  );
  html = replaceMeta(html, "name", "robots", "noindex, nofollow");
  html = replaceMeta(
    html,
    "name",
    "description",
    "The requested page could not be found on Raunaq Adlakha's portfolio.",
  );
  html = html.replace(/<link\s+rel="canonical"[^>]*\/?>/gi, "");
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");
  return html;
}

function main() {
  const indexPath = path.join(BUILD_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error("build/index.html not found — run craco build first.");
  }
  const template = fs.readFileSync(indexPath, "utf8");
  const projects = loadProjects();

  for (const project of projects) {
    const dir = path.join(BUILD_DIR, "projects", project.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), buildProjectHtml(template, project), "utf8");
  }

  fs.writeFileSync(path.join(BUILD_DIR, "404.html"), buildNotFoundHtml(template), "utf8");
  console.log(`[prerender-routes] Generated ${projects.length} project HTML pages + 404.html`);
}

main();
