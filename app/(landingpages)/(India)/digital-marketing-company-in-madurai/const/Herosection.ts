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
    { value: "12+", label: "Projects Completed in Madurai" },
    { value: "Search → Lead", label: "Full-funnel focus" },
    { value: "ROI-first", label: "Measurable growth" },
];


export const HeroKeywords =[
        "SEO",
        "Local SEO",
        "Google Ads",
        "Web Optimization",
        "Content",
        "Social Media",
        "Lead Generation",
];

export const heroContent = {
  label: "Madurai Digital Marketing Agency",
  headingMain: "Digital Marketing Company in Madurai",
  headingHighlight: "That Helps Businesses Grow",
  paragraphs: [
    "Establish a greater online prominence and convert more searches, visits to your website and interactions on social media into business. Our digital marketing strategy integrates social media management and SEO, deploying analytics-based methods to harness your target group in this digital age. Search Engine Optimization, local Search Engine Optimization, Google AdWords, social media sites promotion, content, conversion optimization. Campaigns centered on your respective objectives having direct Key Performance Indicator are run.",
    "If you are a local business wanting to bring in more customers in Madurai or an established company looking to grow, we concentrate on those avenues that can send you targeted traffic and trackable leads."
  ],
  buttonText: "Get a Free Digital Marketing Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/maduraiherosec.png",
  imageAlt: "Digital Marketing Company in Madurai",
  bannerText: "Full-Funnel growth across every customer touchpoint",
  updatedDateSlug: "digital-marketing-company-in-madurai",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
