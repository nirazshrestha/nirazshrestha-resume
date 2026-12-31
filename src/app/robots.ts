import { origin, indexable } from "@/config/site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexable ? { sitemap: origin + "/sitemap.xml" } : {}),
  };
}
