import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Eye,
  MapPin,
  FileText,
  Settings,
  Search,
  TrendingUp,
  Phone,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Search,
    title: "Customized SEO Strategies",
    desc: [
      "Each business is different. We develop a strategy based on your particular circumstances, target market, and opportunities rather than using a one size fits all SEO package."
    ]
  },
  {
    icon: MapPin,
    title: "Local Market Research",
    desc: [
      "Our approach includes detailed research into local search, competitors, keywords and customer intent to find opportunities that will enable your business to better compete in Chapel Hill North Carolina and nearby markets."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO Expertise",
    desc: [
      "A solid SEO foundation begins with a technically sound website. We diagnose and fix problems concerning crawling, indexing, site architecture, speed, mobile usability, schema, and more."
    ]
  },
  {
    icon: FileText,
    title: "Content and Semantic SEO",
    desc: [
      "We develop content that responds to customer inquiries and defines clear topical relevance for your services. This assists search engines in gaining better understanding of your business while providing visitors with value-added content aiding buying decisions."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Communication",
    desc: [
      "Never be in the dark about what is getting worked on and why. We keep communication and reporting simple, clear, and rooted in positive SEO development and opportunities."
    ]
  },
  {
    icon: Phone,
    title: "Lead-Focused Optimization",
    desc: [
      "Rankings are only one aspect of good SEO. We concentrate on bringing the right visitors to you and optimizing the pages, messaging and navigation that will convert this search traffic into calls, inquiries and customers."
    ]
  },
  {
    icon: TrendingUp,
    title: "Long-Term Growth Approach",
    desc: [
      "SEO is an ongoing process. As your business, competitors and the search environment changes we keep working on developing the strategy to open up fresh opportunities for your business and enhance your organic visibility."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Chapel Hill SEO Company?",
  intro: [
    "Partnering with the right local SEO company can be one of the most important decision making factors for your local business. Geekonomy offers a comprehensive approach to local search marketing that takes strategic SEO planning, technical optimization, content creation and local search knowledge into account."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
