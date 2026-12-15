"use client";

import { useRef } from "react";
import Image from "next/image";
import { usePreviewProps } from "@/components/preview/usePreviewDraft";
import { previewJoinedPrefix, previewList, previewString } from "@/lib/preview-draft";
import { scrollLoopRow, useAutoScroll, useLaunch } from "@/components/lp/launch-context";

// "Meet the Team" row for the centre launch pages. Block type: LaunchTeam.
// Photos live in public/assets/images/<centre>/; fields are named "photo"
// (not "image") so publishing does not rewrite them to S3.

export const LAUNCH_TEAM = {
  eyebrow: "Experience That Matters",
  headingPrefix: "Meet the",
  headingHighlight: "Team",
  ctaLabel: "Meet the Full Team",
  ctaHref: "/team",
  members: [] as { name: string; role: string; photo: string }[],
};

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

export function LaunchTeamSection({ sourceType = "LaunchTeam" }: { sourceType?: string }) {
  const props = usePreviewProps(sourceType);
  const members = previewList(props?.members, LAUNCH_TEAM.members);
  const track = useRef<HTMLDivElement>(null);
  const { autoScroll = false } = useLaunch();
  useAutoScroll(track, autoScroll, 22);
  if (!members.length) return null;

  // Auto-scroll loops through a second, hidden copy of the cards.
  const shown = autoScroll ? [...members, ...members] : members;

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = ((card?.getBoundingClientRect().width ?? 160) + 12) * 2;
    if (autoScroll) scrollLoopRow(el, dir, step);
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-[#0c1b30] py-14 sm:py-20" data-preview-block={sourceType}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[2px] text-[#cdfe71]">{previewString(props?.eyebrow, LAUNCH_TEAM.eyebrow)}</p>
          <h2 className="section-title leading-[1.15]">
            {previewJoinedPrefix(props?.headingPrefix, LAUNCH_TEAM.headingPrefix)}{" "}
            <span>{previewString(props?.headingHighlight, LAUNCH_TEAM.headingHighlight)}</span>
          </h2>
        </div>
        <div
          ref={track}
          tabIndex={0}
          aria-label="Our team"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); scroll(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); scroll(-1); }
          }}
          className={`flex gap-3 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cdfe71] ${
            autoScroll ? "cursor-grab select-none [mask-image:linear-gradient(90deg,transparent,#000_3%,#000_97%,transparent)]" : "snap-x snap-mandatory"
          }`}
        >
          {shown.map((m, idx) => {
            const copy = idx >= members.length;
            return (
              <article
                key={`${m.name}-${idx}`}
                aria-hidden={copy || undefined}
                inert={copy || undefined}
                className="shrink-0 basis-[42%] snap-start overflow-hidden rounded-xl border border-white/5 bg-[#1a3358] transition duration-300 hover:-translate-y-0.5 hover:border-[#cdfe71]/40 min-[640px]:basis-[calc(25%-0.57rem)] lg:basis-[calc(14.285%-0.65rem)]"
              >
                <div className="relative aspect-square bg-[#f3f4f6]">
                  {m.photo ? (
                    <Image src={m.photo} alt={copy ? "" : `${m.name}, ${m.role}`} fill sizes="(min-width: 1024px) 160px, (min-width: 640px) 25vw, 42vw" draggable={false} className="object-cover object-top" />
                  ) : null}
                </div>
                <div className="px-3 pb-3.5 pt-2.5">
                  <h3 className="text-[0.8rem] leading-snug text-white">{m.name}</h3>
                  <p className="mt-1 text-[0.7rem] font-semibold leading-snug text-white/60">{m.role}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex justify-center gap-4">
          {(["left", "right"] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scroll(dir === "left" ? -1 : 1)}
              aria-label={dir === "left" ? "Previous team members" : "Next team members"}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1a3358] transition-colors hover:bg-[#24457a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cdfe71]"
            >
              <Chevron dir={dir} />
            </button>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href={previewString(props?.ctaHref, LAUNCH_TEAM.ctaHref)} className="btn-primary inline-block px-8 py-3 text-sm">
            {previewString(props?.ctaLabel, LAUNCH_TEAM.ctaLabel)}
          </a>
        </div>
      </div>
    </section>
  );
}
