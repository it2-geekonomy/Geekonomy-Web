import {
  Layers,
  Brain,
  MapPin,
  Eye,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Layers,
    title: "Customized Strategies Instead of Generic Packages",
    desc: [
      "Each business has diverging priorities, market competitors, clientele, and opportunities. We analyze your website and conduct research to formulate an SEO strategy that meets your priorities."
    ]
  },
  {
    icon: Brain,
    title: "Search-Intent-Focused Content",
    desc: [
      "Our area of interest is knowing that people search for A over B and looking for information to help them come to a conclusion that is right for them. In other words, what work can our content do for the reader?"
    ]
  },
  {
    icon: MapPin,
    title: "Technical and Local Optimization Together",
    desc: [
      "More than a business listing. Local prominence is a combination of many factors. We amplify your listing with website optimization, technical SEO, local content, and signals from local search."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "The SEO journey should be transparent. We include the metrics that really make a difference, and guide reporting to highlight what has been optimised, the visibility impact, and where there is potential to do more."
    ]
  },
  {
    icon: TrendingUp,
    title: "Continuous Optimization",
    desc: [
      "Search results and customer behavior constantly evolve. We continually analyze performance reports, discover new opportunities, optimize current pages, and make modifications to the campaign in order to maintain the growth of sustainable organic search."
    ]
  }
];

export const differenceContent = {
  label: "Difference",
  heading: "What Makes Our SEO Approach Different?",
  intro: [
    "Successful SEO is not merely about a series of isolated improvements. Geekonomy adopts a comprehensive approach that relates site performance from a technical perspective, quality of content, local presence, search intent and business needs. Every campaign is customized to the website and the niche market rather than simply spreading a set of principles over it.",
  ],
  card: Items,
} satisfies IconCardLayout;