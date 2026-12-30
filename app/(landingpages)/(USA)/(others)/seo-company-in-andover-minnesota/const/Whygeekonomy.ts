import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Eye,
  MapPin,
  Search,
  FileText,
  Phone,
  Settings,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Search,
    title: "Data-Driven SEO Strategy",
    desc: [
      "We leverage search data, website performance, keyword research and competitor insights to inform our approach to SEO."
    ]
  },
  {
    icon: Settings,
    title: "Customized Campaigns",
    desc: [
      "Your SEO strategy is based on your services, target audience, competitors and business goals, not a pre-defined package which is to be applied to all companies."
    ]
  },
  {
    icon: MapPin,
    title: "Local and Organic SEO",
    desc: [
      "We use local search optimization along with the rest of organic SEO to get your business noticed to potential customers searching for your services."
    ]
  },
  {
    icon: FileText,
    title: "Technical + Content Optimization",
    desc: [
      "For as much as intelligent SEO is about providing useful, well targeted content, it‘s also about a Website that search engines can easily understand and access. We operate in both camps."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "Monitor results: Use informed measurements such as organic visibility, traffic, keywords and conversions to measure the success of your SEO campaign."
    ]
  },
  {
    icon: Phone,
    title: "Focus on Qualified Leads",
    desc: [
      "The objective is not to get more traffic to the website. It is to bring the appropriate search traffic that can turn into calls, queries and customers."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Businesses Choose Geekonomy for Andover SEO",
  intro: [
    "Selecting an SEO partner is not just about responses to higher rankings. Your approach should be specific to your objectives, the way your customers search, your website, and the prospects of your market.",
    "Geekonomy synthesises these factors with an engineering approach, providing a workable SEO framework aimed at achievable growth."
  ],
  bottom: [
    "When looking for an **SEO Company Andover**, Geekonomy can develop a plan around where your business is at the moment and the search opportunities you want to go for."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
