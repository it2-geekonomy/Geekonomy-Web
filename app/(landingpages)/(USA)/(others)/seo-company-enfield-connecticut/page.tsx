import type { Metadata } from "next";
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

const PUBLISHED_DATE = "2026-09-23T08:00:00.000Z";

export const metadata: Metadata = {
  title: "SEO Company Enfield, Connecticut | Get Free SEO Audit",
  description:
    "Grow your online visibility and attract more local customers with Geekonomy, a results-focused SEO company in Enfield, Connecticut.",
  alternates: {
    canonical: "/seo-company-enfield-connecticut",
  },
  openGraph: {
    type: "article",
    title: "SEO Company Enfield, Connecticut | Get Free SEO Audit",
    description:
      "Grow your online visibility and attract more local customers with Geekonomy, a results-focused SEO company in Enfield, Connecticut.",
    url: "https://thegeekonomy.com/seo-company-enfield-connecticut",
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
            headline: "SEO Company Enfield, Connecticut | Get Free SEO Audit",
            datePublished: PUBLISHED_DATE,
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
      <LandingPageForm landingPageSlug="seo-company-enfield-connecticut" />
      <LandingPageMap location="enfield_ct" />
      </main>
  );
}