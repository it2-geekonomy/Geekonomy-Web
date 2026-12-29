import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  DollarSign,
  Funnel,
  Target,
  ChartColumnIncreasing,
  ChartLine,
} from "lucide-react";

export const metrics = [
  {
    icon: Phone,
    title: "Qualified Leads",
    desc: "How many of the prospective customers have performed a defined action?",
  },
  {
    icon: DollarSign,
    title: "Cost Per Lead",
    desc: "How effectively is your advertising budget converting into leads?",
  },
  {
    icon: Funnel,
    title: "Conversion Rate",
    desc: "How many of the paid visitors to the site turn into leads or customers?",
  },
  {
    icon: ChartLine,
    title: "Return on Ad Spend",
    desc: "What revenue do you make from your advertising investment?",
  },
  {
    icon: Target,
    title: "Click-Through Rate",
    desc: "Do your ads get a very high proportion of relevant searchers?",
  },
  {
    icon: ChartColumnIncreasing,
    title: "Conversion Value",
    desc: "Which campaigns, keywords, and ads generate the most business value?",
  },

];

export const measuresContent = {
  label: "MEASURE WHAT MATTERS",
  heading: "Charlotte PPC Results That Matter to Your Business",
  intro: ["Depending on your business and campaign goals, PPC performance can be evaluated through:"],
  card: metrics,
  detailCards: [
    {
      title: "Turn PPC Data Into Better Campaign Decisions",
      desc: "The campaign data serves to point to where the campaign will be optimized on an ongoing basis. If we look at the data for keyword performance, search terms, landing page engagement, conversion paths, and spend patterns, we can determine the effectiveness of the campaign.",
    },
    {
      title: "See How Geekonomy Can Improve Your PPC Performance",
      desc: "Feel free to include confirmed results of Geekonomy case studies, campaign goals & results, or client testimonials here when they are available. Do not publish unsupported percentages and performance claims.",
    },
  ],
} satisfies IconCardLayout;
