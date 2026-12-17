"use client";

import { createContext, useContext, useEffect, type ReactNode, type RefObject } from "react";

// Per-centre settings for the launch pages (/locations/hebbal, /locations/hennur).
// The section components in HebbalSections.tsx read this, so one set of
// components serves every launch page. Without a provider they behave exactly
// as they did for Hebbal.
export type LaunchConfig = {
  /** Used in form and tab ids, e.g. "hennur-name". */
  slug: string;
  /** Server route that stores a waitlist sign-up. */
  waitlistEndpoint: string;
  /** Slowly scroll the testimonials and team rows on their own. */
  autoScroll?: boolean;
};

const DEFAULT_CONFIG: LaunchConfig = { slug: "hebbal", waitlistEndpoint: "/api/hebbal/waitlist", autoScroll: false };

const LaunchContext = createContext<LaunchConfig>(DEFAULT_CONFIG);

export function LaunchProvider({ value, children }: { value: LaunchConfig; children: ReactNode }) {
  return <LaunchContext.Provider value={value}>{children}</LaunchContext.Provider>;
}

export function useLaunch(): LaunchConfig {
  return useContext(LaunchContext);
}

/**
 * Slow, continuous sideways scroll that loops. The row must render its items
 * twice (the second copy aria-hidden) so the jump back to the start is invisible.
 * Pauses on mouse hover, touch, mouse drag, keyboard focus, when off screen and
 * when the tab is hidden; resumes a moment after the visitor lets go. Visitors who
 * ask for reduced motion get a still row. Returns a function the arrow buttons
 * call to hold the auto-scroll while their own smooth scroll runs.
 */
export function useAutoScroll(ref: RefObject<HTMLElement | null>, enabled: boolean, speed = 26) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pos = el.scrollLeft;
    let last = 0;
    let resumeAt = 0;
    let hover = false;
    let onScreen = false;
    let frame = 0;
    let drag: { x: number; start: number } | null = null;

    const half = () => {
      const kids = el.children;
      const n = kids.length / 2;
      return n >= 1 ? (kids[n] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft : 0;
    };
    const hold = (ms: number) => { resumeAt = performance.now() + ms; };

    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") hover = true; };
    const onLeave = () => { hover = false; };
    const onWheel = () => hold(2500);
    const onTouchStart = () => hold(4000);
    const onTouchEnd = () => hold(2500);
    const onFocus = () => hold(6000);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, start: el.scrollLeft };
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => { if (drag) el.scrollLeft = drag.start - (e.clientX - drag.x); };
    const onUp = () => {
      if (!drag) return;
      drag = null;
      el.style.cursor = "";
      hold(2500);
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("focusin", onFocus);
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }, { threshold: 0.15 });
    io.observe(el);

    const tick = (t: number) => {
      const dt = Math.min(50, t - (last || t));
      last = t;
      const running = onScreen && !hover && !drag && !document.hidden && t > resumeAt;
      if (running) {
        pos += (speed * dt) / 1000;
        const loop = half();
        if (loop > 0 && pos >= loop) pos -= loop;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    (el as HTMLElement & { __holdAuto?: (ms: number) => void }).__holdAuto = hold;

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("focusin", onFocus);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [ref, enabled, speed]);
}

/** Moves a looping row by `step` px, wrapping through the duplicate copy. */
export function scrollLoopRow(el: HTMLElement, dir: 1 | -1, step: number) {
  (el as HTMLElement & { __holdAuto?: (ms: number) => void }).__holdAuto?.(5000);
  const n = el.children.length / 2;
  const loop = n >= 1 ? (el.children[n] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft : 0;
  if (loop > 0) {
    if (dir < 0 && el.scrollLeft < step) el.scrollLeft += loop;
    if (dir > 0 && el.scrollLeft + step >= loop * 1.9) el.scrollLeft -= loop;
  }
  el.scrollBy({ left: dir * step, behavior: "smooth" });
}
