import type { Metadata } from "next";
import { createLandingPageMetadata, landingPageSEO } from "@/lib/landingpage/LandingPageSEO";
import { getLandingUpdatedDate } from "@/lib/landingpage/LandingUpdatedDates";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { mattersContent } from "./const/Seomatters";
import { localContent } from "./const/Localseo";
import { servicesContent } from "./const/Seoservices";
import { strategyContent } from "./const/Seostrategy";
import { industriesContent } from "./const/Industries";
import { processContent } from "./const/Ourprocess";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const pageSEO = landingPageSEO.enfieldSEO;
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
      <CardSection content={mattersContent} />
      <ImageCardSection content={localContent} />
      <CTAButton text="Get Your Free SEO Strategy" />
      <CardSection content={servicesContent} />
      <CardSection content={strategyContent} />
      <ImageCardSection content={industriesContent} />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug={pageSEO.slug} />
      <LandingPageMap location="enfield_ct" />
      </main>
  );
}
