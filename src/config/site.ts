import { resume } from "@/data/resume";
const { personal: p, contact } = resume;
export const title = [
  p.name,
  [p.qualifier, p.role].filter(Boolean).join(" "),
].join(" — ");
export const origin = new URL(process.env.SITE_URL || "http://localhost:3000")
  .origin;
export const indexable =
  process.env.ENABLE_INDEXING === "true" &&
  origin.startsWith("https://") &&
  process.env.VERCEL_ENV !== "preview" &&
  !contact.placeholder;
export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  description: p.summary,
  url: origin,
  sameAs: contact.socials.map((s) => s.url),
};
