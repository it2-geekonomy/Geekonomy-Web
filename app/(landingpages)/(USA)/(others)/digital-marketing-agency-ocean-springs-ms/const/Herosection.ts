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
    { value: "10+", label: "Businesses Helped Grow" },
    { value: "Visibility → Conversion", label: "From Search to Customers" },
    { value: "Ocean Springs-Focused", label: "Built Around Your Market" },
];


export const HeroKeywords =[
    "Local SEO",
    "SEO",
    "PPC & Google Ads",
    "Social Media",
    "Content",
    "Web Optimization",
    "Online Reputation",
    "communities"
];

export const heroContent = {
  label: "Ocean Springs Digital Marketing company",
  headingMain: "Digital Marketing Agency in Ocean Springs, MS",
  headingHighlight: "That Drives Customers",
  paragraphs: [
    "Right now your customers are already looking for the things you sell. The key is to help them locate your business, believe in your brand, and then do business with you.",
    "At Geekonomy, a digital marketing agency in Ocean Springs, we work with local companies to strengthen their visibility on Google Search, Google Maps, social media, paid ads and more. We combine the right marketing strategy with conversion-driven website design and quantifiable lead generation, so your online presence helps your business thrive.",
  ],
  buttonText: "Get Your Free Digital Marketing Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/OceanSpringHero.png",
  imageAlt: "Ocean Springs",
  stats,
  bannerText: "DATA-DRIVEN DIGITAL MARKETING ACROSS EVERY CUSTOMER TOUCHPOINT",
  keywords: HeroKeywords,
  updatedDateSlug: "digital-marketing-agency-ocean-springs-ms",
} satisfies HeroContent;
