"use client";

import { useSyncExternalStore } from "react";
import BookingCta from "@/components/BookingCta";
import { previewText, useAdminPreviewBlock, type AdminPreviewBlock } from "@/components/PreviewDraft";
import { usePublishedBlock } from "@/components/PublishedContent";
import { publishedString } from "@/lib/published-fields";
import { BOOKING_URL } from "@/lib/constants";

// Served from public/assets. Both files are H.264, silent, with faststart so
// playback begins before the whole file has downloaded.
const VIDEO_URL = "/assets/home-hero-desktop.mp4";
const MOBILE_VIDEO_URL = "/assets/home-hero-mobile.mp4";
const POSTER_URL = "/assets/home-hero-desktop-poster.jpg";
const MOBILE_POSTER_URL = "/assets/home-hero-mobile-poster.jpg";

// Phones, and tablets held upright, get the vertical cut.
const MOBILE_VIDEO_QUERY = "(max-width: 779px), (orientation: portrait) and (max-width: 1024px)";

type HeroMedia = { src: string; poster?: string };
type ScreenKind = "mobile" | "desktop" | "unknown";

// Picks one video after mount, so the browser only ever requests the one that
// matches the screen. Re-picks if the viewport crosses the breakpoint.
function subscribeToScreen(onChange: () => void) {
  const query = window.matchMedia(MOBILE_VIDEO_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readScreen = (): ScreenKind => (window.matchMedia(MOBILE_VIDEO_QUERY).matches ? "mobile" : "desktop");
// The server cannot know the screen, so it renders no source at all.
const readServerScreen = (): ScreenKind => "unknown";

function useHeroMedia(
  desktopSrc: string,
  desktopPoster: string | undefined,
  mobileSrc: string,
  mobilePoster: string | undefined,
): HeroMedia | null {
  const screen = useSyncExternalStore(subscribeToScreen, readScreen, readServerScreen);
  if (!mobileSrc) return { src: desktopSrc, poster: desktopPoster };
  if (screen === "unknown") return null;
  return screen === "mobile"
    ? { src: mobileSrc, poster: mobilePoster }
    : { src: desktopSrc, poster: desktopPoster };
}

const DEFAULT_HEADLINE = "Welcome To Stance Health";
const DEFAULT_PARAGRAPH =
  "Evidence-backed Orthopaedic Rehab, where Medical Science & Technology are tailored for your performance and recovery";

// The published booking address is the same destination the site already tracks.
// A bare copy of that address keeps the existing utm query. A different address is used as saved.
function heroCtaHref(value: string, fallback: string): string {
  try {
    const next = new URL(value);
    const current = new URL(fallback);
    const samePath = next.origin === current.origin
      && next.pathname.replace(/\/+$/, "") === current.pathname.replace(/\/+$/, "");
    if (samePath && !next.search) return fallback;
  } catch {
    return fallback;
  }
  return value || fallback;
}

export default function Hero({ previewBlock }: { previewBlock?: AdminPreviewBlock | null } = {}) {
  const listened = useAdminPreviewBlock("hero", "Hero");
  const draft = previewBlock !== undefined ? previewBlock : listened;
  const published = usePublishedBlock("hero");
  const videoProps = draft?.props ?? published?.props;
  const videoTitle = typeof videoProps?.videoUrlTitle === "string" ? videoProps.videoUrlTitle.trim() : "";
  const videoDecorative = videoProps?.videoUrlDecorative === true;
  const headline = draft
    ? previewText(draft, "headline", DEFAULT_HEADLINE)
    : publishedString(published?.props, "headline", DEFAULT_HEADLINE);
  const highlight = draft
    ? previewText(draft, "highlight", "Stance Health")
    : publishedString(published?.props, "highlight", "Stance Health");
  const paragraph = draft
    ? previewText(draft, "paragraph", DEFAULT_PARAGRAPH)
    : publishedString(published?.props, "paragraph", DEFAULT_PARAGRAPH);
  const videoUrl = (draft
    ? previewText(draft, "videoUrl", VIDEO_URL)
    : publishedString(published?.props, "videoUrl", VIDEO_URL)) || VIDEO_URL;
  const savedMobileUrl = (draft
    ? previewText(draft, "videoUrlMobile", "")
    : publishedString(published?.props, "videoUrlMobile", "")).trim();
  // A custom desktop video saved in the CMS without a mobile one plays on all
  // screens, so phones never show a mismatched default.
  const usingDefaultVideo = videoUrl === VIDEO_URL;
  const mobileVideoUrl = savedMobileUrl || (usingDefaultVideo ? MOBILE_VIDEO_URL : "");
  const activeMedia = useHeroMedia(
    videoUrl,
    usingDefaultVideo ? POSTER_URL : undefined,
    mobileVideoUrl,
    mobileVideoUrl === MOBILE_VIDEO_URL ? MOBILE_POSTER_URL : undefined,
  );
  const ctaLabel = draft
    ? previewText(draft, "ctaLabel", "Book an Appointment")
    : publishedString(published?.props, "ctaLabel", "Book an Appointment");
  const ctaHref = heroCtaHref(
    (draft
      ? previewText(draft, "ctaHref", BOOKING_URL)
      : publishedString(published?.props, "ctaHref", BOOKING_URL)) || BOOKING_URL,
    BOOKING_URL,
  );

  // Highlight is styled only when it appears inside the headline. If CMS copy
  // leaves it out (e.g. "Welcome To" + highlight "Stance Health"), append it.
  const highlightAt = highlight ? headline.indexOf(highlight) : -1;
  const beforeHighlight = highlightAt >= 0 ? headline.slice(0, highlightAt) : headline;
  const afterHighlight = highlightAt >= 0 ? headline.slice(highlightAt + highlight.length) : "";
  const appendHighlight = Boolean(highlight) && highlightAt < 0;

  return (
    <header className="homepage-banner">
      <section className="banner-slide">
        <video
          key={activeMedia?.src ?? "pending"}
          width="100%"
          height="100%"
          muted
          autoPlay
          loop
          playsInline
          preload={activeMedia ? "auto" : "none"}
          poster={activeMedia?.poster}
          aria-hidden={videoDecorative || undefined}
          aria-label={!videoDecorative && videoTitle ? videoTitle : undefined}
        >
          {activeMedia ? <source src={activeMedia.src} type="video/mp4" /> : null}
        </video>

        <div className="banner-overlay" />

        <div className="banner-inner">
          <div className="banner-con">
            <h1 data-admin-field="headline">
              {beforeHighlight}
              {highlightAt >= 0 && <span data-admin-field="highlight">{highlight}</span>}
              {appendHighlight && (
                <>
                  {beforeHighlight.endsWith(" ") ? null : " "}
                  <span data-admin-field="highlight">{highlight}</span>
                </>
              )}
              {afterHighlight}
            </h1>
            <p className="para" data-admin-field="paragraph">{paragraph}</p>
            <BookingCta className="main-btn" href={ctaHref} dataAdminField="ctaHref">
              <span data-admin-field="ctaLabel">{ctaLabel}</span>
            </BookingCta>
          </div>
        </div>
      </section>
    </header>
  );
}
