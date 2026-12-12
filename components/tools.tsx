"use client";
import { useState, useRef } from "react";
import {
  Copy,
  Check,
  X,
  Send,
  MessagesSquare,
  Search,
  ChevronDown,
} from "lucide-react";
import { projects } from "@/content/projects";
import { profile, experiments } from "@/content/profile";
export function CopyEmail() {
  const [state, msg] = useState("Copy email");
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          msg("Copied");
        } catch {
          msg("Select the address to copy");
        }
        setTimeout(() => msg("Copy email"), 2800);
      }}
    >
      {state === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{state}</span>
    </button>
  );
}
export function Skills() {
  const list = [
    "React",
    "Python",
    "Node.js",
    "Gemini",
    "TypeScript",
    "Flutter",
    "Supabase",
    "Flask",
    "Dart",
    "IndexedDB",
    "Groq",
    "PostgreSQL",
  ];
  const [skill, set] = useState("React");
  return (
    <div className="skills">
      <div className="chips">
        {list.map((item) => (
          <button
            key={item}
            aria-pressed={skill === item}
            onClick={() => set(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="links" aria-live="polite">
        {projects
          .filter(
            (p) =>
              p.stack.includes(skill) ||
              (skill === "Gemini" && p.stack.includes("Gemini Vision")),
          )
          .map((p) => (
            <a key={p.slug} href={"/projects/" + p.slug + "/"}>
              {p.name}
              <small>{p.tagline}</small>
            </a>
          ))}
      </div>
    </div>
  );
}
export function Directory() {
  const [q, set] = useState("");
  const [type, choose] = useState("All");
  const results = projects.filter(
    (p) =>
      (type === "All" || p.category === type) &&
      [p.name, p.tagline, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <div className="directory">
      <div className="filters">
        <div className="chips">
          {["All", "AI applications", "Web", "Mobile"].map((t) => (
            <button key={t} aria-pressed={type === t} onClick={() => choose(t)}>
              {t}
            </button>
          ))}
        </div>
        <label>
          <Search size={18} />
          <input
            value={q}
            onChange={(e) => set(e.target.value)}
            type="search"
            placeholder="Project or technology"
            aria-label="Search project or technology"
          />
        </label>
      </div>
      <div className="listing">
        {results.map((p) => (
          <a key={p.slug} href={"/projects/" + p.slug + "/"}>
            <img
              loading="lazy"
              width="128"
              height="80"
              alt=""
              src={"/images/" + p.slug + "/cover.webp"}
            />
            <span>
              {p.name}
              <small>{p.tagline}</small>
            </span>
            <span className="tag">{p.category}</span>
            <span>Case study</span>
          </a>
        ))}
      </div>
      {!results.length && (
        <p>
          No matches.{" "}
          <button
            className="inline"
            onClick={() => {
              set("");
              choose("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </div>
  );
}
function answer(q: string) {
  const t = q.toLowerCase();
  const project = projects.find(
    (p) =>
      t.includes(p.slug) ||
      t.includes(p.name.toLowerCase()) ||
      t.includes(p.name.toLowerCase().split(" ")[0]),
  );
  if (project) return project.summary + " " + project.solution;
  const exp = experiments.find((p) =>
    t.includes(p.name.toLowerCase().split(" ")[0]),
  );
  if (exp) return exp.note;
  if (/contact|email|linkedin|hire/.test(t))
    return "Email " + profile.email + " or reach me on LinkedIn.";
  if (/internship|available|join|location|remote/.test(t))
    return (
      profile.interests +
      " I’m based in Gujarat and open to remote, hybrid or on-site work."
    );
  if (/educat|college|univers|study|gra[d]|cgpa|student|degree/.test(t))
    return [
      profile.degree,
      profile.university,
      profile.standing,
      profile.graduation,
      "CGPA " + profile.cgpa,
    ].join(" · ");
  if (/award|score|hack|rank|promptwars/.test(t)) return projects[1].result;
  if (/research|paper/.test(t))
    return (
      "I co-authored “" +
      profile.paper +
      "” in the Journal of Academic Trends & Innovative Research, January 2026."
    );
  if (/experience|job|career/.test(t))
    return "I interned at Fuellens in Android development in 2025 and at RankerMonkey in SEO in 2024.";
  if (/skill|tech|stack|language/.test(t))
    return "I use Python and Flask for AI services, React and TypeScript for web apps and Flutter for mobile. I also work with retrieval, OCR and LLM APIs.";
  const matched = projects.filter((p) =>
    p.stack.some((s) => t.includes(s.toLowerCase())),
  );
  if (matched.length)
    return "Take a look at " + matched.map((p) => p.name).join(", ") + ".";
  if (/project|build|work|portfolio/.test(t))
    return "Start with TalentOS AI for career guidance, EcoSphere AI for receipt scanning or MockMate AI for interview feedback. Ask about a project by name.";
  return "I don’t have that detail in this portfolio. Try a project name, skills, internships or education.";
}
export function Ask() {
  const ref = useRef<HTMLDialogElement>(null);
  const [a, set] = useState("");
  const [q, type] = useState("");
  return (
    <>
      <button className="btn" onClick={() => ref.current?.showModal()}>
        <MessagesSquare size={17} />
        Ask Shubham AI
      </button>
      <dialog ref={ref} className="qa">
        <button
          aria-label="Close"
          className="close"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <h3>Ask Shubham AI</h3>
        <p>
          A local guide with preset answers from this portfolio. Your questions
          stay in this tab.
        </p>
        <div className="chips">
          {["Internships", "Skills", "Education", "Projects"].map((s) => (
            <button
              key={s}
              onClick={() => {
                set(answer(s));
                type(s);
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <p aria-live="polite">{a}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) set(answer(q));
          }}
        >
          <input
            value={q}
            onChange={(e) => type(e.target.value)}
            aria-label="Your question"
            placeholder="Ask about my work"
          />
          <button aria-label="Ask">
            <Send size={18} />
          </button>
        </form>
      </dialog>
    </>
  );
}
export function Disclosure({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <details>
      <summary>
        {heading}
        <ChevronDown size={18} />
      </summary>
      {children}
    </details>
  );
}
