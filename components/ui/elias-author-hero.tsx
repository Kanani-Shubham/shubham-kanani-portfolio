"use client";
// Adapted from @clevision / elias-author-hero (21st.dev), including the type measurement,
// spring-driven book opening, ink mask, pointer spotlight and introductory letter.
import { useReducedMotion } from "./useReducedMotion";
import { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  useInView,
} from "motion/react";
import {
  Download,
  Layers,
  Mouse,
  ScanFace,
  Box,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  MapPin,
} from "lucide-react";
import { profile as p } from "@/content/profile";
import { projects } from "@/content/projects";
import { Social } from "../navigation";

const measureKerning = (element: HTMLElement, text: string) => {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return [];
  const style = getComputedStyle(element);
  const shown = style.textTransform === "uppercase" ? text.toUpperCase() : text;
  context.font = style.fontWeight + " 100px " + style.fontFamily;
  const width = (value: string) => context.measureText(value).width;
  return [...shown].map((letter, index) => {
    const next = shown[index + 1];
    return next
      ? (width(letter + next) - width(letter) - width(next)) / 100
      : 0;
  });
};
function MaskedWord({
  text,
  reverse = false,
}: {
  text: string;
  reverse?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [kerning, set] = useState<number[]>([]);
  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && ref.current) set(measureKerning(ref.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);
  return (
    <span className={reverse ? "word outline" : "word"} aria-hidden ref={ref}>
      {[...text].map((l, i) => (
        <span key={i} style={{ marginRight: (kerning[i] || 0) + "em" }}>
          <span
            style={{
              animationDelay:
                (reverse ? text.length - i : i) * 0.032 +
                (reverse ? 0.13 : 0.02) +
                "s",
            }}
          >
            {l}
          </span>
        </span>
      ))}
      {reverse && <b>.</b>}
    </span>
  );
}
const spring = { stiffness: 180, damping: 25, mass: 0.85 };
export default function Hero() {
  const reduced = useReducedMotion(),
    [portrait, show] = useState(false),
    [turn, setTurn] = useState(0);
  const x = useMotionValue(0),
    y = useMotionValue(0),
    px = useSpring(x, spring),
    py = useSpring(y, spring);
  const tilt = useTransform(px, [-20, 20], [-10, 10]),
    lean = useTransform(py, [-20, 20], [8, -8]);
  const section = useRef<HTMLElement>(null),
    visible = useInView(section);
  return (
    <section
      className={"opening wrap " + (visible ? "running" : "")}
      ref={section}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const outline = e.currentTarget
          .querySelector(".outline")
          ?.getBoundingClientRect();
        if (outline)
          e.currentTarget.style.setProperty(
            "--wordtop",
            outline.top - r.top + "px",
          );
        x.set(((e.clientX - r.left) / r.width - 0.5) * 40);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 40);
        e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
        e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
      }}
      onPointerLeave={(e) => {
        x.set(0);
        y.set(0);
        e.currentTarget.style.setProperty("--mx", "-300px");
      }}
    >
      <div className="stage">
        <div className="intro">
          <div className="roles mono">
            <span className="blue-star" aria-hidden>
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
              >
                <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
              </svg>
            </span>{" "}
            AI Engineer <i /> Full Stack Developer
          </div>
          <h1 className="name" aria-label="Shubham Kanani">
            <MaskedWord text="SHUBHAM" />
            <MaskedWord text="KANANI" reverse />
          </h1>
          <p className="mission">
            Building intelligent systems for <br />
            <em>real-world problems.</em>
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              <Layers size={17} />
              View My Work
            </a>
            <a className="btn" href="/resumes/ai-engineer.pdf" download>
              <Download size={17} />
              Download Resume
            </a>
          </div>
        </div>
        <div className="object">
          <div className="gridfield" />
          <div className="marks" aria-hidden>
            <span>+</span>
            <span>+</span>
            <span>+</span>
            <span>+</span>
          </div>
          <motion.div
            className="objectArt"
            style={{ x: px, y: py, rotateX: lean, rotateY: tilt }}
          >
            <button
              type="button"
              aria-label={
                portrait
                  ? "Switch to blue sculpture"
                  : "Rotate the blue sculpture"
              }
              className="surface"
              onClick={() => (portrait ? show(false) : setTurn(turn + 120))}
            >
              <motion.picture
                animate={{ rotate: reduced ? 0 : turn }}
                transition={{ type: "spring", stiffness: 80, damping: 15 }}
                className={portrait ? "sculpt behind" : "sculpt"}
              >
                <source media="(max-width:800px)" srcSet="/knot-sm.webp" />
                <img
                  alt="Sculpted cobalt loop"
                  src="/knot.webp"
                  fetchPriority="high"
                  draggable="false"
                  width="1250"
                  height="1250"
                />
              </motion.picture>
              {portrait && (
                <motion.div
                  className="portrait"
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <img
                    src="/profile.jpg"
                    alt="Shubham Kanani"
                    width="460"
                    height="460"
                  />
                </motion.div>
              )}
            </button>
          </motion.div>
          <div className="viewchoice" aria-label="Hero image">
            <button
              title="Sculpture"
              aria-label="Show sculpture"
              aria-pressed={!portrait}
              onClick={() => show(false)}
            >
              <Box size={18} />
            </button>
            <button
              title="Portrait"
              aria-label="Show Shubham's portrait"
              aria-pressed={portrait}
              onClick={() => show(true)}
            >
              <ScanFace size={19} />
            </button>
          </div>
        </div>
      </div>
      <div className="heroFoot">
        <span className="available">
          <i />
          {p.available}
        </span>
        <a href="#work" className="scroll mono">
          <Mouse size={17} strokeWidth={1.55} />
          Scroll to explore
        </a>
        <div className="connect">
          <a href="#contact">Let's Connect</a>
          <Social />
        </div>
      </div>
    </section>
  );
}
export function Letter() {
  const ref = useRef<HTMLParagraphElement>(null),
    visible = useInView(ref, { once: true, amount: 0.4 });
  return (
    <div className="bio" id="about">
      <div>
        <div className="label">
          <MapPin size={16} />
          {p.location}
        </div>
        <h2>
          Behind the <em>interface.</em>
        </h2>
        <p ref={ref} className={visible ? "manifesto writing" : "manifesto"}>
          I build for the moment someone gets stuck. A student has a résumé but
          no roadmap. A candidate has an interview score but no idea how to
          improve. That’s where I want AI to help.
        </p>
        <p>
          {p.summary} {p.interests}
        </p>
        <a className="inline" href="/experience/">
          Education and experience
        </a>
      </div>
      <figure className="photoframe">
        <img
          src="/profile.jpg"
          alt="Shubham Kanani in a burgundy blazer"
          loading="lazy"
          width="460"
          height="460"
        />
        <figcaption>
          Shubham Kanani <span>Gujarat, India</span>
        </figcaption>
      </figure>
    </div>
  );
}
export function Journal() {
  const [index, setIndex] = useState(0),
    [open, setOpen] = useState(false),
    reduced = useReducedMotion();
  const pointerX = useMotionValue(0),
    pointerY = useMotionValue(0),
    peek = useMotionValue(0),
    openness = useMotionValue(0);
  const sx = useSpring(pointerX, spring),
    sy = useSpring(pointerY, spring),
    sp = useSpring(peek, spring),
    so = useSpring(openness, { ...spring, stiffness: 115, damping: 19 });
  const rotateY = useTransform(
    [sx, so],
    ([x, o]: number[]) => (-16 + x * 10) * (1 - o) + x * 3 * o,
  );
  const rotateX = useTransform(
    [sy, so],
    ([y, o]: number[]) => (8 - y * 5) * (1 - o) - y * 2 * o,
  );
  const shiftX = useTransform(so, (value) => value * 50 + "%");
  const coverRotate = useTransform(
    [sp, so],
    ([a, b]: number[]) => -Math.max(a * 18, b * 178),
  );
  function toggle(next: boolean) {
    setOpen(next);
    openness.set(Number(next));
  }
  const entry = projects[index];
  return (
    <section className="journal">
      <div>
        <div className="label">
          <BookOpen size={17} />
          Engineering journal
        </div>
        <h2>
          Notes from <em>the build.</em>
        </h2>
        <p>{entry.name}</p>
        <p>{entry.lesson}</p>
        <a className="inline" href={"/projects/" + entry.slug + "/"}>
          Read case study
        </a>
        <div className="bookControls">
          <button
            aria-label="Previous entry"
            onClick={() => {
              toggle(false);
              setIndex((index + 5) % 6);
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <span aria-live="polite">{index + 1} / 6</span>
          <button
            aria-label="Next entry"
            onClick={() => {
              toggle(false);
              setIndex((index + 1) % 6);
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <button
        title={(open ? "Close" : "Open") + " journal for " + entry.name}
        aria-expanded={open}
        className="book"
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          pointerX.set(((e.clientX - r.left) / r.width) * 2 - 1);
          pointerY.set(((e.clientY - r.top) / r.height) * 2 - 1);
          peek.set(1);
        }}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
          peek.set(0);
        }}
        onClick={() => toggle(!open)}
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            className="bound"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            style={
              reduced
                ? { x: open ? "50%" : 0 }
                : { rotateX, rotateY, x: shiftX }
            }
          >
            <span className="sr">
              {open ? "Close journal. " : "Open journal. "}
              {entry.name}
            </span>
            <span className="pageText" aria-hidden={!open}>
              <b>Design decision</b>
              {entry.decision}
            </span>
            <motion.span
              className="hardCover"
              style={{ rotateY: reduced ? (open ? -179 : 0) : coverRotate }}
            >
              <span className="outer" aria-hidden={open}>
                <small>SHUBHAM KANANI</small>
                <strong>{entry.name}</strong>
                <span className="bindingArt" />
                <small>Open journal</small>
              </span>
              <span className="inner" aria-hidden={!open}>
                <img
                  src={"/images/" + entry.slug + "/cover.webp"}
                  alt=""
                  loading="lazy"
                />
                {entry.tagline}
              </span>
            </motion.span>
          </motion.span>
        </AnimatePresence>
      </button>
    </section>
  );
}
