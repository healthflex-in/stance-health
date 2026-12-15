import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  HebbalAudienceSection,
  HebbalCentresSection,
  HebbalFaqSection,
  HebbalFinalCtaSection,
  HebbalHeroSection,
  HebbalHowItWorksSection,
  HebbalPerformanceSection,
  HebbalTestimonialsSection,
  HebbalToolsSection,
  HebbalWaitlistSection,
  HebbalWhyStanceSection,
} from "@/components/lp/HebbalSections";
import { LaunchTeamSection } from "@/components/lp/LaunchTeamSection";
import { LaunchProvider } from "@/components/lp/launch-context";
import { PublishedPage } from "@/components/published/PublishedPage";
import { OG_ASSETS } from "@/lib/constants";
import { fixedPageMetadataFor } from "@/lib/page-metadata";

// Launch page for the upcoming Hennur centre, built from the same sections as
// /locations/hebbal. Copy and images come from content/pages/locations/hennur.json.
// Sign-ups go to /api/hennur/waitlist (the "Stance Health Hennur Waitlist" sheet).
// This static route takes priority over /locations/[slug]. Linked from the
// Hennur card on /locations. Kept out of search until the centre opens.
export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fixedPageMetadataFor("locations/hennur", {
    title: "Hennur – Assessment-Led Physiotherapy Coming Soon",
    description:
      "Stance Health is coming to Hennur, Bengaluru. Join the waitlist for objective movement assessments, expert physiotherapy and personalised recovery plans.",
    image: `${OG_ASSETS}/og-default.png`,
  });
  return { ...metadata, robots: { index: false, follow: false } };
}

export default function HennurLandingPage() {
  return (
    <PublishedPage slug="locations/hennur">
      <Navbar />
      <LaunchProvider value={{ slug: "hennur", waitlistEndpoint: "/api/hennur/waitlist", autoScroll: true }}>
        <main>
          <HebbalHeroSection />
          <HebbalTestimonialsSection />
          <HebbalWaitlistSection />
          <HebbalAudienceSection />
          <HebbalWhyStanceSection />
          <HebbalToolsSection />
          <HebbalPerformanceSection />
          <HebbalHowItWorksSection />
          <HebbalCentresSection />
          <LaunchTeamSection />
          <HebbalFaqSection band="navy" />
          <HebbalFinalCtaSection />
        </main>
      </LaunchProvider>
      <Footer />
    </PublishedPage>
  );
}
