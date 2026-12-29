import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  ChartColumnIncreasing,
  Eye,
  Settings,
  Target,
  Layers,
  Rocket,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Industry-Focused Strategy",
    desc: "Your marketing strategy is centered on your logistics services, customer segments, geography, competitors, and business goals, and not on some generic marketing template, ensuring it aligns with the needs of logistics buyers.",
  },
  {
    icon: Layers,
    title: "SEO + Paid Acquisition",
    desc: "Together, we can use Organic Search and Paid Advertising as part of our digital marketing solutions to attract logistics buyers in various stages of the purchase process and engage with complementary businesses. By blending search visibility and digital channels in our strategic campaigns, we develop a more comprehensive approach to acquisition.",
  },
  {
    icon: Funnel,
    title: "Lead-Generation Mindset",
    desc: "This isn’t about just generating traffic, rankings, or clicks; it’s about bringing in the right prospects for whom you can provide logistics services and providing avenues to turn those prospects into sales leads.",
  },
  {
    icon: ChartColumnIncreasing,
    title: "Data-Driven Optimization",
    desc: "Decisions in marketing for logistics are made on the basis of performance analytics. We keep an eye on key metrics and continue to analyze the data in order to capitalize on opportunities, optimize campaigns, and evolve your strategy.",
  },
  {
    icon: Settings,
    title: "Customized Campaigns",
    desc: "Every logistics company must recognize that they are unique, with varied services, markets, sales cycles, and growth objectives within the logistics landscape. Your strategy is designed to fit around those aspects which are relevant to your business, rather than trying to fit your company into a specific package.",
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: "You need to know what you are achieving from your marketing spend to nurture leads effectively. Well-reported activities tie together the activities of SEO, content, paid campaigns, and conversion optimization with performance, driving growth.",
  },
  {
    icon: Rocket,
    title: "Focused on Long-Term Growth",
    desc: "A comprehensive logistics marketing campaign maximizes visibility and engagement while consistently enhancing demand generation. Geekonomy incorporates basic SEO and content marketing with ongoing optimization to develop a more powerful online acquisition engine that aligns with industry insights.",
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy for Logistics Marketing?",
  intro: ["Finding the right digital marketing partner is finding a team that knows how to tie marketing activity to business growth for logistics companies and their relationships with 3PLs. Geekonomy’s approach is strategy-driven, guiding logistics companies to gain more visibility, more relevant prospects, and more qualified opportunities."],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;
