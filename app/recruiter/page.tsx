import { meta } from "@/content/site";
import {
  Journey,
  SkillList,
  Achievements,
  ResumeList,
} from "@/components/sections";
import { profile as p } from "@/content/profile";
import { projects } from "@/content/projects";
import { Social } from "@/components/navigation";
export const metadata = meta("Recruiter mode | Shubham Kanani", "/recruiter/");
export default function Page() {
  return (
    <div className="wrap recruit page">
      <div className="label">
        AI Engineer · Full Stack Developer · Software Engineer
      </div>
      <h1>Shubham Kanani</h1>
      <div className="recruitIntro">
        <div>
          <p>
            {p.summary} I've built 15+ projects across AI, web and mobile,
            including tools for career planning and document analysis.
          </p>
          <p>{p.interests}</p>
          <div className="actions">
            <a className="btn primary" href={"mailto:" + p.email}>
              {p.email}
            </a>
            <Social full />
          </div>
        </div>
        <aside>
          <div className="available">
            <i />
            {p.available}
          </div>
          <p>
            {p.location} · {p.formats}
          </p>
          <p>
            {p.degree}
            <br />
            {p.standing}
            <br />
            {p.graduation} · CGPA {p.cgpa}
          </p>
        </aside>
      </div>
      <h2>Resumes</h2>
      <ResumeList />
      <h2>Featured projects</h2>
      {projects.slice(0, 6).map((pr) => (
        <div className="recRow" key={pr.slug}>
          <h3>
            <a className="inline" href={"/projects/" + pr.slug + "/"}>
              {pr.name}
            </a>
          </h3>
          <div>
            {pr.summary}
            <p>{pr.stack.join(" · ")}</p>
          </div>
        </div>
      ))}
      <a className="inline" href="/projects/">
        All case studies
      </a>
      <h2>Experience and education</h2>
      <Journey />
      <h2>Technical skills</h2>
      <SkillList />
      <h2>Achievements and research</h2>
      <Achievements />
    </div>
  );
}
