"use client";

import { useEffect } from "react";

const MOBILE = "(max-width: 1023.98px)";

/**
 * Interactions for /lp/back-pain: hero video, desktop scaling, review
 * carousel + full-review dialog, team carousel, factor tabs and reveal on
 * scroll. Everything is torn down on unmount.
 */
export default function BackPainBehaviour({ heroVideo }: { heroVideo: string }) {
  useEffect(() => {
    const root = document.getElementById("bp-lp");
    if (!root) return;
    const ac = new AbortController();
    const on = { signal: ac.signal } as const;
    const passive = { signal: ac.signal, passive: true } as const;
    const cleanups: Array<() => void> = [];
    let alive = true;

    /* ---- Desktop layout is drawn at 1280px; scale it down between 1024 and 1279px ---- */
    const fit = () => {
      const w = document.documentElement.clientWidth;
      root.style.zoom = w >= 1024 && w < 1280 ? String(w / 1280) : "";
    };
    fit();
    window.addEventListener("resize", fit, on);
    cleanups.push(() => (root.style.zoom = ""));

    /* ---- Hero video (mobile only): muted, inline, looping; pauses off-screen ---- */
    const video = root.querySelector<HTMLVideoElement>(".hero-media video");
    if (video && window.matchMedia(MOBILE).matches) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;
      video.src = heroVideo;
      const play = () => {
        const p = video.play();
        if (p) p.catch(() => {});
      };
      video.addEventListener("loadeddata", () => video.classList.add("ready"), on);
      play();
      (["touchstart", "click"] as const).forEach((ev) => {
        const once = () => {
          if (video.paused) play();
          window.removeEventListener(ev, once);
        };
        window.addEventListener(ev, once, passive);
      });
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : video.pause()), {
          threshold: 0.05,
        });
        io.observe(video);
        cleanups.push(() => io.disconnect());
      }
      document.addEventListener("visibilitychange", () => (document.hidden ? video.pause() : play()), on);
    }

    /* ---- Review carousel: auto-scroll + swipe/drag + arrows, loops, opens full review ---- */
    const marquee = root.querySelector<HTMLElement>(".marquee");
    const track = marquee?.querySelector<HTMLElement>(".track");
    const dlg = document.getElementById("reviewDlg") as HTMLDialogElement | null;
    if (marquee && track) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const step = () => {
        const c = track.children[0] as HTMLElement | undefined;
        return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(c).marginRight || "0") : 300;
      };
      const half = () => track.scrollWidth / 2;
      let pos = 0,
        last = 0,
        held = false,
        hover = false,
        visible = true,
        dlgOpen = false,
        resumeAt = 0,
        written = 0;
      const running = () => !reduce && visible && !held && !hover && !dlgOpen && performance.now() >= resumeAt;
      const holdFor = (ms: number) => {
        resumeAt = performance.now() + ms;
      };
      const setPos = (x: number) => {
        marquee.scrollLeft = x;
        pos = x;
        written = marquee.scrollLeft;
      };
      const wrap = () => {
        const h = half();
        if (pos >= h) setPos(pos - h);
        else if (pos < 1) setPos(pos + h);
      };
      // any scroll we didn't cause = the visitor browsing
      const userMoved = () => {
        pos = marquee.scrollLeft;
        written = pos;
        holdFor(2500);
        const h = half();
        if (pos >= h - 1) setPos(pos - h);
        else if (pos <= 0) setPos(pos + h);
      };
      const tick = (t: number) => {
        if (!alive) return;
        const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
        last = t;
        if (Math.abs(marquee.scrollLeft - written) > 2) userMoved();
        else if (running()) {
          pos += (step() / 9) * dt;
          if (pos >= half()) pos -= half();
          marquee.scrollLeft = pos;
          written = marquee.scrollLeft;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      marquee.addEventListener(
        "scroll",
        () => {
          if (Math.abs(marquee.scrollLeft - written) > 2) userMoved();
        },
        passive,
      );
      marquee.addEventListener("touchstart", () => (held = true), passive);
      marquee.addEventListener("touchend", () => ((held = false), holdFor(2500)), passive);
      marquee.addEventListener("touchcancel", () => ((held = false), holdFor(2500)), passive);
      marquee.addEventListener("mouseenter", () => (hover = true), on);
      marquee.addEventListener("mouseleave", () => ((hover = false), holdFor(600)), on);

      let drag: { x: number; s: number; moved: boolean } | null = null;
      marquee.addEventListener(
        "mousedown",
        (e) => {
          if (e.button !== 0 || (e.target as Element).closest("button")) return;
          drag = { x: e.clientX, s: marquee.scrollLeft, moved: false };
        },
        on,
      );
      window.addEventListener(
        "mousemove",
        (e) => {
          if (!drag) return;
          const dx = e.clientX - drag.x;
          if (Math.abs(dx) > 4) {
            drag.moved = true;
            marquee.classList.add("dragging");
          }
          if (drag.moved) marquee.scrollLeft = drag.s - dx;
        },
        on,
      );
      window.addEventListener(
        "mouseup",
        () => {
          if (drag && drag.moved) {
            marquee.addEventListener("click", (e) => e.stopPropagation(), { capture: true, once: true });
          }
          drag = null;
          marquee.classList.remove("dragging");
        },
        on,
      );
      marquee.addEventListener("focusin", () => (held = true), on);
      marquee.addEventListener("focusout", () => ((held = false), holdFor(1200)), on);

      // arrows: one card per click, smooth, looping in both directions
      const go = (dir: number) => {
        holdFor(3500);
        wrap();
        const s = step();
        if (dir < 0 && pos - s < 1) setPos(pos + half());
        if (dir > 0 && pos + s > half() * 2 - marquee.clientWidth - 1) setPos(pos - half());
        marquee.scrollTo({ left: pos + dir * s, behavior: reduce ? "auto" : "smooth" });
      };
      const nav = root.querySelector(".rev-nav");
      nav?.querySelector(".prev")?.addEventListener("click", () => go(-1), on);
      nav?.querySelector(".next")?.addEventListener("click", () => go(1), on);
      marquee.setAttribute("tabindex", "0");
      marquee.addEventListener(
        "keydown",
        (e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        },
        on,
      );
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(marquee);
        cleanups.push(() => io.disconnect());
      }
      window.addEventListener("resize", wrap, on);

      // read the full review in a pop-up
      if (dlg) {
        const slot = dlg.querySelector(".dlg-body");
        track.addEventListener(
          "click",
          (e) => {
            const btn = (e.target as Element).closest(".more");
            const story = btn?.closest(".story");
            if (!slot || !story) return;
            slot.replaceChildren(story.cloneNode(true));
            dlgOpen = true;
            dlg.showModal();
          },
          on,
        );
        dlg.addEventListener(
          "click",
          (e) => {
            if (e.target === dlg || (e.target as Element).closest(".dlg-close")) dlg.close();
          },
          on,
        );
        dlg.addEventListener("close", () => ((dlgOpen = false), holdFor(400)), on);
        cleanups.push(() => {
          if (dlg.open) dlg.close();
          slot?.replaceChildren();
        });
      }
    }

    /* ---- Team carousel: arrows + progress ---- */
    const rail = document.getElementById("teamRail");
    const bar = document.getElementById("teamBar");
    if (rail && bar && rail.parentElement) {
      const prev = rail.parentElement.querySelector<HTMLButtonElement>(".prev");
      const next = rail.parentElement.querySelector<HTMLButtonElement>(".next");
      const step = () => {
        const c = rail.querySelector(".tm");
        return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || "0") : 300;
      };
      const upd = () => {
        const max = rail.scrollWidth - rail.clientWidth,
          x = rail.scrollLeft;
        if (prev) prev.disabled = x <= 4;
        if (next) next.disabled = x >= max - 4;
        const frac = rail.clientWidth / rail.scrollWidth;
        bar.style.width = `${frac * 100}%`;
        bar.style.transform = `translateX(${max > 0 ? (x / max) * ((1 - frac) / frac) * 100 : 0}%)`;
      };
      prev?.addEventListener("click", () => rail.scrollBy({ left: -step() * 2, behavior: "smooth" }), on);
      next?.addEventListener("click", () => rail.scrollBy({ left: step() * 2, behavior: "smooth" }), on);
      rail.addEventListener("scroll", () => requestAnimationFrame(upd), passive);
      window.addEventListener("resize", upd, on);
      upd();
    }

    /* ---- Contributing factors: tab switcher (click, arrow keys) ---- */
    const tabs = Array.from(root.querySelectorAll<HTMLElement>(".fx-tab"));
    const show = (t: HTMLElement, focus?: boolean) => {
      tabs.forEach((x) => {
        const sel = x === t;
        x.setAttribute("aria-selected", String(sel));
        x.tabIndex = sel ? 0 : -1;
        const panel = document.getElementById(x.getAttribute("aria-controls") || "");
        if (panel) panel.hidden = !sel;
      });
      if (focus) t.focus();
      t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(t), on);
      t.addEventListener(
        "keydown",
        (e) => {
          const k = e.key,
            n = tabs.length;
          const j =
            k === "ArrowRight" || k === "ArrowDown"
              ? (i + 1) % n
              : k === "ArrowLeft" || k === "ArrowUp"
                ? (i - 1 + n) % n
                : null;
          if (j !== null) {
            e.preventDefault();
            show(tabs[j], true);
          }
        },
        on,
      );
    });

    /* ---- Reveal on scroll ---- */
    const reveal = Array.from(root.querySelectorAll(".rv"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
      );
      reveal.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      reveal.forEach((el) => el.classList.add("in"));
    }

    return () => {
      alive = false;
      ac.abort();
      cleanups.forEach((fn) => fn());
    };
  }, [heroVideo]);

  return null;
}
