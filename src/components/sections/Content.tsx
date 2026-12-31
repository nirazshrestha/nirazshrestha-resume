import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { resume as r } from "@/data/resume";
import { sections } from "@/lib/sections";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ProjectView } from "./ProjectView";
function List({ items }: { items: string[] }) {
  return items.length ? (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ) : null;
}
function Contact() {
  const { location, email, socials, placeholder } = r.contact;
  return (
    <>
      {location && <p>{location}</p>}
      {email && (
        <>
          <div className="flex items-center gap-x-6 flex-wrap">
            <a className="email" href={"mailto:" + email}>
              {email}
              <ArrowUpRight />
            </a>
            <CopyEmail email={email} />
          </div>
          {placeholder && (
            <p className="text-sm">Sample email address · for preview only</p>
          )}
        </>
      )}
      {socials.map((s) => (
        <a key={s.url} href={s.url}>
          {s.label}
          <ArrowUpRight size={17} />
        </a>
      ))}
    </>
  );
}
export function Content() {
  const p = r.personal;
  const views = {
    About: (
      <>
        {p.photo && (
          <Image
            src={p.photo}
            alt={p.name}
            width={160}
            height={160}
            className="rounded-full mb-4"
          />
        )}
        {p.about && <p>{p.about}</p>}
        {p.objective && <p>{p.objective}</p>}
        <div className="tags">
          {p.interests.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </>
    ),
    Experience: r.experience.map((job) => (
      <article className="job" key={job.company + job.duration}>
        <h3>
          {job.title} · {job.company}
        </h3>
        <p>{[job.duration, job.location].filter(Boolean).join(" · ")}</p>
        <List items={[...job.responsibilities, ...job.achievements]} />
        <p className="tools">{job.technologies.join(" · ")}</p>
      </article>
    )),
    Skills: Object.entries(r.skills).map(([group, items]) =>
      items?.length ? (
        <div key={group} className="skill">
          <strong>{group}</strong>
          <div className="tags">
            {items.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
        </div>
      ) : null,
    ),
    Projects: r.projects.map((project) => (
      <ProjectView key={project.title} project={project} />
    )),
    Education: r.education.map((e) => (
      <article key={e.degree}>
        <h3>{e.degree}</h3>
        <p>
          {[e.institution, e.specialization, e.year]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </article>
    )),
    Certifications: r.certifications.map((c) => (
      <article key={c.name}>
        <h3>{c.name}</h3>
        <p>{[c.issuer, c.date].filter(Boolean).join(" · ")}</p>
        {c.credential && (
          <a href={c.credential}>
            Credential <ArrowUpRight size={17} />
          </a>
        )}
      </article>
    )),
    Achievements: <List items={r.achievements} />,
    Languages: <List items={r.languages} />,
    Contact: <Contact />,
  };
  return (
    <div className="content">
      {sections(r).map((name, i) => (
        <section className="wrap row" key={name} id={name.toLowerCase()}>
          <div>
            <span aria-hidden className="mono">
              / {String(i + 1).padStart(2, "0")}
            </span>
            <h2>{name}</h2>
          </div>
          <div>{views[name]}</div>
        </section>
      ))}
    </div>
  );
}
