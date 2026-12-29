import type { HeroContent } from "@/lib/constants/Landingpagetypes";
import { Search, TrendingUp } from "lucide-react";


export const badges = [
    {
        icon: TrendingUp,
        title: "+ Qualified Leads",
        subtitle: "Calls & quote requests up",
        position: "left-6 top-6",
    },
    {
        icon: Search,
        title: "#1 Local Visibility",
        subtitle: "Google Search & Maps",
        position: "bottom-6 right-6",
    },
];


export const stats = [
    { value: "ROAS-first", label: "Every dollar accountable" },
    { value: "9+", label: "Charlotte-area markets" },
    { value: "Full-funnel", label: "Search to conversion" },
];


export const HeroKeywords =[
    "Google Ads",
    "PPC Management",
    "Remarketing",
    "Landing Pages",
    "Conversion Tracking",
];

export const heroContent = {
  label: "charlotte ppc agency",
  headingMain: "Charlotte PPC Agency That Turns",
  headingHighlight: "Ad Spend Into Qualified Leads",
  paragraphs: [
    "Make paid search a steady stream of targeted leads by running PPC campaigns that focus on your objectives. Geekonomy can help businesses in Charlotte improve Google AdWords, reach searches with purchase intent, increase conversions, and have a greater return from each dollar spent on paid search.",
    "Whether it is campaign creation, keyword selection, continuous monitoring of campaigns, or optimization of the campaigns, we look only at the numbers that matter: **qualified leads,** **conversion** rate, **cost per lead, and return on** ad spend.",
  ],
  buttonText: "Get a Free PPC Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/herosectioncharlotte.png",
  imageAlt: "Pool company marketing and San Diego local visibility",
  stats,
  bannerText: "Every part of your paid search strategy, built to perform",
  keywords: HeroKeywords,
  updatedDateSlug: "charlotte-ppc-agency",
} satisfies HeroContent;
