import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HebbalLandingSections from "@/components/lp/HebbalSections";
import { PublishedPage } from "@/components/published/PublishedPage";
import { OG_ASSETS } from "@/lib/constants";
import { fixedPageMetadataFor } from "@/lib/page-metadata";

// Launch page for the upcoming Hebbal centre, at /locations/hebbal like the
// other centres. This static route takes priority over /locations/[slug].
// Linked from the Hebbal card on /locations; /lp/hebbal redirects here.
// Kept out of search until the centre opens.
export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fixedPageMetadataFor("locations/hebbal", {
    title: "Hebbal – Assessment-Led Physiotherapy Coming Soon",
    description:
      "Stance Health is coming to Hebbal, Bengaluru. Join the waitlist for objective movement assessments, expert physiotherapy and personalised recovery plans.",
    image: `${OG_ASSETS}/og-default.png`,
  });
  return { ...metadata, robots: { index: false, follow: false } };
}

export default function HebbalLandingPage() {
  return (
    <PublishedPage slug="locations/hebbal">
      <Navbar />
      <HebbalLandingSections />
      <Footer />
    </PublishedPage>
  );
}
