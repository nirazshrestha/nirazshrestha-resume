import type { Resume } from "@/types/resume";
export function sections(r: Resume) {
  const p = r.personal,
    c = r.contact;
  return (
    [
      "About",
      "Experience",
      "Skills",
      "Projects",
      "Education",
      "Certifications",
      "Achievements",
      "Languages",
      "Contact",
    ] as const
  ).filter((label) => {
    switch (label) {
      case "About":
        return p.about || p.objective || p.interests.length || p.photo;
      case "Skills":
        return Object.values(r.skills).some((items) => items?.length);
      case "Contact":
        return c.email || c.location || c.socials.length;
      default:
        return r[
          label.toLowerCase() as
            | "projects"
            | "experience"
            | "education"
            | "certifications"
            | "achievements"
            | "languages"
        ].length;
    }
  });
}
