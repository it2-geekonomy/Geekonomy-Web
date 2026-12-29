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
    { value: "9+", label: "Carlsbad areas served" },
    { value: "Intent-led", label: "Every page mapped to search intent" },
    { value: "AI-ready", label: "Built for modern search" },
];


export const HeroKeywords =[
    "Local SEO",
    "Technical SEO",
    "Semantic SEO",
    "Content SEO",
    "Google Maps SEO",
];

export const heroContent: HeroContent = {
  label: "Carlsbad SEO Company",
  headingMain: "Carlsbad SEO Company That Helps",
  headingHighlight: "Turn Searches Into Customers",
  paragraphs: [
    "Geekonomy is a **Carlsbad SEO** company. We help local companies get more searches by expanding your organic visibility, bringing in more pre-sale customers, and converting more legitimate leads from search. Our methods include a blend of **local SEO,** technical, **semantic** optimization, on and off-page **content and authority** optimization to help get your business in front of searchers.",
    "From increasing your ranking in Google to optimizing your presence in local search, or growing your website organically over time, we develop an SEO plan based on your business objectives-not a cookie-cutter approach.",
  ],
  buttonText: "Get Your Free SEO Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/herosection.png",
  imageAlt: "Carlsbad SEO Company local visibility",
  stats,
  bannerText: "A complete search foundation across every ranking factor",
  keywords: HeroKeywords,
  updatedDateSlug: "carlsbad-seo-company",
};
