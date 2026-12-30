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
    { value: "B2B-ready", label: "Built for longer buying journeys" },
    { value: "Quote-focused", label: "Optimized for RFQs" },
    { value: "Full-funnel", label: "Demand to conversion" },
];


export const HeroKeywords =[
    "SEO",
    "PPC & Paid Ads",
    "Content Marketing",
    "Local SEO",
    "Conversion Optimization",
];

export const heroContent = {
  label: "Logistics Digital Marketing",
  headingMain: "Digital Marketing for Logistics Companies",
  headingHighlight: "That Drives Qualified Leads",
  paragraphs: [
    "If you want to develop your logistics business, develop a digital marketing plan designed to attract the type of customers you want, improve the visibility of your online presence, and drive relevant traffic and long-tail traffic to your site in order to get more leads.",
    "We help logistics, transportation, freight, 3PL, warehousing, and supply chain companies convert online search into business, from the very basics of pay-per-click and SEO to the complex workings of content marketing and conversion.",
  ],
  buttonText: "Get a Free Marketing Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Herosectionlogistic.png",
  imageAlt: "digital marketing logistic",
  stats,
  bannerText: "Multiple channels working together across the buying journey",
  keywords: HeroKeywords,
  updatedDateSlug: "digital-marketing-for-logistics-companies",
} satisfies HeroContent;
