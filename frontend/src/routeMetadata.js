import { servicesBySlug } from "./serviceCatalog.js";

const siteUrl = "https://vedanai.pages.dev";
const socialImageUrl = `${siteUrl}/images/hero-hands.webp`;

const socialMetadata = {
  ogType: "website",
  ogImage: socialImageUrl,
  ogImageAlt: "A metallic robotic hand and a human hand reaching toward each other",
  twitterCard: "summary_large_image",
  twitterImage: socialImageUrl,
};

export const pageMetadata = {
  home: {
    title: "VedanAI | Web Development, Backend & SEO",
    description:
      "VedanAI provides web development, backend engineering, static website design, and technical SEO services.",
    path: "/",
  },
  about: {
    title: "About VedanAI | Software Development Studio",
    description:
      "Learn about VedanAI's web development, backend engineering, and technical SEO services and project approach.",
    path: "/about",
  },
  services: {
    title: "Web Development, Backend & SEO Services | VedanAI",
    description:
      "Explore VedanAI's web development, static website design, backend development, and technical SEO services.",
    path: "/services",
  },
  projects: {
    title: "Illustrative Software Project Concepts | VedanAI",
    description:
      "Browse illustrative website, backend, commerce, and SEO project concepts. These examples are not published client case studies.",
    path: "/projects",
  },
  contact: {
    title: "Contact VedanAI | Start a Software Project",
    description:
      "Contact VedanAI about web development, backend engineering, static website design, or technical SEO.",
    path: "/contact",
  },
  terms: {
    title: "Terms and Conditions | VedanAI",
    description:
      "Read the Terms and Conditions governing access to and use of the VedanAI website and services.",
    path: "/terms-and-conditions",
  },
  privacy: {
    title: "Privacy Policy | VedanAI",
    description:
      "Learn how VedanAI collects, uses, stores, and protects information when you visit our website or use our services.",
    path: "/privacy-policy",
  },
};

export const publicRoutes = [
  "/",
  "/about",
  "/services",
  ...Object.keys(servicesBySlug).map((slug) => `/services/${slug}`),
  "/projects",
  "/contact",
  "/terms-and-conditions",
  "/privacy-policy",
];

export function getMetadataForPath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const serviceSlug = path.startsWith("/services/")
    ? path.slice("/services/".length)
    : "";
  const service = servicesBySlug[serviceSlug];

  if (service) {
    return {
      title: service.metaTitle,
      description: service.description,
      path: `/services/${service.slug}`,
      ...socialMetadata,
    };
  }

  const metadataByPath = {
    "/": pageMetadata.home,
    "/about": pageMetadata.about,
    "/services": pageMetadata.services,
    "/projects": pageMetadata.projects,
    "/contact": pageMetadata.contact,
    "/terms-and-conditions": pageMetadata.terms,
    "/privacy-policy": pageMetadata.privacy,
  };

  return {
    ...(metadataByPath[path] || pageMetadata.home),
    ...socialMetadata,
  };
}

export function getCanonicalUrl(pathname) {
  return new URL(getMetadataForPath(pathname).path, siteUrl).href;
}
