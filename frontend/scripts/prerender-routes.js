
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  getCanonicalUrl,
  getMetadataForPath,
  publicRoutes,
} from "../src/routeMetadata.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(scriptDirectory, "../dist");
const templatePath = path.join(outputDirectory, "index.html");

const template = await readFile(templatePath, "utf8");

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

// Generate prerendered HTML pages.
for (const route of publicRoutes) {
  if (route === "/") continue;

  const filePath = path.join(
    outputDirectory,
    `${route.slice(1)}.html`
  );

  await mkdir(path.dirname(filePath), { recursive: true });

  await writeFile(
    filePath,
    renderMetadata(template, route),
    "utf8"
  );
}

// Generate sitemap automatically from publicRoutes.
const sitemap = generateSitemap(publicRoutes);

await writeFile(
  path.join(outputDirectory, "sitemap.xml"),
  sitemap,
  "utf8"
);

console.log(
  `Generated prerendered HTML for ${publicRoutes.length} public routes.`
);

console.log(
  `Generated sitemap.xml with ${publicRoutes.length} URLs.`
);
