import type { Metadata } from "next";
import GeneralPhysioLanding from "@/components/lp/general-physiotherapy/GeneralPhysioLanding";

// Google Ads landing page for general physiotherapy. Like /lp/assessment and
// /lp/back-pain it is not linked in the nav, stays out of the sitemap, and is
// noindex so it doesn't compete with the main site in search.
export const metadata: Metadata = {
  title: { absolute: "Best Physiotherapy Clinic in Bangalore | Stance Health" },
  description:
    "Expert physiotherapy, objective movement assessments and personalised recovery plans across Bengaluru. Book your assessment with Stance Health.",
  alternates: { canonical: "/lp/general-physiotherapy" },
  robots: { index: false, follow: false },
};

export default function GeneralPhysiotherapyLandingPage() {
  return <GeneralPhysioLanding />;
}
