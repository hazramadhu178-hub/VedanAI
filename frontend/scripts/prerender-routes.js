
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

import {
  getCanonicalUrl,
  getMetadataForPath,
  publicRoutes,
} from "../src/routeMetadata.js";
import { getStructuredDataForPath } from "../src/structuredData.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(scriptDirectory, "../dist");
const templatePath = path.join(outputDirectory, "index.html");
const manifestPath = path.join(outputDirectory, ".vite", "manifest.json");

const template = await readFile(templatePath, "utf8");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

const routeModules = {
  "/": "src/pages/HomePage.jsx",
  "/about": "src/pages/AboutPage.jsx",
  "/services": "src/pages/ServicesPage.jsx",
  "/projects": "src/pages/ProjectsPage.jsx",
  "/contact": "src/pages/ContactPage.jsx",
  "/terms-and-conditions": "src/pages/TermsPage.jsx",
  "/privacy-policy": "src/pages/PrivacyPage.jsx",
};

const expectedHeadings = {
  "/": "Empower Your Business With Smarter Software.",
  "/about": "We Design, Build & Scale Software That Moves Business Forward.",
  "/services": "Web, Backend & SEO Services for Your Project",
  "/services/web-development": "Custom Web Development for Businesses That Want to Grow",
  "/services/static-website-design": "Fast and Responsive Static Website Design for Businesses",
  "/services/backend-development": "Custom Backend Development for Reliable Web Applications",
  "/services/seo-digital-growth": "SEO, GEO & AEO Services to Grow Your Online Visibility",
  "/projects": "Illustrative Project Concepts",
  "/contact": "Let’s Start Something Great Together.",
  "/terms-and-conditions": "Terms and Conditions",
  "/privacy-policy": "Privacy Policy",
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function replaceTagAttribute(html, selector, attribute, value) {
  const tagPattern = new RegExp(
    `<${selector.tag}(?=[^>]*\\b${selector.attribute}=["']${selector.value}["'])[^>]*>`,
    "i"
  );

  const tag = html.match(tagPattern)?.[0];

  if (!tag) {
    throw new Error(
      `Could not find ${selector.tag} with ${selector.attribute}="${selector.value}"`
    );
  }

  const attributePattern = new RegExp(
    `\\b${attribute}=(["'])(.*?)\\1`,
    "i"
  );

  if (!attributePattern.test(tag)) {
    throw new Error(
      `Could not find ${attribute} attribute on ${selector.tag}`
    );
  }

  return html.replace(
    tagPattern,
    tag.replace(
      attributePattern,
      `${attribute}="${escapeHtml(value)}"`
    )
  );
}

function renderMetadata(html, route) {
  const metadata = getMetadataForPath(route);
  const canonicalUrl = getCanonicalUrl(route);

  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${title}</title>`
  );

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "name", value: "description" },
    "content",
    description
  );

  html = replaceTagAttribute(
    html,
    { tag: "link", attribute: "rel", value: "canonical" },
    "href",
    canonicalUrl
  );

  for (const property of ["og:title", "og:description"]) {
    html = replaceTagAttribute(
      html,
      { tag: "meta", attribute: "property", value: property },
      "content",
      property === "og:title" ? metadata.title : metadata.description
    );
  }

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "property", value: "og:url" },
    "content",
    canonicalUrl
  );

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "property", value: "og:type" },
    "content",
    metadata.ogType
  );

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "property", value: "og:image" },
    "content",
    metadata.ogImage
  );

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "property", value: "og:image:alt" },
    "content",
    metadata.ogImageAlt
  );

  for (const name of ["twitter:title", "twitter:description"]) {
    html = replaceTagAttribute(
      html,
      { tag: "meta", attribute: "name", value: name },
      "content",
      name === "twitter:title" ? metadata.title : metadata.description
    );
  }

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "name", value: "twitter:card" },
    "content",
    metadata.twitterCard
  );

  html = replaceTagAttribute(
    html,
    { tag: "meta", attribute: "name", value: "twitter:image" },
    "content",
    metadata.twitterImage
  );

  return html;
}

function renderStructuredData(html, route) {
  const scriptPattern =
    /<script id=["']vedanai-structured-data["'] type=["']application\/ld\+json["']>[\s\S]*?<\/script>/i;

  if (!scriptPattern.test(html)) {
    throw new Error("Could not find the structured data script in the HTML template");
  }

  const json = JSON.stringify(getStructuredDataForPath(route)).replace(
    /</g,
    "\\u003c"
  );

  return html.replace(
    scriptPattern,
    `<script id="vedanai-structured-data" type="application/ld+json">${json}</script>`
  );
}

function renderRouteStyles(html, route) {
  const modulePath = route.startsWith("/services/")
    ? "src/pages/ServiceDetailPage.jsx"
    : routeModules[route];
  const visited = new Set();
  const stylesheets = new Set();

  function collectStyles(moduleKey) {
    if (visited.has(moduleKey)) return;
    visited.add(moduleKey);

    const entry = manifest[moduleKey];
    if (!entry) {
      throw new Error(`Could not find ${moduleKey} in the Vite manifest`);
    }

    (entry.css || []).forEach((stylesheet) => stylesheets.add(stylesheet));
    (entry.imports || []).forEach(collectStyles);
  }

  collectStyles(modulePath);

  const existingStylesheets = new Set(
    [...html.matchAll(/<link\b[^>]*>/gi)]
      .map(([tag]) => {
        if (!/\brel=["']stylesheet["']/i.test(tag)) return null;
        return tag.match(/\bhref=["']([^"']+)["']/i)?.[1] || null;
      })
      .filter(Boolean)
  );
  const links = [...stylesheets]
    .map((stylesheet) => `/${stylesheet}`)
    .filter((href) => !existingStylesheets.has(href))
    .map((href) => `<link rel="stylesheet" crossorigin href="${href}" />`)
    .join("\n");

  return html.replace("</head>", `${links}\n  </head>`);
}

function renderRootContent(html, markup) {
  const rootPattern = /<div id=["']root["']>\s*<\/div>/i;

  if (!rootPattern.test(html)) {
    throw new Error("Could not find an empty root element in the HTML template");
  }

  return html.replace(rootPattern, `<div id="root">${markup}</div>`);
}

function normalizeText(html) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "’")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function validateRenderedPage(html, route) {
  const metadata = getMetadataForPath(route);
  const expectedCanonical = getCanonicalUrl(route);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const canonicalCount = [...html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)].length;
  const ogUrlCount = [...html.matchAll(/<meta\b[^>]*property=["']og:url["'][^>]*>/gi)].length;
  const jsonLdScripts = [
    ...html.matchAll(
      /<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];

  if (normalizeText(title || "") !== normalizeText(metadata.title)) {
    throw new Error(`Incorrect page title for ${route}`);
  }

  if (
    !html.includes(`name="description" content="${escapeHtml(metadata.description)}"`) &&
    !html.includes(`content="${escapeHtml(metadata.description)}" name="description"`)
  ) {
    throw new Error(`Incorrect meta description for ${route}`);
  }

  if (
    canonicalCount !== 1 ||
    !html.includes(`rel="canonical" href="${expectedCanonical}"`)
  ) {
    throw new Error(`Incorrect or duplicated canonical URL for ${route}`);
  }

  if (ogUrlCount !== 1 || !html.includes(`property="og:url" content="${expectedCanonical}"`)) {
    throw new Error(`Incorrect or duplicated og:url for ${route}`);
  }

  if (
    h1Matches.length !== 1 ||
    normalizeText(h1Matches[0][1]) !== normalizeText(expectedHeadings[route])
  ) {
    throw new Error(`Incorrect or missing H1 for ${route}`);
  }

  if (jsonLdScripts.length !== 1) {
    throw new Error(`Expected exactly one JSON-LD script for ${route}`);
  }

  let structuredData;
  try {
    structuredData = JSON.parse(jsonLdScripts[0][1]);
  } catch (error) {
    throw new Error(`Invalid JSON-LD for ${route}: ${error.message}`);
  }

  const graph = structuredData["@graph"];
  if (
    structuredData["@context"] !== "https://schema.org" ||
    !Array.isArray(graph) ||
    graph.filter((item) => item["@type"] === "Organization").length !== 1 ||
    graph.filter((item) => item["@type"] === "WebSite").length !== 1
  ) {
    throw new Error(`Missing or duplicated Organization/WebSite JSON-LD for ${route}`);
  }

  const graphIds = graph.map((item) => item["@id"]).filter(Boolean);
  if (new Set(graphIds).size !== graphIds.length) {
    throw new Error(`Duplicate JSON-LD @id values for ${route}`);
  }

  const serviceCount = graph.filter((item) => item["@type"] === "Service").length;
  const expectedServiceCount = route.startsWith("/services/")
    ? 1
    : route === "/services"
      ? publicRoutes.filter((item) => item.startsWith("/services/")).length
      : 0;
  const breadcrumbCount = graph.filter((item) => item["@type"] === "BreadcrumbList").length;

  if (
    serviceCount !== expectedServiceCount ||
    breadcrumbCount !== (route.startsWith("/services/") ? 1 : 0)
  ) {
    throw new Error(`Incorrect Service/BreadcrumbList JSON-LD for ${route}`);
  }
}

function generateSitemap(routes) {
  const urls = routes.map((route) => {
    const canonicalUrl = getCanonicalUrl(route);

    return `  <url>
    <loc>${escapeXml(canonicalUrl)}</loc>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

// Validate public routes.
if (new Set(publicRoutes).size !== publicRoutes.length) {
  throw new Error("Public route list contains duplicate paths");
}

// Render every public route from the same React tree used by the browser app.
const vite = await createServer({
  configFile: path.resolve(scriptDirectory, "../vite.config.ts"),
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

  for (const route of publicRoutes) {
    let html = renderMetadata(template, route);
    html = renderStructuredData(html, route);
    html = renderRouteStyles(html, route);
    html = renderRootContent(html, await render(route));
    validateRenderedPage(html, route);

    const filePath =
      route === "/"
        ? path.join(outputDirectory, "index.html")
        : path.join(outputDirectory, `${route.slice(1)}.html`);

    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, html, "utf8");
  }
} finally {
  await vite.close();
}

// Generate sitemap automatically from publicRoutes.
await writeFile(
  path.join(outputDirectory, "sitemap.xml"),
  generateSitemap(publicRoutes),
  "utf8"
);

console.log(
  `Generated prerendered HTML for ${publicRoutes.length} public routes.`
);

console.log(
  `Generated sitemap.xml with ${publicRoutes.length} URLs.`
);
