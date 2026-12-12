"use client";

/*
 * Closing scene, ported from floo.design: a field of work tiles on the inside of a slowly
 * turning sphere, with a "Let's build yours" call to action.
 * Based on the Marquee portfolio by Andrii Boichuk.
 * © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice
 * (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd
 */

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { projects } from "@/content/projects";
import styles from "./sphere.module.css";

const tiles = projects.map(({ slug }) => `/images/${slug}/cover.webp`);

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;
const clamp = (a: number, v: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp(0, (v - a) / (b - a), 1);
  return t * t * (3 - 2 * t);
};

type Rect = { x0: number; y0: number; x1: number; y1: number };
type Layout = {
  F: number;
  w: number;
  h: number;
  W: number;
  H: number;
  safe: Rect;
  lat: number[];
  lon: number[];
  img: number[];
};

// Same grid as the original: a chessboard of cells on a sphere around the camera.
function layout(
  W: number,
  H: number,
  safe: Rect,
  rows: number,
  fov: number,
  fill: number,
  nImg: number,
): Layout {
  const F = Math.max(W, H * 1.2, 560) / 2 / Math.tan(clamp(25, fov, 65) * RAD);
  const span = 2 * Math.atan(Math.sqrt(W * H) / 2 / F);
  const l = clamp(0.7, Math.sqrt(W * H) / 1138, 1);
  const d = (span / clamp(2, rows * l, 16)) * 1.06;
  const c = clamp(0.4, fill, 0.9);
  // The central copy is taller here. Keep the grid continuous behind its mask.
  const m = d;
  const h = F * m * c;
  const w = (h * 8) / 5;
  const I = Math.min(
    Math.floor((72 * RAD) / m),
    Math.max(
      1,
      Math.ceil(
        (Math.atan((H / 2 + Math.abs(safe.y0 + safe.y1) / 2) / F) + h / F / 2) /
          m -
          1e-9,
      ) - 1,
    ),
  );
  const B = Math.cos(Math.min(I * m + h / F / 2, Math.PI / 2 - 0.01));
  const D = 2 * Math.max(1, Math.floor((Math.PI * B) / ((m * 4) / 3)));
  const j = TAU / D;
  const lat: number[] = [];
  const lon: number[] = [];
  const img: number[] = [];
  for (let V = -I; V <= I; V++)
    for (let L = V & 1; L < D; L += 2) {
      lat.push(V * m);
      lon.push(L * j);
      img.push(((((L >> 1) + (V + I) * 5) % nImg) + nImg) % nImg);
    }
  return { F, w, h, W, H, safe, lat, lon, img };
}

// Projected look of one tile: visible or not, and how washed out (near the copy, at the edges).
function wash(o: Layout, lat: number, lon: number) {
  const { F, w, h, W, H, safe } = o;
  const cl = Math.cos(lat);
  const sl = Math.sin(lat);
  const co = Math.cos(lon);
  const so = Math.sin(lon);
  const ctr = [F * cl * so, F * sl, F * cl * co];
  const ex = [co, 0, -so];
  const ey = [-sl * so, cl, -sl * co];
  const xs: number[] = [];
  const ys: number[] = [];
  for (const [a, b] of [
    [-1, 1],
    [1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const z = ctr[2] + (a * w * ex[2] + b * h * ey[2]) / 2;
    if (z < 0.15 * F) return 1;
    xs.push((F * (ctr[0] + (a * w * ex[0] + b * h * ey[0]) / 2)) / z);
    ys.push((-F * (ctr[1] + (a * w * ex[1] + b * h * ey[1]) / 2)) / z);
  }
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  if (x0 > W / 2 || x1 < -W / 2 || y0 > H / 2 || y1 < -H / 2) return 1;
  const A = cl * co;
  const mx = (F * cl * so) / A;
  const my = (-F * sl) / A;
  const k = 1.08;
  const bx0 = mx + (x0 - mx) * k;
  const bx1 = mx + (x1 - mx) * k;
  const by0 = my + (y0 - my) * k;
  const by1 = my + (y1 - my) * k;
  const ft = Math.max(
    smooth(-0.6 * w, 0.8 * w, Math.max(safe.x0 - 2 - bx1, bx0 - safe.x1 - 2)),
    smooth(-0.4 * h, 0.65 * h, Math.max(safe.y0 - 2 - by1, by0 - safe.y1 - 2)),
  );
  const X = 0.34 * smooth(0.7, 1.3, Math.hypot(mx / (W / 2), my / (H / 2)));
  const facing = cl * co - (w * Math.abs(so) + h * Math.abs(sl * co)) / 2 / F;
  return 1 - (1 - X) * ft * smooth(0.15, 0.32, facing);
}

/** The CTA is a sibling, so the scene never captures clicks on the actual links. */
export default function ClosingTilesSphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeRef = useRef<(() => void) | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const field = fieldRef.current;
    const scene = sceneRef.current;
    if (!root || !field || !scene || !tiles.length) return;
    const copy =
      root.parentElement?.querySelector<HTMLElement>("[data-sphere-copy]");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    // Reuse the visible nodes only, rather than rendering all the tiles at the back.
    const rendered = new Map<number, HTMLDivElement>();
    const pool: HTMLDivElement[] = [];
    let lay: Layout | undefined;
    let visible = false,
      hot = false;
    let t = 0,
      drag = 0,
      vel = 0,
      push = 0,
      rate = 1;
    let last = 0,
      raf = 0;
    let down: { x: number; id: number; moved: boolean } | null = null;

    function release(i: number, el: HTMLDivElement) {
      el.style.visibility = "hidden";
      rendered.delete(i);
      pool.push(el);
    }

    function measure() {
      const { width: W, height: H, left, top } = root!.getBoundingClientRect();
      if (W < 1 || H < 1) return;
      const c = copy?.getBoundingClientRect();
      const cx = left + W / 2,
        cy = top + H / 2;
      const safe = c
        ? {
            x0: c.left - cx,
            x1: c.right - cx,
            y0: c.top - cy,
            y1: c.bottom - cy,
          }
        : { x0: -W * 0.29, x1: W * 0.29, y0: -H * 0.26, y1: H * 0.26 };
      // Preserve a thin band for the archive around multi-line mobile layouts.
      safe.y0 = Math.max(safe.y0, -H * 0.34);
      safe.y1 = Math.min(safe.y1, H * 0.34);
      lay = layout(W, H, safe, W < 1100 ? 10.5 : 8.5, 43, 0.85, tiles.length);
      field!.style.perspective = `${lay.F}px`;
      for (const [i, el] of rendered) release(i, el);
      queue();
    }

    function queue() {
      if (visible && !document.hidden && !raf)
        raf = requestAnimationFrame(frame);
    }
    function frame(now: number) {
      raf = 0;
      if (!lay || !visible || document.hidden) return;
      const dt = last ? Math.min(0.056, (now - last) / 1000) : 0;
      last = now;
      const live = !reduce.matches && !pausedRef.current;
      const target = hot ? 2.5 : 1;
      rate +=
        (target - rate) * (1 - Math.exp(-dt / (target > rate ? 0.23 : 1.17)));
      if (live && !down) {
        t += dt * 0.65 * rate;
        vel = (vel + push) * Math.pow(0.972, dt * 60);
        push *= Math.pow(0.965, dt * 60);
        drag += vel * dt * 60;
      }
      for (let i = 0; i < lay.lat.length; i++) {
        let lon = (lay.lon[i] + 4 * RAD * t + drag) % TAU;
        if (lon < 0) lon += TAU;
        if (lon > Math.PI) lon -= TAU;
        const lat = lay.lat[i];
        const wsh = Math.abs(lon) > 1.45 ? 1 : wash(lay, lat, lon);
        let el = rendered.get(i);
        if (wsh >= 0.995) {
          if (el) release(i, el);
          continue;
        }
        if (!el) {
          el = pool.pop() || document.createElement("div");
          const img = tiles[lay.img[i]];
          el.className = styles.tile;
          el.style.width = `${lay.w}px`;
          el.style.height = `${lay.h}px`;
          el.style.left = `${-lay.w / 2}px`;
          el.style.top = `${-lay.h / 2}px`;
          el.style.backgroundImage = `url("${img}")`;
          el.style.visibility = "visible";
          if (!el.parentElement) scene!.appendChild(el);
          rendered.set(i, el);
        }
        el.style.opacity = ((1 - wsh) * 0.72).toFixed(3);
        el.style.transform = `translateZ(${lay.F}px) rotateY(${-lon}rad) rotateX(${-lat}rad) translateZ(${-lay.F}px)`;
      }
      if (live && !down) queue();
    }
    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || !lay) return;
      down = { x: e.clientX, id: e.pointerId, moved: false };
      vel = push = 0;
      field.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!lay || !down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x;
      if (!down.moved && Math.abs(dx) < 4) return;
      down.moved = true;
      down.x = e.clientX;
      drag += dx / lay.F;
      if (!pausedRef.current && !reduce.matches)
        push += ((dx / lay.F) * 0.075 - push) * 0.36;
      queue();
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      down = null;
      if (field.hasPointerCapture(e.pointerId))
        field.releasePointerCapture(e.pointerId);
      queue();
    };
    const onMotionChange = () => {
      if (reduce.matches || pausedRef.current) vel = push = 0;
      last = 0;
      queue();
    };
    const boost = (e: PointerEvent) => {
      hot = e.pointerType === "mouse";
    };
    const cool = () => {
      hot = false;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    if (copy) ro.observe(copy);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        last = 0;
        queue();
      }
    });
    io.observe(root);
    measure();
    resumeRef.current = onMotionChange;
    reduce.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onMotionChange);
    field.addEventListener("pointerdown", onDown);
    field.addEventListener("pointermove", onMove);
    field.addEventListener("pointerup", onUp);
    field.addEventListener("pointercancel", onUp);
    field.addEventListener("lostpointercapture", onUp);
    field.addEventListener("pointerenter", boost);
    field.addEventListener("pointerleave", cool);

    return () => {
      visible = false;
      resumeRef.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      reduce.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onMotionChange);
      field.removeEventListener("pointerdown", onDown);
      field.removeEventListener("pointermove", onMove);
      field.removeEventListener("pointerup", onUp);
      field.removeEventListener("pointercancel", onUp);
      field.removeEventListener("lostpointercapture", onUp);
      field.removeEventListener("pointerenter", boost);
      field.removeEventListener("pointerleave", cool);
      scene.replaceChildren();
    };
  }, []);

  const label = paused ? "Resume project sphere" : "Pause project sphere";
  return (
    <div className={styles.root} ref={rootRef}>
      <div className={styles.field} aria-hidden="true" ref={fieldRef}>
        <div className={styles.scene} ref={sceneRef} />
      </div>
      <button
        type="button"
        className={styles.pause}
        title={label}
        aria-label={label}
        onClick={() => {
          pausedRef.current = !paused;
          setPaused(!paused);
          resumeRef.current?.();
        }}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
