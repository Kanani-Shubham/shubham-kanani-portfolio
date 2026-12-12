"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  Menu,
  X,
  BriefcaseBusiness,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import { profile } from "@/content/profile";
const nav = [
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Lab", "/#lab"],
  ["Experience", "/#experience"],
  ["Resume", "/resume/"],
];
function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Shubham Kanani home">
      <svg viewBox="0 0 78 43" width="65" height="38" aria-hidden>
        <path
          fill="currentColor"
          d="M32 1H15C5 1 1 7 1 14S6 25 15 25H20Q25 25 25 29Q25 33 20 33H1V41H21Q35 41 35 28V26L50 41H63L43 20L63 1H50L35 16V1H26V18Q23 17 20 17H15Q10 17 10 13Q10 9 15 9H32Z"
        />
        <circle cx="70" cy="36" r="5" fill="var(--blue)" />
      </svg>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        back.current?.focus();
      }
    }
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className="topbar">
      <div className="wrap topinner">
        <Logo />
        <nav className={open ? "nav open" : "nav"} id="navigation">
          {[...nav, ["Contact", "/#contact"]].map(([n, u]) => (
            <Link
              key={u}
              href={u}
              onClick={() => setOpen(false)}
              aria-current={path === u ? "page" : undefined}
            >
              {n}
            </Link>
          ))}
        </nav>
        <div className="mode">
          <Link
            className="btn black"
            href={path.startsWith("/recruiter") ? "/" : "/recruiter/"}
            onClick={() => setOpen(false)}
          >
            <BriefcaseBusiness size={16} />
            {path.startsWith("/recruiter")
              ? "Experience mode"
              : "Recruiter mode"}
          </Link>
          <button
            ref={back}
            className="navtoggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Social({ full = false }: { full?: boolean }) {
  return (
    <div className="social">
      {[
        [profile.github, "GitHub", Github],
        [profile.linkedin, "LinkedIn", Linkedin],
        ["mailto:" + profile.email, "Email", Mail],
      ].map(([u, n, Icon]) => (
        <a
          key={String(n)}
          href={String(u)}
          aria-label={String(n)}
          title={String(n)}
        >
          <Icon size={19} strokeWidth={1.7} />
          {full ? String(n) : null}
        </a>
      ))}
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <p>© 2026 Shubham Kanani</p>
        <div>
          <a href={profile.game}>Gamified portfolio</a>
          <a href="/#contact">Contact</a>
          <a href="#main">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
