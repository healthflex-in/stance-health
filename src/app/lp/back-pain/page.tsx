import type { Metadata } from "next";
import BackPainLanding from "@/components/lp/back-pain/BackPainLanding";

// Google Ads landing page for back pain. Like /lp/assessment it is not linked
// in the nav, stays out of the sitemap, and is noindex so it doesn't compete
// with the main site in search.
export const metadata: Metadata = {
  title: { absolute: "Back Pain Physiotherapy in Bangalore | Stance Health" },
  description:
    "Looking for back pain treatment in Bangalore? Get a detailed physiotherapy assessment for lower back pain, sciatica and disc-related symptoms at Stance Health.",
  alternates: { canonical: "/lp/back-pain" },
  robots: { index: false, follow: false },
};

export default function BackPainLandingPage() {
  return <BackPainLanding />;
}
