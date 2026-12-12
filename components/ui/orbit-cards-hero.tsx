"use client";
// Curved-panel geometry adapted from @floodesign / orbit-cards-hero.
// Mount individual slices on a cylinder. A single parent does the rotation.
import { useReducedMotion } from "./useReducedMotion";
import { useState, useRef } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { projects } from "@/content/projects";
const rad = Math.PI / 180;
export default function Orbit() {
  const ref = useRef<HTMLDivElement>(null),
    visible = useInView(ref),
    reduced = useReducedMotion();
  const [run, toggle] = useState<boolean | null>(null);
  const playing = run ?? !reduced;
  const R = 339,
    arc = 30,
    MAXSTEP = 3.4,
    n = Math.ceil(arc / MAXSTEP),
    d = arc / n,
    W = R * arc * rad,
    slice = W / n,
    chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
  return (
    <div ref={ref} className={"orbit " + (visible && playing ? "running" : "")}>
      <div className="galaxy" aria-hidden>
        <div className="planet">
          SK<span>.</span>
        </div>
        <div className="tilt">
          <div className="ring">
            {projects.slice(0, 10).map((p, j) => (
              <a
                key={p.slug}
                className="panel"
                tabIndex={-1}
                href={"/projects/" + p.slug + "/"}
                title={p.name}
              >
                {Array.from({ length: n }, (_, i) => {
                  const a = 36 * j - arc / 2 + d * (i + 0.5);
                  return (
                    <span
                      className="strip"
                      key={i}
                      style={{
                        width: chord,
                        left: -chord / 2,
                        top: -55 + (j % 2 ? 23 : -10),
                        transform:
                          "rotateY(" +
                          a +
                          "deg) translateZ(" +
                          R * Math.cos((d * rad) / 2) +
                          "px)",
                      }}
                    >
                      <span
                        className="front"
                        style={{
                          clipPath:
                            "inset(0 " +
                            Math.max(0, W - i * slice - chord) +
                            "px 0 " +
                            i * slice +
                            "px)",
                          left: -i * slice,
                          width: W,
                          backgroundImage:
                            "url(/images/" + p.slug + "/cover.webp)",
                        }}
                      >
                        <b>{p.name}</b>
                      </span>
                      <span
                        className="back"
                        style={{
                          width: chord,
                          backgroundSize: W + "px 100%",
                          backgroundPosition: (i + 1) * slice - W + "px 0",
                        }}
                      />
                    </span>
                  );
                })}
              </a>
            ))}
          </div>
        </div>
      </div>
      <button
        className="orbctl"
        aria-label={playing ? "Pause project orbit" : "Start project orbit"}
        onClick={() => toggle(!playing)}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </div>
  );
}
