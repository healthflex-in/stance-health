"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(.22,.61,.36,1)";

/**
 * Client behaviour for /lp/general-physiotherapy: mobile hero video,
 * smooth FAQ accordion, centre tabs and the two carousels.
 * Everything is scoped to #gp-lp and cleaned up on unmount.
 */
export default function GeneralPhysioBehaviour() {
  useEffect(() => {
    const root = document.getElementById("gp-lp");
    if (!root) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(
      el: HTMLElement | Window,
      type: K | string,
      fn: (e: Event) => void,
      opts?: AddEventListenerOptions,
    ) => {
      el.addEventListener(type, fn, opts);
      cleanups.push(() => el.removeEventListener(type, fn, opts));
    };

    // Hero video (phones only): React sets `muted` as a property, so make sure
    // it is muted before asking the browser to play.
    const video = root.querySelector<HTMLVideoElement>(".hero-video");
    if (video && window.matchMedia("(max-width: 767px)").matches) {
      video.muted = true;
      video.play()?.catch(() => {});
    }

    // FAQ: animate open and close.
    root.querySelectorAll<HTMLDetailsElement>(".faq-grid details").forEach((d) => {
      const summary = d.querySelector<HTMLElement>("summary");
      const answer = d.querySelector<HTMLElement>(".faq-a");
      if (!summary || !answer) return;
      let anim: Animation | null = null;
      on(summary, "click", (e) => {
        if (reduce || !answer.animate) return;
        e.preventDefault();
        const from = d.open ? answer.getBoundingClientRect().height : 0;
        if (anim) { anim.cancel(); anim = null; }
        if (!d.open || d.classList.contains("closing")) {
          d.classList.remove("closing");
          d.open = true;
          const to = answer.scrollHeight;
          anim = answer.animate(
            [{ height: `${from}px`, opacity: from ? 1 : 0 }, { height: `${to}px`, opacity: 1 }],
            { duration: 340, easing: EASE },
          );
          anim.onfinish = () => { anim = null; };
        } else {
          d.classList.add("closing");
          anim = answer.animate(
            [{ height: `${from}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
            { duration: 280, easing: EASE, fill: "forwards" },
          );
          anim.onfinish = () => {
            d.open = false;
            d.classList.remove("closing");
            if (anim) { anim.cancel(); anim = null; }
          };
        }
      });
    });

    // Centre tabs.
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>(".ctab"));
    const pick = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
        panel?.classList.toggle("is-active", active);
      });
      if (focus) tab.focus();
      const strip = tab.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth) {
        strip.scrollTo({ left: tab.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
      }
    };
    tabs.forEach((tab, i) => {
      on(tab, "click", () => pick(tab));
      on(tab, "keydown", (e) => {
        const key = (e as KeyboardEvent).key;
        let j = -1;
        if (key === "ArrowDown" || key === "ArrowRight") j = (i + 1) % tabs.length;
        if (key === "ArrowUp" || key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
        if (j > -1) { e.preventDefault(); pick(tabs[j], true); }
      });
    });

    // Carousels (patient stories, team).
    root.querySelectorAll<HTMLElement>(".pt-carousel, .carousel").forEach((c) => {
      const track = c.querySelector<HTMLElement>(".track");
      const prev = c.querySelector<HTMLButtonElement>(".prev");
      const next = c.querySelector<HTMLButtonElement>(".next");
      if (!track || !prev || !next) return;
      const step = () => {
        const first = track.firstElementChild as HTMLElement | null;
        return first ? first.getBoundingClientRect().width + 28 : 300;
      };
      const update = () => {
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      };
      [prev, next].forEach((b) => on(b, "click", () => track.scrollBy({ left: step() * Number(b.dataset.dir) })));
      on(track, "scroll", update, { passive: true });
      on(window, "resize", update);
      update();
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
