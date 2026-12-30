import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import LocationList from "@/components/landingpagelocations/Locationlist";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { strategyContent } from "./const/Bussinessstrategy";
import { servicesContent } from "./const/Whatwedo";
import { industriesContent } from "./const/Industries";
import { goalContent } from "./const/Businessgoal";
import { rightContent } from "./const/Rightstrategy";
import { growthContent, growthCardsContent } from "./const/Bussinessgrowth";
import { ctaContent } from "./const/CTA";
import { whyContent } from "./const/Whygeekonomy";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-09-02T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing Company in Madurai | Get Free Plan",
  description:
    "Grow your business with a digital marketing company in Madurai offering SEO, local SEO, Google Ads, social media and lead generation.",
  alternates: {
    canonical: "/digital-marketing-company-in-madurai",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing Company in Madurai | Get Free Plan",
    description:
      "Grow your business with a digital marketing company in Madurai offering SEO, local SEO, Google Ads, social media and lead generation.",
    url: "https://thegeekonomy.com/digital-marketing-company-in-madurai",
    publishedTime: PUBLISHED_DATE,
  },
  other: {
    "article:published_time": PUBLISHED_DATE,
  },
};

export default function Home() {
  return (
    <main className="bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            headline: "Digital Marketing Company in Madurai | Get Free Plan",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <ImageCardSection content={strategyContent} />
      <ImageCardSection content={servicesContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <CardSection content={industriesContent} />
      <CardSection content={goalContent} />
      <CardSection content={rightContent} />
      <StepSection content={growthContent} />
      <ImageCardSection content={growthCardsContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-company-in-madurai" />
      <LandingPageMap location="madurai" />
      <LocationList region="india" HidecurrentSlug="digital-marketing-company-in-madurai" />
      </main>
  );
}
