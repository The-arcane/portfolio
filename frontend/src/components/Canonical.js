import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getProject } from "@/data/projects";

const ORIGIN = "https://www.raunaqadlakha.com";
const DEFAULT_TITLE = "Raunaq Adlakha — Software Developer | Applied AI & Full-Stack Portfolio";
const DEFAULT_DESC =
  "Portfolio of Raunaq Adlakha — Software Developer, Applied AI & Full-Stack Engineer, and Founder of SparkEdge Innovations in Delhi, India. Explore production web, mobile, and AI automation projects.";
const DEFAULT_IMAGE = `${ORIGIN}/assets/profile-photo.jpg`;
const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

function setMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function Canonical() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const projectMatch = cleanPath.match(/^\/projects\/([^/]+)$/);
    const project = projectMatch ? getProject(projectMatch[1]) : null;
    const isHome = cleanPath === "/";
    const isNotFound = !isHome && !project;

    const canonicalUrl = project ? `${ORIGIN}/projects/${project.slug}` : `${ORIGIN}/`;
    const title = isNotFound
      ? "Page Not Found (404) — Raunaq Adlakha"
      : project
        ? `${project.title} — Project Case Study | Raunaq Adlakha`
        : DEFAULT_TITLE;
    const description = isNotFound
      ? "The requested page could not be found on Raunaq Adlakha's portfolio."
      : project
        ? project.summary
        : DEFAULT_DESC;
    const image =
      project && project.image && !project.image.endsWith(".svg")
        ? `${ORIGIN}${project.image}`
        : DEFAULT_IMAGE;

    document.title = title;

    setMeta('meta[name="robots"]', "name", "robots", isNotFound ? "noindex, nofollow" : INDEX_ROBOTS);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (isNotFound) {
      if (link) link.remove();
    } else {
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
    }

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", isNotFound ? `${ORIGIN}${cleanPath}` : canonicalUrl);
    setMeta('meta[property="og:image"]', "property", "og:image", image);
    setMeta('meta[property="og:type"]', "property", "og:type", project ? "article" : "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);

    const scriptId = "project-jsonld";
    const existingScript = document.getElementById(scriptId);
    if (project) {
      const schema = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.summary,
            url: canonicalUrl,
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
              {
                "@type": "ListItem",
                position: 1,
                name: "Raunaq Adlakha",
                item: `${ORIGIN}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: project.title,
                item: canonicalUrl,
              },
            ],
          },
        ],
      };
      const script = existingScript || document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname]);

  return null;
}
