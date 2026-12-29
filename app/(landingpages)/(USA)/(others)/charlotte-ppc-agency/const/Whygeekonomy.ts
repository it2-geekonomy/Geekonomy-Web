import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Funnel,
  ChartColumnIncreasing,
  Eye,
  Settings,
  Rocket,
} from "lucide-react";

export const items = [
  {
    icon: Funnel,
    title: "Conversion-Focused PPC",
    desc: "We go further than the click and impression to see if your advertising is driving action. The campaigns are mapped to the conversions that matter to your business.",
  },
  {
    icon: ChartColumnIncreasing,
    title: "Data-Driven Optimization",
    desc: "PPC campaigns are monitored on an ongoing basis using campaign performance and conversion reports. This enables us to respond quickly to maximize targeting and ad performance and to improve budgets and efficiency.",
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: "Understand how your ad spend is being allocated and how your campaign is performing. Reporting can be based on metrics like leads, conversions, cost per lead, conversion rate, and return on ad spend.",
  },
  {
    icon: Settings,
    title: "Customized Campaign Strategy",
    desc: "It is market, customer, service, competition and goal driven not campaign driven.",
  },
  {
    icon: MapPin,
    title: "Local Market Understanding",
    desc: "In a given Charlotte location, the local businesses are competing for a share of the local market. Strategic geo-targeting and location-based PPC campaigns can position your advertisements in front of the right customers in the areas you serve.",
  },
  {
    icon: Rocket,
    title: "Focus on ROI, Not Vanity Metrics",
    desc: "Traffic alone does not qualify you for having a successful PPC campaign. Our goal is to tie advertising spend to relevant qualified leads, sales, revenue, and measurable business growth.",
  },
];

export const whyContent = {
  label: "WHY GEEKONOMY",
  heading: "Why Charlotte Businesses Choose Geekonomy for PPC",
  intro: ["Selecting a PPC agency is putting your money in the hands of someone who has to deliver measurable business results. Geekonomy blends campaign strategy, search intent, conversion data, and continuous optimization into paid advertising campaigns that deliver results."],
  card: items,

} satisfies IconCardLayout;
