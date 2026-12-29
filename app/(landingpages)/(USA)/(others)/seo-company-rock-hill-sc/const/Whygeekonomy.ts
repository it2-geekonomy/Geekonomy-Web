import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Target,
  Search,
  Eye,
  Funnel,
  MapPin,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Strategy Before Execution",
    desc: [
      "We take the time to fully understand your business, customers, competitors and available search opportunities before recommending which specific SEO activities to undertake. This ensures our attention is directed on those activities where real differences can be made."
    ]
  },
  {
    icon: MapPin,
    title: "Local & Organic SEO Together",
    desc: [
      "Local visibility is often integrated with traditional organic search. Rather than treating each channel (site optimization, content, authority, local search strategy) as a separate activity, we combine."
    ]
  },
  {
    icon: Search,
    title: "Search Intent at the Center",
    desc: [
      "We‘re about answering the question, not what the question is, and then providing the best possible answer for that question. It means designing pages or content that provide the true answer and then building in the semantics and targeting to make sure you hit the searches that count, a critical aspect of our Rock Hill SEO services."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Performance Tracking",
    desc: [
      "You should be able to make sense of your investment in SEO, especially when working with a reputable SEO agency. We report on the metrics that count: visibility, traffic, leads, calls and conversions."
    ]
  },
  {
    icon: Funnel,
    title: "Continuous Optimization",
    desc: [
      "Search results and competitors are always changing. We track performance and use the results to adjust priorities, improve current pages and find other opportunities."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as an SEO Partner?",
  intro: [
    "Selecting an SEO Consultant is not just finding the person who can get your ranking one spot higher. You need a strategy that grows your business, understands your target markets, and keeps pace with changing searches.",
    "As a Rock Hill SEO company, Geekonomy works towards establishing ongoing search visibility that can be leveraged into your overall marketing and revenue goals, not just achieving short-lived rankings or traffic that do not add value to your business."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
