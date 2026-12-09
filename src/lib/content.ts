import siteData from "@/content/site.json";
import servicesData from "@/content/services.json";
import partnersData from "@/content/partners.json";
import projectsData from "@/content/projects.json";
import industriesData from "@/content/industries.json";
import legalData from "@/content/legal.json";

// All editable content lives in src/content/*.json and is managed through
// the CMS at /admin (Decap CMS). Types are inferred from the JSON files.
export const site = siteData;
export const services = servicesData.items;
export const manufacturers = partnersData.manufacturers;
export const clients = partnersData.clients;
export const projects = projectsData.items;
export const industries = industriesData.items;
export const legal = legalData;

export type Service = (typeof services)[number];
export type Project = (typeof projects)[number];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
] as const;
