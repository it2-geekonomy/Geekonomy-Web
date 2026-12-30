import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  Search,
  Rocket,
  Funnel,
  ALargeSmall,
  MapPin,
} from "lucide-react";

export const Items = [
  {
    icon: Rocket,
    title: "Organic traffic",
    desc: [
      "Track increases in pertinent search engine visitors."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword Performance",
    desc: [
      "Monitor your valuable keywords over a period."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Performance",
    desc: [
      "Assess visibility across associated local searches and maps via Google."
    ]
  },
  {
    icon: Phone,
    title: "Qualified Leads",
    desc: [
      "Track calls, form submissions, quote requests, and various other valuable actions."
    ]
  },
  {
    icon: Funnel,
    title: "Conversions",
    desc: [
      "Track how organic visits convert and take the actions you value."
    ]
  },
  {
    icon: Search,
    title: "SEO Potential",
    desc: [
      "Discover new keywords, content areas, and other opportunities to enhance performance."
    ]
  },
];

export const resultsContent = {
  label: "SEO Results",
  heading: "SEO Results That Support Real Business Growth",
  intro: [
    "Ranking isn‘t the only way to gauge SEO performance. You‘ll want to choose the metrics that are most appropriate for your objectives, competitive landscape, baseline, and campaign approach.",
    "Geekonomy measures some kinds of meaningful metrics so we can monitor how you are doing with respect to your SEO."
  ],
  subheading: "What We Measure",
  bottom: [
    "All businesses begin at a different time, the seo results should be measured against past records and business goals.",
    "As measurement continues and your site, competitors, and search landscape change, your SEO tactic can shift with it."
  ],
  card: Items
} satisfies IconCardLayout;
