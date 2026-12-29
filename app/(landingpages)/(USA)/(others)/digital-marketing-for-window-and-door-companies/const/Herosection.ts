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
    { value: "100+", label: "Projects of Digital Marketing Experience" },
    { value: "Search → Lead", label: "Full-Funnel Lead Generation" },
    { value: "ROI-First", label: "Measurable Business Growth" },
];


export const HeroKeywords =[
        "Window & Door SEO",
        "Local SEO",
        "Google Ads & PPC",
        "Lead Generation",
        "Conversion Optimization",
];

export const heroContent = {
  label: "Window & Door Marketing",
  headingMain: "Digital Marketing for Window And Door Companies",
  headingHighlight: "That Generates More Qualified Leads",
  paragraphs: [
    "Turn online searches into estimated inquiries, phone calls, and booked appointments with a digital marketing program that was designed for window and door businesses. Geekonomy merges SEO, local search, Google advertising, content,conversion optimization to bring you the homeowners who are searching for replacement windows, new doors, installation, and other associated services.",
    "Rather than just basing campaigns on traffic, we develop campaigns around the key terms, locations, services and actions, which, when taken, will lead to the growth of your business. This includes raising your profile in the local search results and turning landing pages into enquiry gatherers."
  ],
  buttonText: "Get Your Free Marketing Strategy",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/herosection-window-and-door.png",
  imageAlt: "Digital Marketing for Window And Door Company",
  bannerText: "The essential channels, working together for more qualified leads",
  updatedDateSlug: "digital-marketing-for-window-and-door-companies",
  stats: stats,
  keywords: HeroKeywords
} satisfies HeroContent;
