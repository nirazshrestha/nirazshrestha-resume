import { origin, indexable } from "@/config/site";
export default function sitemap() {
  return indexable ? [{ url: origin }] : [];
}
