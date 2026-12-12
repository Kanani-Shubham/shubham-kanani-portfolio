"use client";

// Adapted from Reading Morph Card by @kedhareswer
// https://21st.dev/@kedhareswer/components/reading-morph-card
import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { Project } from "@/content/projects";
import screens from "@/content/screens.json";
import styles from "./morph.module.css";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

// Closed-form critically damped spring. Reversals retain the current velocity.
function springStep(
  x: number,
  v: number,
  target: number,
  omega: number,
  dt: number,
) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
function ringOffset(j: number, s: number, n: number) {
  return j + n * Math.round((s - j) / n) - s;
}
function inkCut(y: number, h: number, fb: number) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

type Box = { x: number; y: number; w: number; h: number; font: number };
type Pair = [Box, Box];
type Geometry = {
  frame: Pair;
  title: Pair;
  stack: Pair;
  button: Pair;
  description: Box;
  actions: Box;
};

function place(el: HTMLElement, b: Box) {
  el.style.transform = "translate3d(" + b.x + "px," + b.y + "px,0)";
  el.style.width = b.w + "px";
  el.style.height = b.h + "px";
  el.style.fontSize = b.font + "px";
}
function at([a, b]: Pair, p: number) {
  return {
    x: lerp(a.x, b.x, p),
    y: lerp(a.y, b.y, p),
    w: lerp(a.w, b.w, p),
    h: lerp(a.h, b.h, p),
    font: lerp(a.font, b.font, p),
  };
}

// White over the dark cover, ink over the paper. Separate matching layers
// avoid fading through grey when the frame edge crosses a line of text.
function ink(el: HTMLElement, b: Box, bottom: number) {
  place(el, b);
  const [light, dark] = inkCut(b.y, b.h, bottom);
  const a = el.children[0] as HTMLElement;
  const d = el.children[1] as HTMLElement;
  a.style.clipPath = "inset(0 -4px " + light + "px -4px)";
  d.style.clipPath = "inset(" + dark + "px -4px 0 -4px)";
}

const initial = {
  m: 0,
  mv: 0,
  s: 0,
  sv: 0,
  raf: 0,
  last: 0,
  reduced: false,
  visible: true,
};
const bySlug: Record<string, string[]> = screens;

export default function ReadingMorphCard({ project }: { project: Project }) {
  const { name, slug, summary, category } = project;
  const scenes = [
    { src: "/images/" + slug + "/cover.webp", alt: name + " interface" },
    ...(bySlug[slug] ?? []).map((alt, i) => ({
      src: "/images/" + slug + "/" + (i + 1) + ".webp",
      alt,
    })),
    { src: "", alt: name + " architecture" },
  ];
  const count = scenes.length;
  const tech = project.stack.slice(0, 3).join("  ·  ");
  const [open, setOpen] = React.useState(false);
  const [visited, setVisited] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const current = open ? ((index % count) + count) % count : 0;
  const workflow = current === count - 1;
  const card = React.useRef<HTMLElement>(null);
  const toggle = React.useRef<HTMLButtonElement>(null);
  const frame = React.useRef<HTMLDivElement>(null);
  const controls = React.useRef<HTMLDivElement>(null);
  const title = React.useRef<HTMLHeadingElement>(null);
  const stack = React.useRef<HTMLDivElement>(null);
  const button = React.useRef<HTMLAnchorElement>(null);
  const description = React.useRef<HTMLParagraphElement>(null);
  const actions = React.useRef<HTMLDivElement>(null);
  const slides = React.useRef<(HTMLElement | null)[]>([]);
  const ghostA = React.useRef<HTMLDivElement>(null);
  const ghostB = React.useRef<HTMLDivElement>(null);
  const targets = React.useRef({ m: 0, s: 0 });
  const geom = React.useRef<Geometry | null>(null);
  const anim = React.useRef({ ...initial });

  const draw = React.useCallback(() => {
    const g = geom.current;
    if (
      !g ||
      !frame.current ||
      !title.current ||
      !stack.current ||
      !button.current ||
      !card.current
    )
      return;
    const { s, m: raw } = anim.current;
    const m = seg(raw, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const f = at(g.frame, mf);
    const bottom = f.y + f.h;
    place(frame.current, f);
    if (controls.current) place(controls.current, f);
    frame.current.style.borderRadius = lerp(11, 6, mf) + "px";
    card.current.style.setProperty("--scrim", String(1 - seg(m, 0.22, 0.92)));
    card.current.style.setProperty("--controls", String(seg(m, 0.76, 1)));
    card.current.dataset.ready = "true";
    slides.current.forEach((img, j) => {
      if (!img) return;
      const o = ringOffset(j, s, count);
      const near = Math.abs(o) < 1;
      img.style.transform =
        "translate3d(" + (near ? o * f.w : f.w * 2) + "px,0,0)";
      img.style.visibility = near ? "visible" : "hidden";
    });
    ink(title.current, at(g.title, mt), bottom);
    ink(stack.current, at(g.stack, mt), bottom);
    ink(button.current, at(g.button, lead(m, 3)), bottom);
    const syn = seg(m, 0.72, 1);
    if (description.current)
      place(description.current, {
        ...g.description,
        y: g.description.y + 8 * (1 - syn),
      });
    if (actions.current) place(actions.current, g.actions);
  }, [count]);

  // Measure real text and controls at both endpoints. Intermediate frames
  // change layout dimensions and font sizes, never raster-scale the text.
  const measure = React.useCallback(() => {
    const A = ghostA.current,
      B = ghostB.current,
      root = card.current;
    if (!A || !B || !root) return;
    const r = root.getBoundingClientRect();
    const box = (parent: HTMLElement, id: string): Box => {
      const child = parent.querySelector('[data-box="' + id + '"]')!;
      const q = child.getBoundingClientRect();
      return {
        x: q.left - r.left,
        y: q.top - r.top,
        w: q.width,
        h: q.height,
        font: parseFloat(getComputedStyle(child).fontSize),
      };
    };
    const pair = (id: string): Pair => [box(A, id), box(B, id)];
    geom.current = {
      frame: [
        { x: -1, y: -1, w: r.width + 2, h: r.height + 2, font: 16 },
        box(B, "frame"),
      ],
      title: pair("title"),
      stack: pair("stack"),
      button: pair("button"),
      description: box(B, "description"),
      actions: box(B, "actions"),
    };
    draw();
  }, [draw]);

  const kick = React.useCallback(() => {
    const a = anim.current;
    if (a.raf) return;
    a.last = 0;
    const step = (now: number) => {
      const dt = a.last ? Math.min((now - a.last) / 1000, 1 / 30) : 1 / 60;
      a.last = now;
      const t = targets.current;
      const stop =
        a.reduced ||
        !a.visible ||
        (Math.abs(a.m - t.m) < 0.0005 &&
          Math.abs(a.mv) < 0.005 &&
          Math.abs(a.s - t.s) < 0.0005 &&
          Math.abs(a.sv) < 0.005);
      if (stop) {
        a.m = t.m;
        a.s = t.s;
        a.mv = 0;
        a.sv = 0;
      } else {
        [a.m, a.mv] = springStep(a.m, a.mv, t.m, 11, dt);
        [a.s, a.sv] = springStep(a.s, a.sv, t.s, 13, dt);
      }
      draw();
      a.raf = stop ? 0 : requestAnimationFrame(step);
    };
    if (a.reduced || !a.visible) step(performance.now());
    else a.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useLayoutEffect(() => {
    const root = card.current;
    if (!root) return;
    const a = anim.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionChange = () => {
      a.reduced = mq.matches;
    };
    motionChange();
    mq.addEventListener("change", motionChange);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    root.querySelectorAll("[data-box]").forEach((el) => resize.observe(el));
    const view = new IntersectionObserver(([entry]) => {
      a.visible = entry.isIntersecting;
    });
    view.observe(root);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      mq.removeEventListener("change", motionChange);
      document.fonts.removeEventListener("loadingdone", measure);
      resize.disconnect();
      view.disconnect();
      cancelAnimationFrame(a.raf);
      a.raf = 0;
    };
  }, [measure]);

  React.useLayoutEffect(() => {
    const cover = index + ringOffset(0, index, count);
    targets.current = { m: open ? 1 : 0, s: open ? index : cover };
    kick();
  }, [open, index, kick, count]);

  React.useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!card.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const show = () => {
    if (!open) setIndex((i) => i + ringOffset(0, i, count));
    setVisited(true);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  };
  const goTo = (j: number) => setIndex((i) => i + ringOffset(j, i, count));
  const actionsText = (
    <>
      {project.github && <span>GitHub</span>}
      {project.demo && <span>Live demo</span>}
    </>
  );
  const copy = (
    <>
      <span className={styles.heading} data-box="title">
        {name}
      </span>
      <span className={styles.stack} data-box="stack">
        {tech}
      </span>
    </>
  );
  const study = (
    <span className={styles.study} data-box="button">
      Case study
    </span>
  );

  return (
    <article
      ref={card}
      aria-label={name}
      className={styles.card}
      data-open={open}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show();
      }}
      onPointerLeave={(e) => {
        if (
          e.pointerType === "mouse" &&
          !e.currentTarget.querySelector(":focus-visible")
        )
          setOpen(false);
      }}
      onFocus={(e) => {
        if (
          e.target.matches(":focus-visible") &&
          !e.currentTarget.contains(e.relatedTarget)
        )
          show();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setIndex((i) => i + 1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setIndex((i) => i - 1);
        }
      }}
    >
      <div className={styles.frame} ref={frame}>
        {(visited ? scenes : scenes.slice(0, 1)).map((item, j) =>
          item.src ? (
            <Image
              key={item.src}
              ref={(el) => {
                slides.current[j] = el;
              }}
              src={item.src}
              alt={j === current ? item.alt : ""}
              className={j ? styles.photo : styles.cover}
              fill
              unoptimized
              draggable={false}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <ol
              key="workflow"
              className={styles.workflow}
              aria-hidden={!workflow}
              aria-label={name + " workflow"}
              ref={(el) => {
                slides.current[j] = el;
              }}
            >
              {project.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ),
        )}
      </div>
      <div className={styles.coverFace} ref={ghostA} aria-hidden="true">
        {copy}
        {study}
      </div>
      <div className={styles.detailFace} ref={ghostB} aria-hidden="true">
        <div data-box="frame" className={styles.placeholder} />
        <div className={styles.body}>
          {copy}
          <p className={styles.summary} data-box="description">
            {summary}
          </p>
          <div className={styles.foot}>
            {study}
            <div className={styles.links} data-box="actions">
              {actionsText}
            </div>
          </div>
        </div>
      </div>
      <span className={styles.category}>{category}</span>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        ref={toggle}
        aria-label={(open ? "Close preview for " : "Preview ") + name}
        onClick={() => (open ? close() : show())}
      >
        <Plus size={21} aria-hidden="true" />
      </button>
      <h3 className={styles.heading + " " + styles.live} ref={title}>
        <span>{name}</span>
        <span aria-hidden="true">{name}</span>
      </h3>
      <div className={styles.stack + " " + styles.live} ref={stack}>
        <span>{tech}</span>
        <span aria-hidden="true">{tech}</span>
      </div>
      <p
        inert={!open}
        className={styles.live + " " + styles.summary}
        ref={description}
      >
        {summary}
      </p>
      <a
        className={styles.study + " " + styles.live}
        href={"/projects/" + slug + "/"}
        ref={button}
        aria-label={"Case study for " + name}
      >
        <span>Case study</span>
        <span data-ink="Case study" aria-hidden="true" />
      </a>
      <div
        className={styles.links + " " + styles.live}
        ref={actions}
        inert={!open}
      >
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={name + " on GitHub"}
          >
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={name + " live demo"}
          >
            Live demo
          </a>
        )}
      </div>
      <button
        type="button"
        inert={!open}
        className={styles.workflowBtn}
        onClick={() => goTo(workflow ? 0 : count - 1)}
        aria-label={
          workflow ? "Show project screenshots" : "Show technical architecture"
        }
      >
        {workflow ? "Screens" : "Architecture"}
      </button>
      {count > 1 && (
        <div
          ref={controls}
          className={styles.controls}
          role="group"
          aria-label={name + " screenshots and architecture"}
          inert={!open}
        >
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((i) => i - 1)}
          >
            <ChevronLeft size={19} />
          </button>
          <div className={styles.dots}>
            {scenes.map((item, j) => (
              <button
                key={item.src}
                type="button"
                aria-label={"Show " + item.alt}
                aria-current={j === current}
                onClick={() => goTo(j)}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((i) => i + 1)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      )}
    </article>
  );
}
