import { resume } from "@/data/resume";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { existsSync } from "node:fs";
import { PrintButton } from "./PrintButton";
export function Brand() {
  return (
    <a href="#top" className="brand">
      <span>&lt;</span>
      {resume.personal.name
        .split(" ")
        .map((w) => w[0])
        .join("")}
      <span>/&gt;</span>
      <span className="sr-only"> {resume.personal.name} home</span>
    </a>
  );
}
export function ResumeButton() {
  return existsSync("public/documents/resume.pdf") ? (
    <a className="pill primary" href="/documents/resume.pdf" download>
      <Download size={18} />
      Download Resume
    </a>
  ) : (
    <PrintButton />
  );
}
export function Socials() {
  const { email, socials } = resume.contact;
  return (
    <div className="socials flex items-center gap-4">
      {socials.map(({ label, url }) => (
        <a
          key={url}
          href={url}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label === "GitHub" ? (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 22v-3c-4 1.3-4-2-6-2.5M15 22v-3.9c0-1-.2-1.6-.8-2 3.3-.4 6.8-1.6 6.8-7a5.5 5.5 0 0 0-1.5-3.8c.3-1 .3-2-.1-3.3-1 0-2.3.4-4 1.5a13 13 0 0 0-6.8 0C7 2.4 5.6 2 4.6 2c-.4 1.3-.4 2.3-.1 3.3A5.5 5.5 0 0 0 3 9c0 5.5 3.5 6.7 6.8 7.1-.6.4-.8 1-.8 2V19" />
            </svg>
          ) : label === "LinkedIn" ? (
            <strong className="text-xl">in</strong>
          ) : (
            label
          )}
        </a>
      ))}
      {email && (
        <a href="#contact" aria-label="Email contact">
          <Mail size={23} />
        </a>
      )}
      {(email || socials.length > 0) && (
        <>
          <i />
          <a href="#contact">
            Get in touch <ArrowUpRight size={17} />
          </a>
        </>
      )}
    </div>
  );
}
