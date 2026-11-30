import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import Hero from "./components/Herosection";
import BussinessGoal from "./components/Bussinessgoal";
import WhatWeDo from "./components/Whatwedo";
import WhyJaipur from "./components/Whyjaipur";
import ServiceAreas from "./components/Acrossjaipur";
import StrategyWork from "./components/Strategywork";
import StrategyBussiness from "./components/Strategybussiness";
import WhatWorks from "./components/Whatworks";
import WhyGeekonomy from "./components/Whygeekonomy";
import CTA from "./components/CTA";
import Comparison from "./components/Clearcomparison";
import Collaborate from "./components/Collaborate";
import FAQ from "./components/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";

const pageSEO = landingPageSEO.DMJaipur;
const MODIFIED_DATE =
  getLandingUpdatedDate("digital-marketing-company-in-jaipur").iso;

export const metadata: Metadata = createLandingPageMetadata(pageSEO);

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: "Digital Marketing Company in Jaipur | Get Free Strategy",
            dateModified: MODIFIED_DATE,
          }),
        }}
      />

      <Hero />
      <BussinessGoal/>
      <WhatWeDo/>
      <WhyJaipur/>
      <ServiceAreas/>
      <StrategyWork/>
      <StrategyBussiness/>
      <WhatWorks/>
      <WhyGeekonomy/>
      <CTA/>
      <Comparison/>
      <Collaborate/>
      <FAQ /> 
      <LandingPageForm landingPageSlug="digital-marketing-company-in-jaipur" />
      <LandingPageMap location="jaipur" />
      <LocationList region="india" HidecurrentSlug="digital-marketing-company-in-jaipur"/>
      </main>
  );
}
