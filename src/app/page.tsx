import { ArrowUp } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Brand, ResumeButton, Socials } from "@/components/ui/Links";
import { Hero } from "@/components/sections/Hero";
import { Content } from "@/components/sections/Content";
import { CursorGlow } from "@/components/animations/CursorGlow";
import { resume } from "@/data/resume";
import { sections } from "@/lib/sections";
import { person } from "@/config/site";
export default function Home() {
  const all = sections(resume),
    p = resume.personal;
  return (
    <div id="top">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header
        brand={<Brand />}
        links={all.filter((l) =>
          ["About", "Experience", "Skills", "Projects", "Contact"].includes(l),
        )}
      >
        <ResumeButton />
      </Header>
      <main id="main" tabIndex={-1}>
        <Hero next={all[0]} />
        <div className="print-intro hidden">
          <h1 className="text-3xl">{p.name}</h1>
          <strong>
            {p.qualifier} {p.role}
          </strong>
          <p>{p.summary}</p>
        </div>
        <Content />
      </main>
      <footer>
        <div className="wrap flex flex-wrap justify-between items-center gap-6 py-10">
          <div>
            © {new Date().getFullYear()} {p.name}
          </div>
          <Socials />
          <a href="#top">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </footer>
      <CursorGlow />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
