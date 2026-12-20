import { services, servicesBySlug } from "./serviceCatalog.js";

const siteUrl = "https://vedanai.pages.dev";
const organizationId = `${siteUrl}/#organization`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: "VedanAI",
  url: `${siteUrl}/`,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/logo.webp`,
  },
  email: "hello@vedanai.com",
  description:
    "VedanAI provides web development, backend engineering, static website design, and technical SEO services.",
};

const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "VedanAI",
  url: `${siteUrl}/`,
  publisher: { "@id": organizationId },
  inLanguage: "en",
};

export function getStructuredDataForPath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const serviceSlug = path.startsWith("/services/")
    ? path.slice("/services/".length)
    : "";
  const service = servicesBySlug[serviceSlug];
  const routeServices = service ? [service] : path === "/services" ? services : [];

  const graph = [
    organization,
    website,
    ...routeServices.map((item) => ({
      "@type": "Service",
      "@id": `${siteUrl}/services/${item.slug}#service`,
      name: item.name,
      serviceType: item.name,
      description: item.description,
      url: `${siteUrl}/services/${item.slug}`,
      provider: { "@id": organizationId },
    })),
  ];

  if (service) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: service.name,
          item: `${siteUrl}/services/${service.slug}`,
        },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
