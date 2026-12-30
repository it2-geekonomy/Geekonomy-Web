import {
  Settings,
  FileText,
  Target,
  BarChart,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Settings,
    title: "Customized SEO Strategies",
    desc: [
      "We don‘t think all companies should have the same SEO efforts. Rather we develop your SEO plan around your website, your industry, your service area, your competitors and opportunities within local search."
    ]
  },
  {
    icon: FileText,
    title: "Transparent Reporting",
    desc: [
      "Easy to report Obviously you want to see how your campaign is doing. We provide KPI‘s (Key Performance Indicators) and visibility & traffic analysis along with SEO reporting."
    ]
  },
  {
    icon: Target,
    title: "Focus on Qualified Leads",
    desc: [
      "Driving traffic is only a benefit to your business if you‘re getting any business out of it. We‘re glad to start driving potential customers to your site for those all-important business term searches."
    ]
  },
  {
    icon: BarChart,
    title: "Ongoing Optimization",
    desc: [
      "Search patterns, competitors, and search engine results can evolve. We regularly review campaign results and identify opportunities to fine-tune your strategy for continued local visibility."
    ]
  }
];

export const differenceContent = {
  label: "Difference",
  heading: "What Makes Geekonomy Different?",
  intro: [
    "When selecting an SEO associate you need to look beyond just rankings and consider how search visibility creates the actual business. Geekonomy creates strategies according to your business objectives, target market, services, and competition.",
  ],
  card: Items,
  bottom: [
    "With Geekonomy being a **boynton seo company** it balances local search knowledge with a strategic, permanent position of increasing your business‘s online body.",
  ],
} satisfies IconCardLayout;