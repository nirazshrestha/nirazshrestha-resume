import Image from "next/image";
import { ArrowDownRight, Mouse, Terminal } from "lucide-react";
import { resume } from "@/data/resume";
import { ResumeButton, Socials } from "@/components/ui/Links";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
function Sculpture() {
  return (
    <div className="art" aria-hidden="true">
      <div className="orbit" />
      <div className="orbit second" />
      <Image
        src="/knot.webp"
        width={1080}
        height={1093}
        fetchPriority="high"
        preload
        sizes="(max-width: 760px) 76vw, (max-width: 1370px) 35vw, 480px"
        alt=""
      />
      <span className="badge react">
        <svg viewBox="-12 -11 24 22" fill="none" stroke="#00a5df">
          <circle r="1.7" fill="#00a5df" />
          {[0, 60, 120].map((angle) => (
            <ellipse
              key={angle}
              rx="11"
              ry="4.2"
              transform={"rotate(" + angle + ")"}
            />
          ))}
        </svg>
      </span>
      <span className="badge ts">
        <b>TS</b>
      </span>
      <span className="badge terminal">
        <Terminal strokeWidth={2.5} />
      </span>
      <span className="badge node">
        <svg viewBox="0 0 44 48">
          <path
            fill="none"
            stroke="#399852"
            strokeWidth="3.4"
            strokeLinejoin="round"
            d="M22 2 41 13V35L22 46 3 35V13Z"
          />
          <text x="9" y="31" fill="#398c48" fontSize="20" fontWeight="700">
            JS
          </text>
        </svg>
      </span>
      <i />
      <i />
      <i />
    </div>
  );
}
export function Hero({ next }: { next?: string }) {
  const { name, role, summary } = resume.personal,
    words = role.split(" "),
    last = words.pop();
  return (
    <section className="hero">
      <AnimatedBackground />
      <div className="wrap stage">
        <div className="copy">
          <div className="intro">Hi, I’m {name}</div>
          <h1>
            <span className="sr-only">{resume.personal.qualifier} </span>
            {words.join(" ")} <span className="gradient">{last}.</span>
          </h1>
          <p>{summary}</p>
          <div className="actions">
            <ResumeButton />
            {resume.projects.length > 0 && (
              <a className="pill secondary" href="#projects">
                View Projects <ArrowDownRight size={19} />
              </a>
            )}
          </div>
          <Socials />
        </div>
        <Sculpture />
      </div>
      {next && (
        <a href={"#" + next.toLowerCase()} className="scroll">
          <Mouse size={20} />
          Scroll to explore
        </a>
      )}
    </section>
  );
}
