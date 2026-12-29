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
    { value: "15+", label: "Jaipur areas served" },
    { value: "Search → Lead", label: "Full-funnel focus" },
    { value: "ROI-first", label: "Measurable growth" },
];


export const HeroKeywords =[
        "Local SEO",
        "Google Ads",
        "Social Media Marketing",
        "Content Marketing",
        "Conversion Optimization",
        "Reputation Management"
];

export const heroContent = {
  label: "Jaipur Digital Marketing Agency",
  headingMain: "Digital Marketing Company in Jaipur",
  headingHighlight: "That Drives Real Business Growth",
  paragraphs: [
    "Grow your business with a strategic digital marketing plan that centers on what you want rather than a jumble of random marketing modules. Geekonomy offers a comprehensive approach that ties together SEO and paid advertising with content, social media, conversion optimization, branding, and technology to give your business visibility, drive targeted customers, and convert your digital channels into tangible results.",
    "Aiming to generate leads online, increase sales, improve visibility in search engines, or establish a stronger online presence through expert SEO and social media marketing services? We develop a strategy using your market, your target audience, competitors, and the customer journey to maximize your ROI."
  ],
  buttonText: "Get Your Digital Growth Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/jaipurherosection.png",
  imageAlt: "Digital Marketing Company in Jaipur",
  bannerText: "Full-Funnel growth across every customer touchpoint",
  updatedDateSlug: "digital-marketing-company-in-jaipur",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
