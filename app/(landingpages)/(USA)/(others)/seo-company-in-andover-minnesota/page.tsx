import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import ImageContent from "@/components/Landingpage/Imagecontent";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { builtContent } from "./const/Buildaround";
import { localContent } from "./const/Localsearch";
import { servicesContent } from "./const/Seoservices";
import { industriesContent } from "./const/Industries";
import { growthContent } from "./const/Businessgrowth";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { resultsContent } from "./const/Seoresults";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.andoverSEO;
const MODIFIED_DATE = getLandingUpdatedDate(pageSEO.slug).iso;

export const metadata: Metadata = createLandingPageMetadata(pageSEO, heroContent.image);

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: pageSEO.title,
            dateModified: MODIFIED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageContent content={builtContent} />
      <CardSection content={localContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={industriesContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={growthContent} />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <CardSection content={resultsContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="andover_mn" />
      </main>
  );
}
