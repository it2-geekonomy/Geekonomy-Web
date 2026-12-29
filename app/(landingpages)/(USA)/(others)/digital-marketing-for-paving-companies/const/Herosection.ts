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
    { value: "Job-focused", label: "Built for estimate requests" },
    { value: "Local-first", label: "Found in your service areas" },
    { value: "Seasonal-ready", label: "Campaigns tuned to demand" },
];


export const HeroKeywords =[
        "SEO",
        "Local SEO",
        "Google Ads",
        "Web Design",
        "Content",
        "Social Media",
];

export const heroContent = {
  label: "Paving Digital Marketing Agency",
  headingMain: "Digital Marketing for Paving Companies",
  headingHighlight: "That Drives More Local Leads",
  paragraphs: [
    "Place your paving business in front of customers searching and browsing for paving, asphalt, driveway, parking lot, and other paving services during the paving season. Our digital marketing package utilizes a blend of SEO, local search marketing, paid advertising, and conversion optimization to get more high intent prospects to your website and turn online searches into calls, quote requests, and lucrative paving contracts.",
    "We focus your marketing on your services, service areas, target customers and growth objectives so your marketing is not just a traffic builder, it builds you a healthy, predictable pipeline of qualified paving leads.",
  ],
  buttonText: "Get Your Free Marketing Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/pavingherosection.png",
  imageAlt: "Digital Marketing for Paving Company",
  stats,
  bannerText: "Every channel working toward one goal: more qualified paving leads",
  keywords: HeroKeywords,
  updatedDateSlug: "digital-marketing-for-paving-companies",
} satisfies HeroContent;
