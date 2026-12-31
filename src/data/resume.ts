import { schema, type ResumeInput } from "@/types/resume";
const github = "https://github.com/nirazshrestha";
// Draft introduction and interests based on the supplied role and stack. Review before publication.
const data: ResumeInput = {
  personal: {
    name: "Niraz Shrestha",
    qualifier: "Aspiring",
    role: "Software Engineer",
    summary:
      "I’m an aspiring software engineer who enjoys building accessible web apps, from the interface to the API.",
    about:
      "I like figuring out how the pieces of a web app fit together. What happens after a click? How does the data get back to the screen? Those questions draw me to both frontend and backend development.",
    objective:
      "My goal is to build software that’s easy to use and easy for the next developer to understand.",
    interests: ["Web accessibility", "API design", "Developer tools"],
  },
  contact: {
    email: "you@example.com",
    placeholder: true,
    socials: [{ label: "GitHub", url: github }],
  },
  skills: {
    "Programming languages": ["JavaScript", "Python"],
    "Frontend development": ["HTML", "CSS", "React"],
    "Backend development": ["Node.js", "Express"],
    "Cloud and DevOps": ["Docker"],
    "Development tools": ["Git", "VS Code"],
  },
  projects: [
    {
      title: "Developer portfolio",
      description:
        "A responsive portfolio and printable résumé built from a single TypeScript file.",
      problem:
        "Keeping a web profile and a separate résumé in sync can mean editing every change twice.",
      contribution:
        "The site pairs a validated content model with reusable React sections and a dedicated print stylesheet.",
      outcome:
        "The same entries appear on screen and in the browser’s Save as PDF preview.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      github: github + "/nirazshrestha-resume",
    },
  ],
  // Add verified records here.
  experience: [],
  education: [],
  certifications: [],
  achievements: [],
  languages: [],
};
export const resume = schema.parse(data);
