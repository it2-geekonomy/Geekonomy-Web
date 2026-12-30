import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  TrendingUp,
  DollarSign,
  SquareChartGantt,
} from "lucide-react";

export const metrics = [
  {
    icon: DollarSign,
    title: "Ad Spend:",
    desc: "The money paid to advertising platforms (such as Google AdWords) that feature the ads.",
  },
  {
    icon: TrendingUp,
    title: "PPC Management",
    desc: "Cost for strategy, campaign management, optimization, reporting, and maintenance. account.",
  },
  {
    icon: SquareChartGantt,
    title: "Landing Pages & Tracking",
    desc: "Cost inclusion is subject to landing page creation, conversion tracking, or conversion rate optimization.",
  },

];

export const costContent = {
  label: "PPC MANAGMENT COST",
  heading: "How Much Does PPC Management Cost in Charlotte?",
  intro: [
    "PPC management price for Charlotte is based on how complicated the campaign is and the ad budget you are running. Also, it is based on how many campaigns are needed, who the target market is, how intense the competition is, and how much optimization is needed over time.",
    "Your total PPC investment typically includes:",
  ],
  card: metrics,
  bottom: [
    "Every Charlotte business has to figure out the right PPC budget that fits their own needs. It really depends on your goals, customer acquisition cost, deal size, level of competition, and expected conversion rate.",
    "Receive a customized PPC Strategy to have an application plan made for your business and manage it.",
  ],
} satisfies IconCardLayout;
