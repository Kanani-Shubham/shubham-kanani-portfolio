"use client";

// Adapted from Product Rail Gallery by @dhxwhy
// https://21st.dev/@dhxwhy/components/product-rail-gallery
import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Rotate3D,
  X,
} from "lucide-react";
import { projects, type Project } from "@/content/projects";
import css from "./rail.module.css";

// Present the first featured project face-on in the middle of the exhibition.
// Both the keyboard and picker follow the physical order of the panels.
const START = Math.floor(projects.length / 2);
const items = projects.map(
  (_, i) => projects[(i + projects.length - START) % projects.length],
);
const REST = -82;
const PERSPECTIVE = 1600;
const GAP = 0.024;
const SIDE = 0.157;
const ASPECT = 16 / 10;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function lambert(angle: number) {
  const r = (angle * Math.PI) / 180;
  const diffuse = Math.max(0, Math.sin(r) * 0.42 + Math.cos(r) * 0.91);
  return 0.66 + 0.34 * diffuse;
}

function footprint(w: number, angle: number) {
  const e = clamp(1 - Math.abs(angle / REST), 0, 1);
  const ease = e * e * (3 - 2 * e);
  return w * (SIDE + (1 - SIDE) * ease);
}

type Size = { width: number; w: number; carousel: boolean };
type Sim = {
  x: number;
  vx: number;
  turn: number;
  vturn: number;
  swing: number;
  vswing: number;
};
const empty = (): Sim => ({
  x: 0,
  vx: 0,
  turn: REST,
  vturn: 0,
  swing: 0,
  vswing: 0,
});
const wrap = (index: number) => (index + items.length) % items.length;

function targets({ width, w, carousel }: Size, front: number) {
  const feet = items.map(
    (_, i) => footprint(w, i === front ? 0 : REST) + w * GAP,
  );
  const xs: number[] = [];
  if (carousel) {
    xs[front] = width / 2;
    for (let i = front + 1; i < items.length; i++)
      xs[i] = xs[i - 1] + (feet[i - 1] + feet[i]) / 2;
    for (let i = front - 1; i >= 0; i--)
      xs[i] = xs[i + 1] - (feet[i + 1] + feet[i]) / 2;
  } else {
    const total = feet.reduce((sum, f) => sum + f, 0);
    let cursor = (width - total) / 2;
    for (const f of feet) {
      xs.push(cursor + f / 2);
      cursor += f;
    }
  }
  return xs;
}

function useRail(active: number, reduced: boolean, visible: boolean) {
  const stage = React.useRef<HTMLDivElement>(null);
  const slotsRef = React.useRef<(HTMLButtonElement | null)[]>([]);
  const sim = React.useRef<Sim[]>([]);
  const [size, setSize] = React.useState<Size>({
    width: 0,
    w: 0,
    carousel: false,
  });
  const swipeRef = React.useRef(0);
  const restart = React.useRef<() => void>(() => {});

  React.useLayoutEffect(() => {
    const node = stage.current;
    if (!node) return;
    const measure = () => {
      const width = node.clientWidth;
      const fit =
        (width - 16) / (1 + (items.length - 1) * SIDE + GAP * items.length);
      const carousel = fit < 268;
      const w = carousel ? Math.min(width * 0.804, 412) : Math.min(fit, 516);
      setSize((old) => (old.width === width ? old : { width, w, carousel }));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    return () => resize.disconnect();
  }, []);

  React.useLayoutEffect(() => {
    if (size.width <= 0) return;
    const { w, carousel } = size;
    const xs = targets(size, active);
    const angles = items.map((_, i) =>
      i === active ? 0 : i < active ? -REST : REST,
    );
    const fresh = !sim.current.length;
    if (fresh) sim.current = items.map(empty);
    const data = sim.current;
    // A long jump may cross several edge-on panels. Keep those narrow
    // and reserve the full rotation for the two selected projects.
    data.forEach((s, i) => {
      if (Math.abs(s.turn - angles[i]) > 120) {
        s.turn = angles[i];
        s.vturn = 0;
      }
    });
    let raf = 0,
      last = 0;
    const paint = (s: Sim, i: number) => {
      const el = slotsRef.current[i];
      if (!el) return;
      el.style.transform =
        "translate3d(" +
        (s.x - w / 2).toFixed(2) +
        "px,0,0) perspective(" +
        PERSPECTIVE +
        "px) rotate(" +
        s.swing.toFixed(2) +
        "deg) rotateY(" +
        s.turn.toFixed(2) +
        "deg)";
      el.style.setProperty(
        "--shade",
        i === active ? "0" : (1 - lambert(-Math.abs(s.turn))).toFixed(3),
      );
    };
    const settle = () => {
      data.forEach((s, i) => {
        Object.assign(s, empty(), { x: xs[i], turn: angles[i] });
        paint(s, i);
      });
    };
    const step = (now: number) => {
      const dt = last ? Math.min(0.034, (now - last) / 1000) : 1 / 60;
      last = now;
      const sub = 2;
      const sdt = dt / sub;
      for (let k = 0; k < sub; k++) {
        data.forEach((s, i) => {
          const before = s.vx;
          const ax =
            -155 * (s.x - xs[i] - swipeRef.current) -
            2 * Math.sqrt(155) * 0.92 * before;
          s.vx += ax * sdt;
          s.x += s.vx * sdt;
          const ta =
            -175 * (s.turn - angles[i]) - 2 * Math.sqrt(175) * 0.85 * s.vturn;
          s.vturn += ta * sdt;
          s.turn += s.vturn * sdt;
          const accel = (s.vx - before) / sdt;
          const sa =
            -68 * s.swing - 10 * s.vswing - clamp(accel, -6000, 6000) * 0.0032;
          s.vswing += sa * sdt;
          s.swing = clamp(s.swing + s.vswing * sdt, -4, 4);
        });
        // Two passes keep the projected edges apart as neighboring panels turn.
        for (let pass = 0; pass < 2; pass++)
          for (let i = 0; i < data.length - 1; i++) {
            const a = data[i],
              b = data[i + 1];
            const minGap =
              (footprint(w, a.turn) + footprint(w, b.turn)) / 2 + w * 0.012;
            const overlap = minGap - (b.x - a.x);
            if (overlap <= 0) continue;
            a.x -= overlap / 2;
            b.x += overlap / 2;
            if (a.vx > b.vx) a.vx = b.vx = (a.vx + b.vx) / 2;
          }
      }
      data.forEach(paint);
      const busy = data.some(
        (s, i) =>
          Math.abs(s.vx) > 0.4 ||
          Math.abs(s.x - xs[i] - swipeRef.current) > 0.25 ||
          Math.abs(s.turn - angles[i]) > 0.05 ||
          Math.abs(s.vturn) > 0.05 ||
          Math.abs(s.swing) > 0.02 ||
          Math.abs(s.vswing) > 0.05,
      );
      if (busy) raf = requestAnimationFrame(step);
      else {
        raf = last = 0;
        if (swipeRef.current === 0) settle();
      }
    };
    const kick = () => {
      if (reduced || !visible) {
        settle();
        return;
      }
      if (!raf) raf = requestAnimationFrame(step);
    };
    restart.current = kick;
    if (fresh || reduced || !visible) settle();
    else {
      if (!carousel) {
        if (active > 0) data[active - 1].vswing -= 9;
        if (active < items.length - 1) data[active + 1].vswing += 9;
      }
      kick();
    }
    return () => {
      cancelAnimationFrame(raf);
      restart.current = () => {};
    };
  }, [active, reduced, visible, size]);

  return { stage, slotsRef, size, swipeRef, restart };
}

export default function ProductRailGallery() {
  const [active, setActive] = React.useState(START);
  const [detail, setDetail] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(true);
  const [visible, setVisible] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const pointer = React.useRef({ id: -1, x: 0, y: 0, moved: false });
  const { stage, slotsRef, size, swipeRef, restart } = useRail(
    active,
    reduced,
    visible,
  );
  const project = items[active];
  const captionId = React.useId();

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (root.current) observer.observe(root.current);
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (!playing || reduced || !visible || detail !== null) return;
    const timer = setTimeout(() => setActive(wrap(active + 1)), 5400);
    return () => clearTimeout(timer);
  }, [playing, reduced, visible, detail, active]);

  const choose = (i: number) => {
    setPlaying(false);
    setActive(i);
  };
  const returnFocus = React.useRef<HTMLElement | null>(null);
  const inspect = (i: number, source: HTMLElement) => {
    returnFocus.current = source;
    choose(i);
    setDetail(i);
  };
  React.useLayoutEffect(() => {
    if (detail !== null || !returnFocus.current) return;
    returnFocus.current.focus({ preventScroll: true });
    returnFocus.current = null;
  }, [detail]);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (p.id !== e.pointerId) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (!p.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      p.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (p.moved) {
      swipeRef.current = clamp(
        dx * (size.carousel ? 0.8 : 0.22),
        -size.w * 0.7,
        size.w * 0.7,
      );
      restart.current();
    }
  };
  const up = (e: React.PointerEvent<HTMLDivElement>, cancel: boolean) => {
    const p = pointer.current;
    if (e.pointerId !== p.id) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    p.id = -1;
    swipeRef.current = 0;
    const dx = e.clientX - p.x;
    if (!cancel && p.moved && Math.abs(dx) > 40)
      choose(wrap(active + (dx < 0 ? 1 : -1)));
    else restart.current();
  };
  const keys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["Home", "End", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? items.length - 1
          : wrap(active + (e.key === "ArrowRight" ? 1 : -1));
    choose(next);
    slotsRef.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div
      className={css.rail}
      ref={root}
      role="region"
      aria-label="Project exhibition"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setPlaying(false);
      }}
    >
      <div
        ref={stage}
        className={css.stage}
        onKeyDown={keys}
        onPointerMove={move}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          setPlaying(false);
          pointer.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            moved: false,
          };
        }}
        onPointerUp={(e) => up(e, false)}
        onPointerCancel={(e) => up(e, true)}
        onPointerLeave={(e) => {
          if (pointer.current.id === e.pointerId && !pointer.current.moved)
            up(e, true);
        }}
      >
        {items.map((item, i) => (
          <button
            key={item.slug}
            ref={(el) => {
              slotsRef.current[i] = el;
            }}
            type="button"
            className={css.panel}
            style={{
              width: size.w,
              height: size.w / ASPECT,
              zIndex: i === active ? 40 : 20 - Math.abs(i - active),
              visibility: !size.width || detail === i ? "hidden" : undefined,
            }}
            aria-label={(i === active ? "Inspect " : "Select ") + item.name}
            aria-describedby={i === active ? captionId : undefined}
            aria-pressed={i === active}
            tabIndex={i === active ? 0 : -1}
            onPointerEnter={(e) => {
              if (
                !size.carousel &&
                e.pointerType === "mouse" &&
                pointer.current.id < 0 &&
                detail === null
              )
                choose(i);
            }}
            onFocus={(e) => {
              if (e.target.matches(":focus-visible")) choose(i);
            }}
            onClick={(e) => {
              if (pointer.current.moved && e.detail !== 0) return;
              if (i === active) inspect(i, e.currentTarget);
              else choose(i);
            }}
          >
            <Image
              src={"/images/" + item.slug + "/cover.webp"}
              alt=""
              width={960}
              height={600}
              draggable={false}
              loading="lazy"
              unoptimized
            />
          </button>
        ))}
      </div>

      <div className={css.toolbar}>
        <div className={css.controls}>
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => choose(wrap(active - 1))}
          >
            <ChevronLeft size={20} />
          </button>
          {!reduced && (
            <button
              type="button"
              aria-label={playing ? "Pause exhibition" : "Play exhibition"}
              onClick={() => setPlaying((v) => !v)}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          <button
            type="button"
            aria-label="Next project"
            onClick={() => choose(wrap(active + 1))}
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div
          className={css.caption}
          id={captionId}
          aria-live={playing && !reduced ? "off" : "polite"}
          aria-atomic="true"
        >
          <span className={css.name}>{project.name}</span>
          <p>{project.tagline}</p>
        </div>
        <button
          type="button"
          className={css.inspect}
          onClick={(e) => inspect(active, e.currentTarget)}
        >
          <Rotate3D size={18} aria-hidden="true" />
          Inspect project
        </button>
      </div>
      {detail !== null && (
        <Detail
          item={items[detail]}
          reduced={reduced}
          source={slotsRef}
          index={detail}
          onClose={() => setDetail(null)}
        />
      )}
    </div>
  );
}

function Detail({
  item,
  source,
  index,
  reduced,
  onClose,
}: {
  item: Project;
  source: React.RefObject<(HTMLButtonElement | null)[]>;
  index: number;
  reduced: boolean;
  onClose: () => void;
}) {
  const titleId = React.useId();
  const dialog = React.useRef<HTMLDialogElement>(null);
  const figure = React.useRef<HTMLDivElement>(null);
  const face = React.useRef<HTMLSpanElement>(null);
  const angle = React.useRef({
    value: 0,
    target: 0,
    velocity: 0,
    raf: 0,
    last: 0,
    dragging: false,
    start: 0,
    startAngle: 0,
    moved: false,
  });
  const closing = React.useRef(false);
  const [back, setBack] = React.useState(false);

  // The freely dragged angle settles onto the closest physical face.
  const turnTo = (reverse: boolean) => {
    const a = angle.current;
    a.target = Math.round(a.value / 360) * 360 + (reverse ? 180 : 0);
    if (Math.abs(a.target - a.value) > 180)
      a.target -= 360 * Math.sign(a.target - a.value);
    setBack(reverse);
    const spin = (now: number) => {
      const dt = a.last ? Math.min(0.034, (now - a.last) / 1000) : 1 / 60;
      a.last = now;
      const accel =
        -112 * (a.value - a.target) - 2 * Math.sqrt(112) * 0.82 * a.velocity;
      a.velocity += accel * dt;
      a.value += a.velocity * dt;
      const stop =
        reduced ||
        (Math.abs(a.value - a.target) < 0.05 && Math.abs(a.velocity) < 0.05);
      if (stop) {
        a.value = a.target;
        a.velocity = 0;
        a.raf = 0;
        a.last = 0;
      } else a.raf = requestAnimationFrame(spin);
      if (face.current)
        face.current.style.transform = "rotateY(" + a.value.toFixed(2) + "deg)";
    };
    if (!a.raf) spin(performance.now());
  };

  React.useLayoutEffect(() => {
    const modal = dialog.current;
    if (!modal) return;

    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.showModal();
    const a = angle.current;
    const sourceBox = source.current[index]?.getBoundingClientRect();
    const node = figure.current;
    let animation: Animation | undefined;
    if (node && sourceBox && !reduced && sourceBox.width > 0) {
      const to = node.getBoundingClientRect();
      const scale = sourceBox.width / to.width;
      const dx =
        sourceBox.left + sourceBox.width / 2 - (to.left + to.width / 2);
      const dy = sourceBox.top - to.top;
      const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
      animation = node.animate(
        [
          {
            transform:
              "translate(" + dx + "px," + dy + "px) scale(" + scale + ")",
          },
          {
            transform:
              "translate(" +
              dx * 0.4 +
              "px," +
              (dy * 0.4 - lift) +
              "px) scale(" +
              (scale + 1) * 0.515 +
              ") rotate(" +
              (dx > 0 ? -2.5 : 2.5) +
              "deg)",
            offset: 0.5,
          },
          { transform: "none" },
        ],
        { duration: 535, easing: "cubic-bezier(.22,.85,.3,1)" },
      );
    }
    return () => {
      cancelAnimationFrame(a.raf);
      animation?.cancel();
      modal.close();
      document.body.style.overflow = overflow;
    };
  }, [source, index, reduced]);

  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    const node = figure.current;
    const to = source.current[index]?.getBoundingClientRect();
    if (!node || !to || reduced || !to.width) {
      onClose();
      return;
    }
    const from = node.getBoundingClientRect();
    const scale = to.width / from.width;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top - from.top;
    const animation = node.animate(
      [
        { transform: "none" },
        {
          transform:
            "translate(" +
            dx * 0.6 +
            "px," +
            (dy * 0.6 - 30) +
            "px) scale(" +
            (scale + 1) / 2 +
            ")",
          offset: 0.55,
        },
        {
          transform:
            "translate(" + dx + "px," + dy + "px) scale(" + scale + ")",
        },
      ],
      { duration: 330, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" },
    );
    animation.onfinish = onClose;
  }

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      className={css.dialog}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          turnTo(!back);
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <button
        className={css.close}
        type="button"
        aria-label="Close project"
        onClick={dismiss}
      >
        <X size={22} />
      </button>
      <div className={css.body}>
        <div className={css.figure}>
          <div className={css.lift} ref={figure}>
            <button
              type="button"
              className={css.spin}
              aria-label={back ? "Show product screen" : "Show architecture"}
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                const a = angle.current;
                a.dragging = true;
                a.moved = false;
                a.start = e.clientX;
                a.startAngle = a.value;
                cancelAnimationFrame(a.raf);
                a.raf = 0;
                a.last = 0;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const a = angle.current;
                if (!a.dragging || reduced) return;
                const dx = e.clientX - a.start;
                if (Math.abs(dx) > 6) a.moved = true;
                if (!a.moved) return;
                a.value =
                  a.startAngle +
                  clamp((320 * dx) / e.currentTarget.clientWidth, -220, 220);
                if (face.current)
                  face.current.style.transform = "rotateY(" + a.value + "deg)";
              }}
              onPointerUp={() => {
                const a = angle.current;
                a.dragging = false;
                if (a.moved) {
                  const facing = ((a.value % 360) + 360) % 360;
                  turnTo(facing > 90 && facing < 270);
                }
              }}
              onPointerCancel={() => {
                angle.current.dragging = false;
                turnTo(back);
              }}
              onClick={(e) => {
                if (!angle.current.moved || e.detail === 0) turnTo(!back);
              }}
            >
              <span className={css.faces} ref={face}>
                <span className={css.front} aria-hidden={back}>
                  <Image
                    src={"/images/" + item.slug + "/cover.webp"}
                    alt={item.name + " interface"}
                    width={960}
                    height={600}
                    unoptimized
                  />
                </span>
                <span className={css.back} aria-hidden={!back}>
                  {item.steps.map((step) => (
                    <span key={step}>{step}</span>
                  ))}
                </span>
              </span>
            </button>
          </div>
          <div className={css.tabs} role="group" aria-label="Project view">
            <button
              type="button"
              aria-pressed={!back}
              onClick={() => turnTo(false)}
            >
              Interface
            </button>
            <button
              type="button"
              aria-pressed={back}
              onClick={() => turnTo(true)}
            >
              Architecture
            </button>
          </div>
          <span className={css.reader} aria-live="polite">
            {back ? item.steps.join(", ") : item.name + " interface"}
          </span>
        </div>
        <div className={css.copy}>
          <span>
            {item.category} · {item.status}
          </span>
          <h3 id={titleId}>{item.name}</h3>
          <p>{item.problem}</p>
          <p>{item.solution}</p>
          <div className={css.technology}>{item.stack.join(" · ")}</div>
          <div className={css.actions}>
            <a href={"/projects/" + item.slug + "/"}>Case study</a>
            {item.github && (
              <a href={item.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {item.demo && (
              <a href={item.demo} target="_blank" rel="noreferrer">
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
