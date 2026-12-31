import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Project } from "@/types/resume";
export function ProjectView({ project: p }: { project: Project }) {
  const details = [
    ["Problem", p.problem],
    ["Contribution", p.contribution],
    ["Outcome", p.outcome],
  ].filter(([, value]) => value);
  return (
    <article className="project">
      {p.image && (
        <div className="overflow-hidden rounded-xl mb-6">
          <Image
            src={p.image}
            width={1000}
            height={600}
            className="w-full h-auto"
            alt={p.title + " screenshot"}
          />
        </div>
      )}
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <p className="tools">{p.technologies.join(" · ")}</p>
      {details.length > 0 && (
        <details>
          <summary>
            Project details <Plus size={18} />
          </summary>
          {details.map(([key, value]) => (
            <p key={key}>
              <strong>{key}</strong> — {value}
            </p>
          ))}
        </details>
      )}
      <div className="flex gap-6 flex-wrap">
        {[p.github, p.demo].map(
          (url, i) =>
            url && (
              <a key={i} href={url}>
                {i ? "Live demo" : "GitHub"} <ArrowUpRight size={17} />
              </a>
            ),
        )}
      </div>
    </article>
  );
}
