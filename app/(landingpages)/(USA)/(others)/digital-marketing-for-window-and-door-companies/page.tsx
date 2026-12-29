import type { Metadata } from "next";
import Hero from "@/components/Landingpage/Hero";
import CardSection from "@/components/Landingpage/Iconcardlayout";
import ImageCardSection from "@/components/Landingpage/Imagecardlayout";
import StepSection from "@/components/Landingpage/Stepcardlayout";
import CTA from "@/components/Landingpage/CTA";
import CTAButton from "@/components/Landingpage/CTAbutton";
import FAQ from "@/components/Landingpage/FAQ";
import LandingPageForm from "@/components/forms/LandingPageForm";
import { LandingPageMap } from "@/components/Landingpage/Landingpagemap";
import { heroContent } from "./const/Herosection";
import { servicesContent } from "./const/Whatwedo";
import { strategyContent } from "./const/Strategybussiness";
import { goalContent } from "./const/Realgoal";
import { processContent } from "./const/Howitworks";
import { whyContent } from "./const/Whygeekonomy";
import { ctaContent } from "./const/CTA";
import { faqContent } from "./const/FAQ";

const PUBLISHED_DATE = "2026-08-31T08:00:00.000Z";

export const metadata: Metadata = {
  title: "Digital Marketing for Window & Door Companies | Free Plan",
  description:
    "Get more qualified customers with digital marketing for window and door companies, including SEO, PPC, and local strategies that drive estimates and sales.",
  alternates: {
    canonical: "/digital-marketing-for-window-and-door-companies",
  },
  openGraph: {
    type: "article",
    title: "Digital Marketing for Window & Door Companies | Free Plan",
    description:
      "Get more qualified customers with digital marketing for window and door companies, including SEO, PPC, and local strategies that drive estimates and sales.",
    url: "https://thegeekonomy.com/digital-marketing-for-window-and-door-companies",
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
            headline: "Digital Marketing for Window & Door Companies | Free Plan",
            datePublished: PUBLISHED_DATE,
          }),
        }}
      />

      <Hero content={heroContent} />
      <CardSection content={servicesContent} />
      <ImageCardSection content={strategyContent} />
      <CardSection content={goalContent} />
      <CTAButton text="Get Your Free Digital Marketing Strategy" />
      <StepSection content={processContent} />
      <CTA content={ctaContent} />
      <CardSection content={whyContent} />
      <FAQ content={faqContent} />
      <LandingPageForm landingPageSlug="digital-marketing-for-window-and-door-companies" />
      <LandingPageMap location="usa" />
      </main>
  );
}
