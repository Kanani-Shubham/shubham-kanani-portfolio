import {
  profile as p,
  experience,
  skills,
  certificates,
  resumes,
  experiments,
} from "@/content/profile";
import { projects } from "@/content/projects";
import {
  Download,
  Mail,
  CalendarDays,
  FileText,
  BookOpenText,
} from "lucide-react";
import { Social } from "./navigation";
import { Ask, CopyEmail, Disclosure, Skills } from "./tools";
import { Letter, Journal } from "./ui/elias-author-hero";
import Sphere from "./ui/closing-tiles-sphere";
import Orbit from "./ui/orbit-cards-hero";
export function Journey() {
  return (
    <div className="timeline">
      {experience.map((job) => (
        <article key={job.org}>
          <small>{job.year}</small>
          <div>
            <h3>{job.role}</h3>
            <strong>{job.org}</strong>
            <p>{job.description}</p>
          </div>
        </article>
      ))}
      <article>
        <small>{p.graduation}</small>
        <div>
          <h3>{p.degree}</h3>
          <strong>{p.university}</strong>
          <p>
            {p.schoolCity} · {p.standing}
            <br />
            CGPA {p.cgpa}
          </p>
        </div>
      </article>
    </div>
  );
}
export function Achievements() {
  return (
    <div className="achieve">
      <article>
        <div className="label">Hack2Skill PromptWars · 2026</div>
        <h3>
          Rank 161 <em>of 37,783</em>
        </h3>
        <p>
          My EcoSphere AI project scored 96.19 out of 100. It reads shopping
          receipts to help people track the impact of their purchases.
        </p>
        <a href="/projects/ecosphere/" className="inline">
          Explore EcoSphere
        </a>
      </article>
      <article>
        <div className="label">Research · January 2026</div>
        <h3>{p.paper}</h3>
        <p>
          I co-authored a review of 45 studies with Dhruv Ponda, Dharmik Vaja,
          Vishakha Savani and Prof. Dhaval R. Chandarana.
        </p>
        <p>Journal of Academic Trends & Innovative Research, 2(1), 352–357.</p>
        <a className="inline" href={p.publication}>
          Read the paper
        </a>
      </article>
      <Disclosure heading="Hackathons and university events">
        <p>
          At CodeWave in Bhavnagar I built MockMate AI. At the Odoo Hackathon I
          worked on the backend for LinkNLearn, a peer skill exchange. I also
          built the Android side of SoulSpeak for GMIU’s InnoApp event.
        </p>
      </Disclosure>
      <Disclosure heading="Certifications and training">
        <ul>
          {certificates.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Disclosure>
    </div>
  );
}
export function About() {
  return (
    <div className="wrap">
      <Letter />
      <div className="subhead">
        <h2>
          Tools <em>in use.</em>
        </h2>
        <p>Pick a technology to find projects I built with it.</p>
      </div>
      <Skills />
      <div className="duo">
        <div>
          <div className="label">Technical skills</div>
          <h2>
            From model <br />
            to <em>mobile.</em>
          </h2>
          <Ask />
        </div>
        <SkillList />
      </div>
    </div>
  );
}
export function SkillList() {
  return (
    <dl className="skillList">
      {skills.map((s) => (
        <div key={s.name}>
          <dt>{s.name}</dt>
          <dd>{s.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}
export function History() {
  return (
    <section className="wrap page" id="experience">
      <div className="duo">
        <div>
          <div className="label">Education and experience</div>
          <h2>
            My path <em>so far.</em>
          </h2>
        </div>
        <Journey />
      </div>
      <Achievements />
    </section>
  );
}
export function ResumeList() {
  return (
    <div className="cvList">
      {resumes.map((r) => (
        <article key={r.slug}>
          <FileText size={25} strokeWidth={1.4} />
          <div>
            <h3>{r.role}</h3>
            <p>{r.text}</p>
            <div className="related">
              {r.work.map((s) => (
                <a key={s} href={"/projects/" + s + "/"}>
                  {projects.find((p) => p.slug === s)?.name}
                </a>
              ))}
            </div>
          </div>
          <div className="actions">
            <a
              className="inline"
              href={"/resumes/" + r.slug + ".pdf"}
              target="_blank"
              rel="noreferrer"
            >
              Preview PDF
            </a>
            <a
              className="btn black"
              download
              href={"/resumes/" + r.slug + ".pdf"}
            >
              <Download size={16} />
              Download
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Contact() {
  return (
    <section id="contact" className="contact">
      <Sphere />
      <div className="wrap" data-sphere-copy="">
        <span className="available">
          <i />
          {p.available}
        </span>
        <h2>
          Let's build something <em>meaningful.</em>
        </h2>
        <p>
          I'm currently exploring six-month internship opportunities in AI
          engineering, full-stack development and software engineering.
        </p>
        <p>
          {p.location} · {p.formats}
        </p>
        <div className="actions">
          <a
            href={"mailto:" + p.email + "?subject=Internship%20opportunity"}
            className="btn white"
          >
            <Mail size={17} />
            Hire Me
          </a>
          <a
            href={
              "mailto:" +
              p.email +
              "?subject=Schedule%20a%20conversation&body=Hi%20Shubham%2C%0A%0ACould%20we%20meet%20on%20"
            }
            className="btn"
          >
            <CalendarDays size={16} />
            Schedule a Conversation
          </a>
        </div>
        <div className="mailrow">
          <a href={"mailto:" + p.email}>{p.email}</a>
          <CopyEmail />
        </div>
        <div className="endlinks">
          <Social full />
          <a href="/resume/">
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
export function More() {
  return (
    <div className="more">
      <div className="label">Also on my desk</div>
      {experiments.map((it) => (
        <article key={it.name}>
          <h3>
            {it.name}
            <small>{it.tag}</small>
          </h3>
          <p>{it.note}</p>
          {it.link && (
            <a className="inline" href={it.link}>
              GitHub
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
export function ShowJournal() {
  return (
    <div className="wrap">
      <Journal />
    </div>
  );
}
export function Showcase() {
  return (
    <div className="wrap lead">
      <div>
        <div className="label">
          <BookOpenText size={16} />
          Project archive
        </div>
        <h2>
          Explore all <em>my work.</em>
        </h2>
        <p>
          Browse all 13 case studies by technology, or flip a project over to
          see how it works.
        </p>
        <a href="/projects/" className="btn black">
          Open project gallery
        </a>
      </div>
      <Orbit />
    </div>
  );
}
