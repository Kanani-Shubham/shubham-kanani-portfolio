"use client";

/**
 * Adapted from floodesign's signal-led Cold Email Crowd Hero (the Reachable hero)
 * https://21st.dev/@floodesign/components/cold-email-crowd-hero
 * Local line portraits replace the remote Open Peeps/brand assets. The seeded
 * walkers, signal lock, Bézier beams and typed reply now show an AI workflow.
 */
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Braces,
  Database,
  FileInput,
  MessageSquareText,
  Pause,
  Play,
  Radar,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { projects } from "@/content/projects";
import styles from "./lab.module.css";

const stages = [
  { name: "Input", label: "User request", icon: FileInput, seconds: 2.6 },
  { name: "Signal", label: "Signal detection", icon: Radar, seconds: 2.8 },
  { name: "Context", label: "Context retrieval", icon: Database, seconds: 3.2 },
  { name: "Reasoning", label: "LLM reasoning", icon: Bot, seconds: 3.2 },
  { name: "Tool call", label: "Tool execution", icon: Braces, seconds: 3 },
  {
    name: "Output",
    label: "Sample response",
    icon: MessageSquareText,
    seconds: 2.8,
  },
];

const examples = [
  {
    project: "talentos",
    task: "Plan a career move",
    context: "Profile",
    tool: "Roadmap",
    lines: [
      "“I know Python. What should I build for my first AI engineering internship?”",
      "The agent picks out two clues — Python experience and an entry-level AI role.",
      "It compares the role with a sample résumé and GitHub projects. They show scripts but no deployed API.",
      "The model picks a project that connects the student’s Python skills to the missing API experience.",
      "The roadmap tool breaks the project into milestones for building, testing and deployment.",
      "“Turn a Python script into a FastAPI service. Add tests, deploy it and share a working example in your README.”",
    ],
  },
  {
    project: "ecosphere",
    task: "Read a receipt",
    context: "Receipt",
    tool: "History",
    lines: [
      "“Can you add this grocery receipt to my household footprint?”",
      "A vision model reads the receipt. It spots two lines for milk and one for rice.",
      "The agent retrieves the quantities, units and matching grocery categories for those items.",
      "The model distinguishes two separate milk purchases from a repeated subtotal and groups them as dairy.",
      "The app records the grouped estimates in local history so the dashboard can show them offline.",
      "“I grouped the milk under dairy and the rice under grains. You can review this shopping trip in your history.”",
    ],
  },
  {
    project: "mockmate",
    task: "Review an interview",
    context: "Question",
    tool: "Report",
    lines: [
      "“I told the interviewer that I added caching to speed up an API. What should I explain next?”",
      "The answer names a technique but leaves out how the candidate checked that it helped.",
      "The agent retrieves the original question and the expectations for a junior backend interview.",
      "The model looks for evidence of a clear problem, a technical decision and a way to measure the result.",
      "The evaluation service puts the feedback into a practice report with a follow-up question.",
      "“Explain what you cached, when it expires and how you compared response times before and after the change.”",
    ],
  },
].map((e) => ({
  ...e,
  name: projects.find((p) => p.slug === e.project)?.name || e.task,
}));

const lastStep = stages.length - 1;
type Phase = "ready" | "playing" | "paused" | "finished" | "inspect";
type Point = [number, number];
type G = CanvasRenderingContext2D;
const TAU = 2 * Math.PI;
const ink = "#93a5ff";
const ease = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

// Same quadratic path as the original airborne message, with a signal packet
// replacing the envelope. A reverse pass brings context or a result back.
function drawReach(
  g: G,
  from: Point,
  to: Point,
  progress: number,
  bend: number,
  lit: boolean,
  reverse = false,
) {
  const [hx, hy] = to;
  const p1 = [(from[0] + hx) / 2, Math.min(from[1], hy) - bend];
  const B = (u: number) => {
    const v = 1 - u;
    return [
      v * v * from[0] + 2 * v * u * p1[0] + u * u * hx,
      v * v * from[1] + 2 * v * u * p1[1] + u * u * hy,
    ];
  };
  const seg = (u0: number, u1: number, n: number) => {
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const q = B(u0 + ((u1 - u0) * i) / n);
      if (i) g.lineTo(q[0], q[1]);
      else g.moveTo(q[0], q[1]);
    }
    g.stroke();
  };
  g.save();
  g.lineCap = "round";
  g.lineWidth = 1.4;
  g.strokeStyle = ink;
  g.globalAlpha = lit ? 0.8 : 0.35;
  g.setLineDash(lit ? [4, 5] : [2, 5]);
  g.lineDashOffset = -progress * 45;
  seg(0, 1, 28);
  if (lit) {
    g.setLineDash([]);
    g.shadowColor = ink;
    g.shadowBlur = 10;
    const u = ease(Math.min(1, progress));
    const direction = (t: number) => (reverse ? 1 - t : t);
    for (let i = 0; i < 12; i++) {
      const u1 = u - (0.33 * i) / 12,
        u0 = u - (0.33 * (i + 1)) / 12;
      if (u1 <= 0) break;
      const f = 1 - i / 12;
      g.globalAlpha = f * 0.78;
      g.lineWidth = 3 * f + 0.8;
      seg(direction(Math.max(0, u0)), direction(u1), 3);
    }
    const q = B(direction(u));
    g.globalAlpha = 1;
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(q[0], q[1], 3.6, 0, TAU);
    g.fill();
  }
  g.restore();
}

function createCrowd() {
  let seed = 11;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 3 }, (_, row) =>
    Array.from({ length: 32 }, () => ({
      depth: row / 2,
      dir: row === 1 ? -1 : 1,
      speed: 6 + row * 2,
      ph: rnd() * TAU,
      variant: Math.floor(rnd() * 4),
      y: (rnd() - 0.5) * 12,
    })),
  );
}

type Crowd = ReturnType<typeof createCrowd>;

// A small, local line-art figure in place of each full-size remote illustration.
function portrait(
  g: G,
  x: number,
  y: number,
  r: number,
  variant: number,
  color: string,
  selected = false,
) {
  g.save();
  g.translate(x, y);
  g.scale(r, r);
  g.strokeStyle = color;
  g.lineWidth = selected ? 0.15 : 0.17;
  g.lineCap = "round";
  g.fillStyle = selected ? "#334170" : "#11121b";
  g.beginPath();
  g.arc(0, -0.8, 0.85, 0, TAU);
  g.fill();
  g.stroke();
  g.beginPath();
  if (variant === 0) g.arc(0, -0.85, 1.12, Math.PI * 0.8, Math.PI * 2.15);
  if (variant === 1) {
    g.moveTo(-1.15, -1);
    g.lineTo(1, -1);
    g.arc(0, -1, 0.96, 0, -Math.PI, true);
  }
  if (variant === 2) {
    g.moveTo(-1.17, -0.35);
    g.bezierCurveTo(-1.05, -2.76, 1.05, -2.76, 1.17, -0.35);
  }
  if (variant === 3) {
    g.moveTo(-0.96, -0.85);
    g.lineTo(-0.96, -1.9);
    g.lineTo(0.96, -1.9);
    g.lineTo(0.96, -0.85);
  }
  g.stroke();
  g.beginPath();
  g.moveTo(-1.65, 1.6);
  g.bezierCurveTo(-1.65, -0.13, 1.65, -0.13, 1.65, 1.6);
  g.lineTo(-1.65, 1.6);
  g.fill();
  g.stroke();
  g.restore();
}

function paint(
  g: G,
  crowd: Crowd,
  w: number,
  h: number,
  step: number,
  progress: number,
  now: number,
  scenario: number,
) {
  g.clearRect(0, 0, w, h);
  const scale = Math.min(w / 530, 1.16);
  const spacing = Math.max(34, 48 * scale);
  const radius = Math.min(w * 0.059, 26);
  const subject: Point = [w * [0.39, 0.6, 0.33][scenario], h * 0.74];
  const hub: Point = [w * 0.5, h * 0.34],
    context: Point = [w * 0.18, h * 0.34],
    tool: Point = [w * 0.82, h * 0.34];
  const userActive = step === 0 || step === 1 || step === lastStep;
  drawReach(
    g,
    hub,
    context,
    progress,
    Math.min(w * 0.11, 58),
    step === 2,
    true,
  );
  drawReach(g, hub, tool, progress, Math.min(w * 0.11, 58), step === 4);
  drawReach(
    g,
    hub,
    subject,
    progress,
    -h * 0.16,
    userActive,
    step !== lastStep,
  );

  for (const [row, people] of crowd.entries()) {
    for (let i = 0; i < people.length; i++) {
      const person = people[i];
      const x =
        (i + 0.5) * spacing +
        (((now * person.speed) % spacing) + row * spacing * 0.38) * person.dir -
        spacing * 1.8;
      if (x < -24 || x > w + 24) continue;
      const bob =
        -Math.abs(Math.sin(now * 3 + person.ph)) * (1.5 + 2.5 * person.depth);
      const y = h * (0.65 + row * 0.108) + person.y + bob;
      if (Math.hypot(x - subject[0], y - subject[1]) < radius * 1.86) continue;
      g.globalAlpha = 0.26 + 0.23 * person.depth;
      portrait(
        g,
        x,
        y,
        Math.max(5, (6 + person.depth * 3) * scale),
        person.variant,
        "#9aa0bd",
      );
    }
  }
  g.globalAlpha = 1;
  const [sx, sy] = subject;
  g.save();
  g.translate(sx, sy);
  g.rotate(now * 0.95);
  g.strokeStyle = ink;
  g.lineWidth = 1.5;
  g.setLineDash([radius * 0.5, radius * 0.285]);
  const lock =
    step === 1 ? Math.pow(1 - Math.min(1, progress * 2), 3) * 0.6 : 0;
  g.beginPath();
  g.arc(0, 0, radius * (1 + lock), 0, TAU);
  g.stroke();
  g.restore();
  portrait(g, sx, sy, radius * 0.39, scenario, "#e1e6ff", true);
  if (step === lastStep && progress > 0.65) {
    const k = (progress - 0.65) / 0.35;
    g.save();
    g.globalAlpha = 1 - k;
    g.lineWidth = 1.5;
    g.strokeStyle = ink;
    g.beginPath();
    g.arc(sx, sy, radius * (1 + k * 0.7), 0, TAU);
    g.stroke();
    g.restore();
  }
}

export default function EngineeringLab() {
  const [scenario, setScenario] = useState(0);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const canvas = useRef<HTMLCanvasElement>(null);
  const type = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const clock = useRef({ elapsed: 0, now: 0 });
  const example = examples[scenario];
  const playing = phase === "playing";
  const complete =
    phase === "finished" || (phase === "inspect" && step === lastStep);
  const label = playing
    ? "Pause"
    : complete
      ? "Replay"
      : phase === "paused"
        ? "Resume"
        : "Run demo";
  const line = example.lines[step];

  const selectStep = (index: number, next: Phase) => {
    clock.current = { elapsed: 0, now: 0 };
    setPhase(next);
    setStep(index);
  };

  function toggle() {
    if (playing) {
      setPhase("paused");
      return;
    }
    if (complete) selectStep(0, "playing");
    else setPhase("playing");
  }

  useEffect(() => {
    const host = panel.current;
    const el = canvas.current;
    if (!el || !host) return;
    const g = el.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const crowd = createCrowd();
    let raf = 0,
      last = 0,
      visible = false,
      w = 0,
      h = 0;
    const duration = stages[step].seconds;
    const time = clock.current;
    const queue = () => {
      if (visible && !document.hidden && !raf)
        raf = requestAnimationFrame(frame);
    };
    let hold = 0;
    let heldAt = 0;
    const endHold = () => {
      if (!hold) return;
      clearTimeout(hold);
      hold = 0;
      time.elapsed += Math.max(0, (performance.now() - heldAt) / 1000);
    };
    const advance = () => {
      hold = 0;
      time.elapsed = 0;
      if (step === lastStep) setPhase("finished");
      else setStep(step + 1);
    };
    function frame(ms: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      // Reduced motion still offers the complete demo, one still frame at a time.
      if (playing && reduce.matches && !hold) {
        heldAt = performance.now();
        hold = window.setTimeout(
          advance,
          Math.max(0, (duration - time.elapsed) * 1000),
        );
      }
      if (playing && !reduce.matches) {
        const dt = last ? Math.max(0, Math.min(0.12, (ms - last) / 1000)) : 0;
        time.now += dt;
        time.elapsed += dt;
        last = ms;
        if (time.elapsed >= duration) {
          advance();
          return;
        }
      }
      const progress = reduce.matches
        ? 0.5
        : playing || phase === "paused"
          ? time.elapsed / duration
          : phase === "ready"
            ? 0.43
            : 1;
      const typing =
        !reduce.matches &&
        (playing || phase === "paused") &&
        (step === lastStep || step === 3);
      if (type.current) {
        const n = typing
          ? Math.ceil(Math.min(1, progress / 0.73) * line.length)
          : line.length;
        if (type.current.textContent?.length !== n)
          type.current.textContent = line.slice(0, n);
      }
      if (g && w && h)
        paint(g, crowd, w, h, step, progress, time.now, scenario);
      if (playing && !reduce.matches) queue();
    }
    function size() {
      if (!el) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      g?.setTransform(dpr, 0, 0, dpr, 0, 0);
      queue();
    }
    const resume = () => {
      endHold();
      last = 0;
      queue();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        endHold();
        cancelAnimationFrame(raf);
        raf = 0;
      } else resume();
    });
    const ro = new ResizeObserver(size);
    ro.observe(el);
    io.observe(host);
    size();
    reduce.addEventListener("change", resume);
    document.addEventListener("visibilitychange", resume);
    return () => {
      visible = false;
      endHold();
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      reduce.removeEventListener("change", resume);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [scenario, step, line, phase, playing]);

  return (
    <section id="lab" aria-labelledby="lab-heading" className={styles.lab}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 id="lab-heading">
            Inside my <em>engineering lab</em>
          </h2>
          <p>From problems to intelligent solutions.</p>
        </div>
        <div className={styles.demos} ref={panel}>
          <div className={styles.bar}>
            <div
              className={styles.examples}
              role="group"
              aria-label="Choose a project simulation"
            >
              {examples.map((ex, i) => (
                <button
                  type="button"
                  key={ex.project}
                  aria-pressed={scenario === i}
                  onClick={() => {
                    setScenario(i);
                    selectStep(0, "ready");
                  }}
                >
                  {ex.name}
                </button>
              ))}
            </div>
            <span className={styles.sim}>
              <ScanLine size={16} aria-hidden="true" />
              Illustrative simulation
            </span>
          </div>
          <div className={styles.work}>
            <div className={styles.figure} aria-hidden="true">
              <canvas ref={canvas} />
              <div className={styles.node} data-lit={step === 2}>
                <i>
                  <Database />
                </i>
                <span>{example.context}</span>
              </div>
              <div className={styles.node} data-lit={step === 1 || step === 3}>
                <i>
                  <Bot />
                </i>
                <span>AI agent</span>
              </div>
              <div className={styles.node} data-lit={step === 4}>
                <i>
                  <Braces />
                </i>
                <span>{example.tool}</span>
              </div>
            </div>
            <div className={styles.detail}>
              <div className={styles.task}>{example.task}</div>
              <div aria-live="polite" aria-atomic="true">
                <h3>{stages[step].label}</h3>
                <p className={styles.transcript}>
                  <span className={styles.sr}>{line}</span>
                  <span ref={type} key={line} aria-hidden="true">
                    {line}
                  </span>
                </p>
              </div>
              <div className={styles.actions}>
                <button type="button" className={styles.run} onClick={toggle}>
                  {playing ? (
                    <Pause size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  {label}
                </button>
                <button
                  type="button"
                  onClick={() => selectStep(0, "ready")}
                  className={styles.reset}
                  disabled={phase === "ready"}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>
          </div>
          <div
            className={styles.steps}
            role="group"
            aria-label="Inspect a workflow stage"
          >
            {stages.map(({ icon: Icon, name, label }, i) => (
              <button
                type="button"
                key={name}
                aria-pressed={i === step}
                title={label}
                onClick={() => selectStep(i, "inspect")}
              >
                <Icon size={18} aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
