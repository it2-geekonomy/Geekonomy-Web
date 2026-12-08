
import {
  Eye,
  Funnel,
  MapPin,
  ChartColumnIncreasing,
  Brain,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: MapPin,
    title: "Local Search Expertise",
    desc: [
      "Designed for the St. Joseph market we develop SEO campaigns that allow your business to participate in locally relevant searches on all Google experiences including maps and organic search."
    ]
  },
  {
    icon: Brain,
    title: "Strategy Built Around Your Business Goals",
    desc: [
      "Your SEO campaign should not just be about rankings. We can align your keyword targeting, content, technical optimization and local SEO to driving more enquiries, phone calls, appointments and qualified leads."
    ]
  },
  {
    icon: Funnel,
    title: "Focus on Qualified Leads, Not Just Rankings",
    desc: [
      "Good Search Engine Rankings are important when they attract the right traffic. We target commercially relevant searches that link your business to visitors who are more likely to become customers."
    ]
  },
  {
    icon: Eye,
    title: "Transparent SEO Reporting",
    desc: [
      "You must measure what your SEO spend is achieving. There is straightforward reporting of organic visibility, keywords performing, volumes of traffic, leads and other metrics."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Continuous Optimization",
    desc: [
      "Differences in search engine results and customer behavior. We do ongoing performance tracking and adjust your strategy to ensure your site responds to new requirements and retains long-term visibility."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as St. Joseph SEO Company That Understands Market?",
  intro: [
    "Local SEO is most effective when it lines up with the market you‘re targeting. If you want to succeed competing in St. Joseph, you‘ll need more than just the basics of local search optimization. You will need to know how searchers behave locally, why they search for what they do, who your local competitors are, and what services those searchers are looking for.",
  ],
  card: WhyGeekonomyItems,
  bottom: [
    "Geekonomy will grow to be the St. Joseph SEO Company that delivers search visibility and, in a locally targeted, small, calculated way, converts this into steady business growth.",
  ],
} satisfies IconCardLayout;