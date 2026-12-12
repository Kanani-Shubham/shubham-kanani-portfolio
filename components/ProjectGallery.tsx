"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import styles from "./Case.module.css";

type GalleryProps = { slug: string; name: string; captions: string[] };

const portraitScreens = new Set([
  "ecosphere",
  "trademind",
  "secure-notes",
  "veg-recipe",
]);

export default function ProjectGallery({ slug, name, captions }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const count = captions.length;
  const isPortrait = portraitScreens.has(slug);
  const before = (index + count - 1) % count;
  const after = (index + 1) % count;
  const url = (i: number) => `/images/${slug}/${i + 1}.webp`;

  function show(i: number) {
    setZoomed(false);
    setIndex(i);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      count < 2 ||
      (zoomed &&
        event.target instanceof HTMLElement &&
        event.target.dataset.zoomed)
    )
      return;
    const target: Record<string, number> = {
      ArrowLeft: before,
      ArrowRight: after,
      Home: 0,
      End: count - 1,
    };
    if (!Object.hasOwn(target, event.key)) return;
    event.preventDefault();
    show(target[event.key]);
  }

  function start(event: TouchEvent<HTMLElement>) {
    suppressClick.current = false;
    const point = event.touches[0];
    gesture.current =
      event.touches.length === 1 && !zoomed
        ? { x: point.clientX, y: point.clientY }
        : null;
  }

  function end(event: TouchEvent<HTMLElement>) {
    const anchor = gesture.current;
    gesture.current = null;
    if (!anchor || event.changedTouches.length !== 1 || count < 2) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - anchor.x;
    if (
      Math.abs(dx) < 42 ||
      Math.abs(dx) < Math.abs(point.clientY - anchor.y) * 1.4
    )
      return;
    suppressClick.current = true;
    show(dx < 0 ? after : before);
  }

  function controls() {
    if (count < 2) return null;
    return (
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => show(before)}
        >
          <ChevronLeft aria-hidden />
        </button>
        <span aria-label={`Screenshot ${index + 1} of ${count}`}>
          {index + 1} / {count}
        </span>
        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => show(after)}
        >
          <ChevronRight aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <section
      className={styles.gallery}
      aria-label={`${name} screenshots`}
      aria-roledescription="carousel"
      onKeyDown={handleKeys}
      onPointerDown={() => {
        suppressClick.current = false;
      }}
    >
      <div
        className={styles.stage}
        data-portrait={isPortrait}
        onTouchStart={start}
        onTouchEnd={end}
        onTouchCancel={() => {
          gesture.current = null;
        }}
      >
        {isPortrait &&
          count > 2 &&
          [before, after].map((slide, side) => (
            <button
              key={side}
              type="button"
              className={styles.side}
              data-side={side === 0 ? "left" : "right"}
              aria-label={`Show ${captions[slide]}`}
              onClick={(event) => {
                if (!suppressClick.current || !event.detail) show(slide);
              }}
            >
              <img src={url(slide)} alt="" draggable={false} />
            </button>
          ))}
        <button
          type="button"
          className={styles.focusImage}
          aria-label={`Enlarge screenshot. ${captions[index]}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            if (!suppressClick.current || !event.detail)
              modal.current?.showModal();
          }}
        >
          <img
            key={index}
            src={url(index)}
            alt={captions[index]}
            fetchPriority="high"
            draggable={false}
          />
          <span className={styles.maximize}>
            <Maximize2 size={19} aria-hidden />
          </span>
        </button>
      </div>
      <div className={styles.caption}>
        <p aria-live="polite" aria-atomic="true">
          {captions[index]}
        </p>
        {controls()}
      </div>
      {count > 1 && (
        <div
          className={styles.thumbs}
          role="group"
          aria-label="Choose a screenshot"
        >
          {captions.map((caption, i) => (
            <button
              key={caption}
              type="button"
              aria-label={`Show screenshot ${i + 1}. ${caption}`}
              aria-pressed={i === index}
              onClick={() => show(i)}
            >
              <img src={url(i)} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={modal}
        className={styles.modal}
        aria-label={`${name} screenshot viewer`}
        onClose={() => setZoomed(false)}
      >
        <div className={styles.modalHeader}>
          <strong>{name}</strong>
          <button
            type="button"
            aria-label={zoomed ? "Fit screenshot" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? <ZoomOut aria-hidden /> : <ZoomIn aria-hidden />}
          </button>
          <button
            type="button"
            aria-label="Close screenshot viewer"
            onClick={() => modal.current?.close()}
          >
            <X aria-hidden />
          </button>
        </div>
        <div
          key={`${index}-${zoomed}`}
          className={styles.fullImage}
          data-zoomed={zoomed}
          data-portrait={isPortrait}
          tabIndex={zoomed ? 0 : undefined}
          onTouchStart={start}
          onTouchEnd={end}
          onTouchCancel={() => {
            gesture.current = null;
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget && !suppressClick.current)
              modal.current?.close();
          }}
        >
          <img
            src={url(index)}
            alt={captions[index]}
            draggable={false}
            loading="lazy"
          />
        </div>
        <div className={styles.caption}>
          <p aria-live="polite" aria-atomic="true">
            {captions[index]}
          </p>
          {controls()}
        </div>
      </dialog>
    </section>
  );
}
