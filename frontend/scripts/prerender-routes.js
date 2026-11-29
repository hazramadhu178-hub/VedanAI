import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getCanonicalUrl, getMetadataForPath, publicRoutes } from "../src/routeMetadata.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.resolve(scriptDirectory, "../dist");
const templatePath = path.join(outputDirectory, "index.html");
const template = await readFile(templatePath, "utf8");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceTagAttribute(html, selector, attribute, value) {
  const tagPattern = new RegExp(
    `<${selector.tag}(?=[^>]*\\b${selector.attribute}=["']${selector.value}["'])[^>]*>`,
    "i"
  );
  const tag = html.match(tagPattern)?.[0];

  if (!tag) {
    throw new Error(`Could not find ${selector.tag} with ${selector.attribute}="${selector.value}"`);
  }

  const attributePattern = new RegExp(`\\b${attribute}=(["'])(.*?)\\1`, "i");

  if (!attributePattern.test(tag)) {
    throw new Error(`Could not find ${attribute} attribute on ${selector.tag}`);
  }

  return html.replace(tagPattern, tag.replace(attributePattern, `${attribute}="${escapeHtml(value)}"`));
}

function renderMetadata(html, route) {
  const metadata = getMetadataForPath(route);
  const canonicalUrl = getCanonicalUrl(route);
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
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

if (new Set(publicRoutes).size !== publicRoutes.length) {
  throw new Error("Public route list contains duplicate paths");
}

for (const route of publicRoutes) {
  if (route === "/") continue;

  const filePath = path.join(outputDirectory, `${route.slice(1)}.html`);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, renderMetadata(template, route));
}

console.log(`Generated prerendered HTML for ${publicRoutes.length} public routes.`);
