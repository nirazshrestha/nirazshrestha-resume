import { z } from "zod";
const value = z.string().trim().min(1);
const list = z.array(value).default([]);
const link = z
  .url({ protocol: /^https$/, hostname: z.regexes.domain })
  .refine((s) => {
    const u = new URL(s);
    return !u.password && !u.username;
  }, "Remove credentials");
const personal = z.object({
  name: value,
  role: value,
  qualifier: value.optional(),
  summary: value,
  about: value.optional(),
  interests: list,
  objective: value.optional(),
  photo: z
    .string()
    .regex(/^\/[\w/-]+\.(png|webp|jpg)$/)
    .optional(),
});
const contact = z.object({
  email: z.email().optional(),
  placeholder: z.boolean().default(false),
  location: value.optional(),
  socials: z.array(z.object({ label: value, url: link })).default([]),
});
const experience = z.object({
  company: value,
  title: value,
  duration: value,
  location: value.optional(),
  responsibilities: list,
  achievements: list,
  technologies: list,
});
const project = z.object({
  title: value,
  description: value,
  problem: value.optional(),
  contribution: value.optional(),
  outcome: value.optional(),
  technologies: list,
  github: link.optional(),
  demo: link.optional(),
  image: z
    .string()
    .regex(/^\/[\w/-]+\.(png|webp|jpg)$/)
    .optional(),
});
export const skillGroups = [
  "Programming languages",
  "Backend development",
  "Frontend development",
  "Databases",
  "API development",
  "Cloud and DevOps",
  "Testing and automation",
  "Development tools",
] as const;
export const schema = z.object({
  personal,
  contact: contact.default({ socials: [], placeholder: false }),
  experience: z.array(experience).default([]),
  skills: z.partialRecord(z.enum(skillGroups), list).default({}),
  projects: z.array(project).default([]),
  education: z
    .array(
      z.object({
        degree: value,
        institution: value,
        year: value.optional(),
        specialization: value.optional(),
      }),
    )
    .default([]),
  certifications: z
    .array(
      z.object({
        name: value,
        issuer: value,
        date: value.optional(),
        credential: link.optional(),
      }),
    )
    .default([]),
  languages: list,
  achievements: list,
});
export type Resume = z.output<typeof schema>;
export type Project = z.output<typeof project>;
export type ResumeInput = z.input<typeof schema>;
